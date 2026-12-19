import { workingDirectoryOf } from './context.js';
import { COORDINATOR_PRESET, EXECUTOR_PRESET, MANAGED_PRESETS, cwdOf, isManagedPreset, presetOf, } from './guards.js';
import { findStateRoot, readStateAt, stateFileForRoot } from './state.js';
import { selectMessageTemplate } from './communication.js';
import { invoke, writableScopesOf } from './team.js';
const ORCH_PRESETS = new Set([COORDINATOR_PRESET, ...MANAGED_PRESETS]);
const ROLE_HINT = {
    [COORDINATOR_PRESET]: "协调者禁止直接写文件或运行 Shell。先确保智能体团队协作已开启，用 workspace_active_branches 选 base，enter_worktree 进入独立 worktree，再 orch_mode start。用 team_task_create 拆解任务，在 write_scopes 声明可写路径，用 reassign 分配给执行者子代理；优先复用已有子代理。只读检查、规划和验收，验收必须基于最后一次写入后的实际测试证据；完成后 orch_mode complete 并 present 交付。",
    [EXECUTOR_PRESET]: "你是受管执行者。只修改本人 in_progress 官方任务分配的 write_scopes；越界改动会判失败且不会回滚。先读任务和范围，完成后运行实际验证命令并报告改动、命令、退出码和风险。不得自行认领任务或修改 write_scopes；需要新范围时回报协调者。",
};
export function renderStatusCard(ctx, state, preset, agent) {
    if (!state.active || preset === undefined || !ORCH_PRESETS.has(preset))
        return '';
    const fresh = state.evidence.filter(item => !item.stale && (state.lastWriteAt === undefined || item.at >= state.lastWriteAt));
    const stale = state.evidence.filter(item => item.stale).length;
    const managed = isManagedPreset(preset);
    const template = selectMessageTemplate({ preset });
    const lines = [
        '## 编排状态（v1 Hook）',
        `- 阶段：${state.phase}`,
        '- 写域：官方 Team 任务 write_scopes（仅 in_progress 且归属本人）',
        `- 验证证据：${fresh.length} 条新鲜 / ${stale} 条失效${state.lastWriteAt === undefined ? '' : '（最后一次写入后需重新验证）'}`,
        `- 当前回报模板：${template.name}（${template.fields.join(' / ')}）`,
    ];
    if (managed) {
        const paths = writableScopesOf(ctx, state, agent);
        lines.push(`- 有效写域：${paths.length === 0 ? '只读（无授权）' : paths.join('、')}`);
    }
    const hint = ROLE_HINT[preset];
    if (hint !== undefined)
        lines.push(`- 本角色护栏：${hint}`);
    if (managed)
        lines.push('- 工具可用≠有授权：越界改动会让调用失败，且不会回滚。');
    return lines.join('\n');
}
export const PROMPT_NAME = 'orchestrator:v1-status';
export const PROMPT_ORDER = 134;
// 自动记忆缺失时只加一行短提示；能力本身由 dsh-auto-memory 提供，这里不实现记忆。
const MEMORY_MISSING_LINE = '- 记忆能力未启用：安装 dsh-auto-memory 后重启 DSH（dsh plugin --profile <profile> add dsh-auto-memory）';
export function registerPrompt(ctx, memoryMissing = false) {
    const systemPrompt = ctx.systemPrompt;
    if (systemPrompt === undefined) {
        invoke(ctx.logger, 'warn', 'orchestrator: systemPrompt 不可用，状态卡未注册');
        return;
    }
    systemPrompt.context({
        name: PROMPT_NAME,
        order: PROMPT_ORDER,
        interpolate: false,
        text: ({ agent }) => {
            const preset = presetOf(ctx, agent);
            if (preset === undefined)
                return '';
            const cwd = workingDirectoryOf(ctx, agent) ?? cwdOf(agent);
            const state = readStateAt(stateFileForRoot(findStateRoot(cwd)));
            const card = renderStatusCard(ctx, state, preset, agent);
            return memoryMissing && card !== '' ? `${card}\n${MEMORY_MISSING_LINE}` : card;
        },
    });
}
