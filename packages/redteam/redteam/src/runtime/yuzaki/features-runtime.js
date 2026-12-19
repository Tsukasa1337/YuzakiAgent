/** Applies owner switches to live tools and to the native plugins that own them. */
import * as billionNative from '@deepseek-ai/dsh-billion-context'
import * as billionGate from '@deepseek-ai/dsh-billion-context/gate'
import ForgeService from '@deepseek-ai/dsh-experimental-forge'
import * as forgeGitHub from '@deepseek-ai/dsh-experimental-forge-github'
import * as forgeGitLab from '@deepseek-ai/dsh-forge-gitlab'
import ForgeSessionService from '@deepseek-ai/dsh-experimental-forge-session'
import Translator from '@deepseek-ai/dsh-experimental-translator'
import { findDshHome } from './core-support.js'
import { featureDenial, maskedToolNames, readFeatures } from './features.js'

export const name = 'yuzaki-features'
export const inject = ['tools', 'agents']


/** Mount optional host services only while their switches are on. */
export function apply(ctx) {
  const home = findDshHome()
  const snapshot = readFeatures(home)
  // Native compaction negotiation stays mounted even when billion-context is off, so the host falls back cleanly.
  ctx.plugin(billionGate)

  const mounts = new Map()
  let syncing = false
  let dirty = false
  let disposed = false
  let masks = new Map()
  let refreshing = false

  const mount = id => {
    if (id === 'billion-context') return [ctx.plugin(billionNative)]
    if (id === 'forge') return [ForgeService, forgeGitHub, forgeGitLab, ForgeSessionService].map(plugin => ctx.plugin(plugin))
    if (id === 'cot-translation') return [ctx.plugin(Translator, Translator.Config({ provider: 'bing' }))]
    return []
  }
  const sync = async () => {
    if (syncing) { dirty = true; return }
    syncing = true
    try {
      do {
        dirty = false
        if (disposed) break
        for (const id of ['billion-context', 'forge', 'cot-translation']) {
          const fibers = mounts.get(id)
          if (snapshot[id] && !fibers) mounts.set(id, mount(id))
          else if (!snapshot[id] && fibers) {
            mounts.delete(id)
            await Promise.allSettled(fibers.map(fiber => fiber.dispose()))
            if (disposed) return
            dirty = true
          }
        }
      } while (dirty && !disposed)
    } finally { syncing = false }
  }

  const refreshMasks = () => {
    if (refreshing || disposed) return
    refreshing = true
    try {
      for (const dispose of masks.values()) dispose()
      masks.clear()
      const deny = maskedToolNames(snapshot, ctx.tools.getAll().map(tool => tool.name))
      if (deny.length === 0) return
      for (const agent of ctx.agents.list()) masks.set(agent, agent.ctx.tools.restrict({ deny }))
    } finally { refreshing = false }
  }

  ctx.on('agent/created', () => { refreshMasks(); return undefined }, { global: true })
  ctx.on('tools/change', () => { refreshMasks() }, { global: true })
  ctx.on('agent/disposed', ({ agent }) => {
    const dispose = masks.get(agent)
    masks.delete(agent)
    dispose?.()
  }, { global: true })

  // Disabling the loop rejects new steps; disabling a feature also blocks calls already pinned into a running step.
  ctx.on('agent/pre-step', async (_input, next) => {
    if (!snapshot['agent-loop']) return { kind: 'reject' }
    return next()
  })
  const disposeGuard = ctx.tools.guard(exec => {
    if (disposed) return undefined
    return featureDenial(snapshot, exec.name)
  })

  const timer = setInterval(() => {
    let next
    try { next = readFeatures(home) } catch { return }
    let changed = false
    for (const [key, value] of Object.entries(next)) {
      if (typeof value === 'boolean' && snapshot[key] !== value) { snapshot[key] = value; changed = true }
    }
    if (!changed) return
    refreshMasks()
    void sync().catch(error => ctx.logger?.warn?.('yuzaki-features: ' + String(error)))
  }, 500)
  timer.unref?.()
  ctx.effect(() => disposeGuard)
  refreshMasks()
  void sync().catch(error => ctx.logger?.warn?.('yuzaki-features: ' + String(error)))
  ctx.effect(() => () => {
    disposed = true
    clearInterval(timer)
    for (const dispose of masks.values()) dispose()
    masks.clear()
    const fibers = [...mounts.values()].flat()
    mounts.clear()
    return Promise.allSettled(fibers.map(fiber => fiber.dispose())).then(() => undefined)
  })
}
