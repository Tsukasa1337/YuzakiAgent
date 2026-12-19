/** Browser cache and owner-only API for the host-owned orchestration preference. */

export const ORCHESTRATION_KEY = 'yuzaki.orchestration'
export const ORCHESTRATION_EVENT = 'yuzaki-orchestration-change'
let writeEpoch = 0

/** Read the last confirmed server state for synchronous UI rendering. */
export function orchestrationSnapshot(): boolean {
  try { return window.localStorage.getItem(ORCHESTRATION_KEY) === '1' } catch { return false }
}

/** Publish a confirmed state to every model-menu reader in this document. */
export function publishOrchestration(enabled: boolean): void {
  try { window.localStorage.setItem(ORCHESTRATION_KEY, enabled ? '1' : '0') } catch { /* storage may be unavailable */ }
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(ORCHESTRATION_EVENT, { detail: { enabled } }))
}

async function requestOrchestration(enabled?: boolean): Promise<boolean> {
  const response = await fetch('/yuzaki-api/admin', {
    method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
    body: JSON.stringify(enabled === undefined
      ? { kind: 'orchestration', op: 'status' }
      : { kind: 'orchestration', op: 'save', enabled }),
  })
  const payload: unknown = await response.json().catch(() => null)
  if (payload === null || typeof payload !== 'object') throw new Error(response.statusText)
  const ok = 'ok' in payload && payload.ok === true
  const state = 'enabled' in payload && typeof payload.enabled === 'boolean' ? payload.enabled : undefined
  if (!response.ok || !ok || state === undefined) {
    const detail = 'error' in payload ? String(payload.error) : response.statusText
    throw new Error(detail)
  }
  return state
}

/** Read host state without overwriting a newer local save. */
export async function refreshOrchestration(): Promise<boolean | null> {
  const epoch = writeEpoch
  try {
    const enabled = await requestOrchestration()
    if (epoch !== writeEpoch) return null
    publishOrchestration(enabled)
    return enabled
  } catch { return null }
}

/** Save and publish host state; return null on success or a user-facing failure message. */
export async function saveOrchestration(enabled: boolean): Promise<string | null> {
  writeEpoch += 1
  try {
    const saved = await requestOrchestration(enabled)
    publishOrchestration(saved)
    return null
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
}
