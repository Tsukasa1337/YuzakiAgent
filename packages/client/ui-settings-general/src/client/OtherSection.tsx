/** Settings for the native capabilities distributed with YuzakiAgent. */
import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import {
  IconAgentsOutlineMedium, IconApiOutlineMedium, IconCheckCircleFillMedium, IconCompactOutlineMedium,
  IconCursorOutlineMedium, IconGlobeOutlineMedium, IconInfoOutlineMedium, IconLoadingOutlineMedium,
  IconRefreshOutlineMedium, IconSparkleMedium, IconTerminalOutlineMedium, IconBranchOutlineMedium,
  IconWarningOutlineMedium, Switch, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { YuzakiKey } from './yuzaki-locales.ts'
import css from './YuzakiSection.module.css'

const LABEL_KEYS: Record<string, YuzakiKey> = {
  'billion-context': 'feature.billion', 'subagents': 'feature.subagents', 'web': 'feature.web',
  'agent-loop': 'feature.loop', 'terminal': 'feature.terminal', 'computer-use': 'feature.computer',
  'forge': 'feature.forge', 'connectors': 'feature.connectors', 'cot-translation': 'feature.translation',
}
const DESC_KEYS: Record<string, YuzakiKey> = {
  'billion-context': 'feature.billion.desc', 'subagents': 'feature.subagents.desc', 'web': 'feature.web.desc',
  'agent-loop': 'feature.loop.desc', 'terminal': 'feature.terminal.desc', 'computer-use': 'feature.computer.desc',
  'forge': 'feature.forge.desc', 'connectors': 'feature.connectors.desc', 'cot-translation': 'feature.translation.desc',
}
function featureIcon(id: string): ReactNode {
  switch (id) {
    case 'billion-context': return <IconCompactOutlineMedium size={18} />
    case 'subagents': return <IconAgentsOutlineMedium size={18} />
    case 'web': return <IconGlobeOutlineMedium size={18} />
    case 'agent-loop': return <IconRefreshOutlineMedium size={18} />
    case 'terminal': return <IconTerminalOutlineMedium size={18} />
    case 'computer-use': return <IconCursorOutlineMedium size={18} />
    case 'forge': return <IconBranchOutlineMedium size={18} />
    case 'connectors': return <IconApiOutlineMedium size={18} />
    case 'cot-translation': return <IconSparkleMedium size={18} />
    default: return <IconCompactOutlineMedium size={18} />
  }
}
interface CatalogItem { id: string }
interface FeaturesReply { enabled: Record<string, boolean>; catalog?: CatalogItem[]; error?: string; ok?: boolean }

async function featuresRequest(body: Record<string, unknown>): Promise<FeaturesReply> {
  const response = await fetch('/yuzaki-api/admin', {
    method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  })
  const result = await response.json() as FeaturesReply
  if (!response.ok || result.ok === false) throw new Error(result.error || `HTTP ${response.status}`)
  return result
}

interface FeatureCardProps {
  item: CatalogItem
  enabled: boolean
  busy: boolean
  t: PropsLocale<'yuzaki'>['t']
  onToggle: (id: string, next: boolean) => Promise<void>
}

function FeatureCard({ item, enabled, busy, t, onToggle }: FeatureCardProps): ReactNode {
  const change = useCallback((next: boolean): void => { void onToggle(item.id, next) }, [item.id, onToggle])
  const labelKey = LABEL_KEYS[item.id]
  const descKey = DESC_KEYS[item.id]
  if (!labelKey || !descKey) return null
  const label = t(labelKey)
  const description = t(descKey)
  return <div className={css.feature} data-on={enabled}>
    <span className={css.featureIcon} aria-hidden="true">{featureIcon(item.id)}</span>
    <span className={css.featureLabel}>{label}</span>
    <Tooltip label={description} side="top" maxWidth={280} openOnClick>
      <button type="button" className={css.iconButton} aria-label={description}>
        <IconInfoOutlineMedium size={15} />
      </button>
    </Tooltip>
    <Switch checked={enabled} disabled={busy} label={label} onChange={change} />
  </div>
}

export function OtherSection({ t }: PropsLocale<'yuzaki'>): ReactNode {
  const [catalog, setCatalog] = useState<CatalogItem[]>([])
  const [enabled, setEnabled] = useState<Record<string, boolean>>({})
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    void featuresRequest({ kind: 'features', op: 'status' }).then((result) => {
      if (!active) return
      setCatalog(result.catalog ?? [])
      setEnabled(result.enabled)
      setLoaded(true)
    }).catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : String(reason)) })
    return () => { active = false }
  }, [])

  const toggle = useCallback(async (id: string, next: boolean): Promise<void> => {
    if (busy) return
    setBusy(id); setError(''); setNotice('')
    try {
      const result = await featuresRequest({ kind: 'features', op: 'save', id, enabled: next })
      setEnabled(result.enabled)
      setNotice(t('feature.saved'))
    } catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)) }
    finally { setBusy('') }
  }, [busy, t])

  return <div className={css.page}>
    <div className={css.heading}>
      <h2 className={css.title}>{t('other.title')}</h2>
      <Tooltip label={t('other.hint')} side="bottom" maxWidth={320} openOnClick>
        <button type="button" className={css.iconButton} aria-label={t('other.hint')}>
          <IconInfoOutlineMedium size={16} />
        </button>
      </Tooltip>
      <div className={css.headingStatus}>
        {notice && <span className={css.saved} role="status" aria-label={notice}><IconCheckCircleFillMedium size={16} /></span>}
      </div>
    </div>
    {error && <div className={css.error} role="alert"><IconWarningOutlineMedium size={16} />{t('other.loadError')}: {error}</div>}
    {!loaded && !error && <div className={css.loading} role="status" aria-label={t('other.loading')}>
      <IconLoadingOutlineMedium size={20} className={css.spin} />
    </div>}
    {loaded && <div className={css.featureGrid}>{catalog.map(item => <FeatureCard
      key={item.id} item={item} enabled={enabled[item.id] === true} busy={busy !== ''} t={t} onToggle={toggle}
    />)}</div>}
  </div>
}
