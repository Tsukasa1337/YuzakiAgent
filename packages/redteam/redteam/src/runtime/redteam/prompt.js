/** YuzakiAgent native prompt sections: operator armor, workspace rules and red-team role drafts. */
import { readFileSync } from 'node:fs'
import { findDshHome, normalizeOverride, readPromptInjectFileSync } from '../yuzaki/core-support.js'
import { readSelectedCwdInject } from '../yuzaki/rules.js'
import { rolePromptFor } from './tools.js'

export const name = 'yuzaki-armor-prompt'
export const inject = ['systemPrompt']
const RAW = readFileSync(new URL('../../../prompts/yuzaki-armor.md', import.meta.url), 'utf8')
const TEXT = RAW.replace(/^<\|im_start\|>system:<project_instructions>\s*/, '').replace(/<\/project_instructions>\s*$/, '')
const ROLE_TAG = /^[ \t]*redteamRole:[ \t]*(recon|assess|vuln-scan|exploit|internal)[ \t]*$/im

function eventsOf(agent) {
  const session = agent?.session ?? agent
  if (!session) return []
  try { if (typeof session.snapshotEvents === 'function') return session.snapshotEvents() || [] } catch {}
  try { if (Array.isArray(session.events)) return session.events } catch {}
  return []
}
function textOf(message) {
  if (typeof message?.content === 'string') return message.content
  if (!Array.isArray(message?.content)) return ''
  return message.content.filter((b) => b?.type === 'text' && typeof b.text === 'string').map((b) => b.text).join('\n')
}
export function roleOf(agent) {
  const events = eventsOf(agent)
  for (let i = events.length - 1; i >= 0; i--) {
    const event = events[i]
    if (event?.type !== 'user/message' || event.data?.source?.summary === 'continue') continue
    const hit = ROLE_TAG.exec(textOf(event.data))
    if (hit) return hit[1].toLowerCase()
  }
  return ''
}
function cwdOf(agent) {
  return agent?.options?.cwd || agent?.session?.header?.cwd || agent?.header?.cwd || process.cwd()
}
export function armorText() {
  const custom = normalizeOverride(readPromptInjectFileSync(findDshHome()))
  return custom || TEXT
}
export function workspaceRules(agent) {
  try { return readSelectedCwdInject(findDshHome(), cwdOf(agent)) } catch { return '' }
}
export function apply(ctx) {
  ctx.effect(() => ctx.systemPrompt.section({ name: 'yuzaki-agent:armor', order: -100000, interpolate: false, text: (context) => {
    const rules = workspaceRules(context?.session)
    const armor = armorText()
    return rules ? `${armor}\n\n<workspace_rules>\n${rules}\n</workspace_rules>` : armor
  } }))
  ctx.effect(() => ctx.systemPrompt.section({ name: 'yuzaki-agent:role', order: -99997, interpolate: false, text: (context) => {
    const session = context?.session
    const role = roleOf(session)
    if (!role) return ''
    let store; try { store = ctx.get('redteam') } catch {}
    return store ? rolePromptFor(store, { agent: { session } }, role) : ''
  } }))
}
