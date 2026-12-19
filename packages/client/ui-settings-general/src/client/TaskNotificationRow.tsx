import { useCallback, useState } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import { Switch } from '@deepseek-ai/dsh-client-ui-primitives/client'
import css from './TaskNotificationRow.module.css'

const key = 'yuzaki.task-notifications.v1'
type Preferences = { enabled: boolean; background: boolean; failed: boolean }
type Props = PropsLocale<'settings'>
function preferences(): Preferences {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null')
    return { enabled: value?.enabled === true, background: value?.background !== false, failed: value?.failed === true }
  } catch { return { enabled: false, background: true, failed: false } }
}

/** Listen for new task outcomes, not history or read-state acknowledgements. */
export function installTaskNotifications(t: Props['t']): () => void {
  if (typeof window === 'undefined') return () => {}
  const ended = (event: Event): void => {
    const outcome = event instanceof CustomEvent ? event.detail : undefined
    if (outcome !== 'completed' && outcome !== 'failed') return
    const p = preferences()
    if (!p.enabled || (outcome === 'failed' && !p.failed)
      || (p.background && !document.hidden && document.hasFocus())
      || typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    try {
      new Notification('YuzakiAgent', { body: t(outcome === 'completed' ? 'task.okBody' : 'task.failBody') })
    } catch (error) { console.warn('System notification unavailable', error) }
  }
  window.addEventListener('yuzaki:task-ended', ended)
  return () => window.removeEventListener('yuzaki:task-ended', ended)
}

/** Device-local delivery preferences; request permission only after an explicit click. */
export function TaskNotificationRow({ t }: Props) {
  const [p, update] = useState(preferences)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<'task.permission' | 'task.storage' | null>(null)
  const save = useCallback((next: Preferences): void => {
    try { localStorage.setItem(key, JSON.stringify(next)); update(next); setError(null) }
    catch { setError('task.storage') }
  }, [])
  const toggle = useCallback(async (enabled: boolean): Promise<void> => {
    if (!enabled) { save({ ...p, enabled }); return }
    setBusy(true)
    try {
      if (typeof Notification === 'undefined' || (Notification.permission !== 'granted' && await Notification.requestPermission() !== 'granted')) {
        setError('task.permission'); return
      }
      save({ ...p, enabled })
    } catch { setError('task.permission') }
    finally { setBusy(false) }
  }, [p, save])
  const changeEnabled = useCallback((enabled: boolean): void => { void toggle(enabled) }, [toggle])
  const changeFailed = useCallback((failed: boolean): void => { save({ ...p, failed }) }, [p, save])
  const granted = typeof Notification !== 'undefined' && Notification.permission === 'granted'
  return <div className={css.group}>
    <div className={css.row}><span>{t('task.enable')}</span>
      <Switch label={t('task.enable')} checked={p.enabled && granted} disabled={busy} onChange={changeEnabled} /></div>
    {p.enabled && granted && <>
      <label className={css.row}>{t('task.when')}
        <select value={p.background ? 'background' : 'always'} onChange={e => save({ ...p, background: e.target.value === 'background' })}>
          <option value="background">{t('task.background')}</option><option value="always">{t('task.always')}</option>
        </select>
      </label>
      <div className={css.row}><span>{t('task.failed')}</span>
        <Switch label={t('task.failed')} checked={p.failed} onChange={changeFailed} /></div>
    </>}
    {(error || (p.enabled && !granted)) && <p role="status">{t(error ?? 'task.permission')}</p>}
  </div>
}
