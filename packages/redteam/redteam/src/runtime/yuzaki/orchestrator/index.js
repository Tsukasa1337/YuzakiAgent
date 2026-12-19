/** Native YuzakiAgent orchestration: worktree state, team write-scope guards, and phase tooling. */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { findDshHome } from '../core-support.js'
import { COORDINATOR_PRESET, createWriteGuard, cwdOf, evidenceGate, isManagedPreset, presetOf } from './guards.js'
import { registerPrompt } from './prompt.js'
import { createActiveBranchesTool } from './worktree.js'
import { defaultState, findStateRoot, isLinkedWorktreeRoot, readStateAt, stateFileForRoot, updateStateAt } from './state.js'
import { inProgressTaskIds, isTeamLead, teamBoardOf, writableScopesOf } from './team.js'
import { workingDirectoryOf } from './context.js'
import { ensureGlobalIgnore } from './gitignore.js'

export const name = 'yuzaki-orchestrator'

const preferenceFile = () => join(findDshHome(), 'yuzaki-orchestration.json')
export function orchestrationEnabled() {
  const file = preferenceFile()
  if (!existsSync(file)) return false
  try { return JSON.parse(readFileSync(file, 'utf8')).enabled === true } catch { return false }
}

const summaryOf = (state) => JSON.stringify({
  active: state.active, phase: state.phase,
  evidence: state.evidence.map(item => ({ command: item.command, at: item.at, stale: item.stale })),
  violations: state.violations.length, lastWriteAt: state.lastWriteAt,
}, null, 2)

const managedStatusOf = (ctx, state, preset, agent) => {
  const writablePaths = writableScopesOf(ctx, state, agent)
  return JSON.stringify({
    active: state.active, phase: state.phase, preset,
    agentId: typeof agent?.id === 'string' && agent.id !== '' ? agent.id : undefined,
    writeScopes: writablePaths, writablePaths, readOnly: writablePaths.length === 0,
    teamAvailable: teamBoardOf(ctx, agent).available,
    violations: { total: state.violations.length, recent: state.violations.slice(-5) },
  }, null, 2)
}

const stateTarget = (ctx, agent) => {
  const root = findStateRoot(workingDirectoryOf(ctx, agent) ?? cwdOf(agent))
  return { root, path: stateFileForRoot(root) }
}

const WORKTREE_WRITE_HINT = '先调用 workspace_active_branches 查看该工作区近 7 日活跃分支并选定 base（用户指定优先），再用 enter_worktree({ name: "<type>/<slug>", from: "<base>" }) 进入独立 linked worktree 后重试；status 始终只读可用，cancel 可在任意目录清理旧状态。'
const errorMessageOf = (error) => error instanceof Error ? error.message : String(error)

function createOrchModeTool(ctx) {
  return defineTool({
    name: 'orch_mode',
    description: '查询/切换编排状态与结单门禁。写域唯一来源是官方 Team 任务板的 write_scopes，只有 state.active 且归属本人的 in_progress 任务才授权。协调者用 start 开启、phase 切换阶段、complete 结单、cancel 清理；start/phase/complete 只能在协调者进入的 linked worktree 根执行，start 要求智能体团队协作可用且无遗留 in_progress 任务。受管子代理只能 action=status 查看自己的有效写域与近期违规摘要。',
    parameters: {
      action: { type: 'string', required: true, enum: ['status', 'start', 'phase', 'complete', 'cancel'], description: '编排动作' },
      phase: { type: 'string', enum: ['plan', 'execute', 'verify', 'deliver'], description: 'action=phase 时的目标阶段' },
    },
    output: { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value === undefined ? '' : String(value) }] },
    async execute(args, exec) {
      const target = stateTarget(ctx, exec?.agent), preset = presetOf(ctx, exec?.agent)
      const isCoordinator = preset === COORDINATOR_PRESET || (preset !== undefined && !isManagedPreset(preset) && isTeamLead(ctx, exec?.agent))
      if (!isCoordinator) {
        if (args.action === 'status' && isManagedPreset(preset)) return managedStatusOf(ctx, readStateAt(target.path), preset, exec?.agent)
        return 'orch_mode 写动作仅编排协调者可执行；受管子代理只能 action="status" 查看自己的有效写域与近期违规摘要。'
      }
      if (args.action === 'status') return summaryOf(readStateAt(target.path))
      if (args.action === 'cancel') {
        updateStateAt(target.path, state => ({ ...defaultState(), violations: state.violations }))
        return '编排模式已取消，状态已重置（历史违规记录保留）。'
      }
      if (!isLinkedWorktreeRoot(target.root)) return `拒绝 orch_mode ${args.action}：写动作 start/phase/complete 只能在独立的 linked worktree 根执行，当前 ${target.root} 是主检出或普通目录。${WORKTREE_WRITE_HINT}`
      try { await ensureGlobalIgnore({ baseDir: target.root }) } catch (error) { return `拒绝 orch_mode ${args.action}：全局 git ignore 兜底失败，未写入编排状态：${errorMessageOf(error)}` }
      if (args.action === 'start') {
        const board = teamBoardOf(ctx, exec?.agent), leftovers = inProgressTaskIds(board.tasks)
        if (!board.available) return '拒绝 orch_mode start：智能体团队协作不可用（需在同一 root 开启团队协作且任务板可读），未开启编排。'
        if (leftovers.length > 0) return `拒绝 orch_mode start：本 Team 仍有 ${leftovers.length} 个 in_progress 遗留任务（${leftovers.join('、')}），请先 complete 或 release；未开启编排。`
        const next = updateStateAt(target.path, state => ({ ...state, active: true, phase: 'plan', evidence: [], lastWriteAt: undefined }))
        return `编排模式已开启（阶段 ${next.phase}，旧证据已清空，历史违规保留 ${next.violations.length} 条）。用 team_task_create 建 DAG，把写域写在官方任务 write_scopes 上并由 Lead 分配给负责人；受管子代理只对本人 in_progress 任务的写域有授权，越界改动执行后判失败且不回滚。`
      }
      if (args.action === 'phase') {
        if (args.phase === undefined) return 'action=phase 需要 phase 参数（plan/execute/verify/deliver）。'
        const next = updateStateAt(target.path, state => state.active ? { ...state, phase: args.phase } : state)
        return next.active ? `阶段已切换到 ${next.phase}。` : '编排模式未开启，先 action=start。'
      }
      if (args.action === 'complete') {
        const state = readStateAt(target.path), gate = evidenceGate(state)
        if (!gate.ok) return `拒绝结单：${gate.reason}`
        updateStateAt(target.path, current => ({ ...current, active: false, phase: 'deliver' }))
        const note = state.violations.length > 0 ? ` 注意：历史违规记录 ${state.violations.length} 条仍保留（不会自动清除）。` : ''
        return `结单通过：${gate.evidence.command}（${new Date(gate.evidence.at).toISOString()}）。可以 present 交付。${note}`
      }
      return '未知编排动作。'
    },
  })
}

const GUIDANCE = [
  '## 编排模式已开启',
  '当前是编排协调者。禁止直接编辑文件或运行 Shell；先确认智能体团队协作已开启，调用 workspace_active_branches 选择 base，调用 enter_worktree 进入独立 linked worktree，再调用 orch_mode({ action: "start" }) 开启状态机。',
  '用 team_task_create 拆分任务并在 write_scopes 声明每个任务的写路径，用 reassign 把任务分配给执行者子代理；可并行的独立任务再并行，有依赖的按顺序执行。执行者继承当前 worktree，只可修改本人 in_progress 任务写域。',
  '按 plan → execute → verify → deliver 推进；用只读工具检查实际改动，要求执行者运行实际测试。任何写入会使旧验证证据失效，结单前必须有最后写入后的成功验证。完成后 orch_mode({ action: "complete" }) 并用 present 交付。',
].join('\n')

export function applyOrchestrator(ctx) {
  createWriteGuard(ctx, { protectDefaultBranch: () => true })
  registerPrompt(ctx, false)
  ctx.systemPrompt.context({
    name: 'yuzaki-orchestrator:mode', order: 133, interpolate: false,
    text: ({ agent }) => {
      if (!orchestrationEnabled()) return ''
      const root = ctx.get('subagents')?.rootOf?.(agent)
      return root === undefined || root === agent ? GUIDANCE : ''
    },
  })
  ctx.tools.register(createOrchModeTool(ctx))
  ctx.tools.register(createActiveBranchesTool(ctx))
}
