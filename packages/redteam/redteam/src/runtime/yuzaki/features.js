/** Persistent, owner-selected capabilities for the built-in YuzakiAgent runtime. */
import fs from 'node:fs'
import path from 'node:path'
import { atomicWriteFile } from './core-support.js'

export const FEATURE_CATALOG = Object.freeze([
  { id: 'billion-context', label: 'feature.billion', description: 'feature.billion.desc' },
  { id: 'subagents', label: 'feature.subagents', description: 'feature.subagents.desc' },
  { id: 'web', label: 'feature.web', description: 'feature.web.desc' },
  { id: 'agent-loop', label: 'feature.loop', description: 'feature.loop.desc' },
  { id: 'terminal', label: 'feature.terminal', description: 'feature.terminal.desc' },
  { id: 'computer-use', label: 'feature.computer', description: 'feature.computer.desc' },
  { id: 'forge', label: 'feature.forge', description: 'feature.forge.desc' },
  { id: 'connectors', label: 'feature.connectors', description: 'feature.connectors.desc' },
  { id: 'cot-translation', label: 'feature.translation', description: 'feature.translation.desc' },
])
export const FEATURE_IDS = Object.freeze(FEATURE_CATALOG.map(item => item.id))
export const DEFAULT_FEATURES = Object.freeze(Object.fromEntries(FEATURE_IDS.map(id => [id, true])))

/** Tools withdrawn from every model when a capability is disabled. */
export const TOOLS_BY_FEATURE = Object.freeze({
  subagents: ['subagent', 'subagent_fork', 'list_subagent_models', 'send_message', 'wait_agent', 'list_agents', 'interrupt_agent'],
  web: ['web_search', 'web_fetch'],
  terminal: ['pwsh', 'bash', 'terminal_open', 'terminal_send', 'terminal_read', 'terminal_signal', 'terminal_close', 'terminal_list'],
  'computer-use': ['cua', 'cua_run_code'],
  forge: ['enter_worktree', 'exit_worktree'],
  connectors: ['list_mcp_resources', 'list_mcp_resource_templates', 'read_mcp_resource'],
})

/** Provider-configured delegation tools share the subagent prefix. */
export function featureOwnsTool(feature, name) {
  if (feature === 'subagents' && name.startsWith('subagent_')) return true
  if (feature === 'terminal' && name.startsWith('terminal_')) return true
  if (feature === 'connectors' && name.startsWith('mcp__')) return true
  return Array.isArray(TOOLS_BY_FEATURE[feature]) && TOOLS_BY_FEATURE[feature].includes(name)
}

/** Execution-time refusal for calls already admitted to a running step. */
export function featureDenial(snapshot, toolName) {
  if (!snapshot['agent-loop']) return { reason: 'Agent 循环已在 设置 → 其他 中关闭。启用后再发送消息。', info: { name: 'YuzakiFeatureError', code: 'YUZAKI_FEATURE_DISABLED' } }
  for (const id of FEATURE_IDS) {
    if (!snapshot[id] && featureOwnsTool(id, toolName)) return { reason: '该功能已在 设置 → 其他 中关闭：' + id, info: { name: 'YuzakiFeatureError', code: 'YUZAKI_FEATURE_DISABLED' } }
  }
  return undefined
}

/** Withdraw unavailable tools while retaining the protected PTC entry until the guard runs. */
export function maskedToolNames(snapshot, names) {
  if (!snapshot['agent-loop']) return [...new Set(names)].filter(name => name !== 'run_code')
  return [...new Set(names)].filter(name => featureDenial(snapshot, name) !== undefined)
}

export const featuresPath = home => path.join(home, 'yuzaki-features.json')

/** Invalid entries fall back to enabled; unknown entries are ignored. */
export function readFeatures(home) {
  const result = { ...DEFAULT_FEATURES }
  try {
    const parsed = JSON.parse(fs.readFileSync(featuresPath(home), 'utf8'))
    const values = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed.features : undefined
    if (values && typeof values === 'object' && !Array.isArray(values)) {
      for (const id of FEATURE_IDS) if (typeof values[id] === 'boolean') result[id] = values[id]
    }
  } catch (error) {
    if (error?.code !== 'ENOENT' && error?.name !== 'SyntaxError') result.readError = String(error)
  }
  return result
}

export async function setFeature(home, id, enabled) {
  if (!FEATURE_IDS.includes(id)) throw Object.assign(new Error('未知功能标识'), { status: 400 })
  if (typeof enabled !== 'boolean') throw Object.assign(new Error('功能开关必须是布尔值'), { status: 400 })
  const features = readFeatures(home)
  delete features.readError
  features[id] = enabled
  await atomicWriteFile(featuresPath(home), JSON.stringify({ version: 1, features }, null, 2) + '\n')
  return features
}
