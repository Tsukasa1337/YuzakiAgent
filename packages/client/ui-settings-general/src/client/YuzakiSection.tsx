/** YuzakiAgent management page: operator prompt, rules, skills and automatic retry settings. */
import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import {
  IconArchiveOutlineMedium, IconCheckCircleFillMedium, IconChecklistOutlineMedium, IconCloseOutlineMedium,
  IconEditOutlineMedium, IconFolderOpenOutlineMedium, IconGaugeOutlineMedium, IconInfoOutlineMedium,
  IconListPenOutlineMedium, IconLoadingOutlineMedium, IconPlayOutlineMedium, IconPlusOutlineMedium,
  IconQueueOutlineMedium, IconRefreshOutlineMedium, IconSaveOutlineMedium, IconSkillOutlineMedium,
  IconSlidersTwoOutlineMedium, IconSparkleMedium, IconTrashOutlineMedium, IconWarningTriangleOutlineMedium,
  Switch, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import clsx from 'clsx'
import css from './YuzakiSection.module.css'

type Tab = 'rules' | 'skills' | 'prompt' | 'retry'
type Reply = { ok?: boolean; error?: string }
interface RuleItem { id: string; name: string; target: string; size: number }
interface Candidate { path: string; selected: boolean }
interface RulesData {
  rules: RuleItem[]
  active: string | null
  cwd: string
  cwd_candidates: Candidate[]
  workspace_policy: string
  workspace_policies: string[]
  agents_path?: string
  agents_synced?: boolean
}
interface RuleRead { id: string; name: string; target: string; content: string }
interface SkillItem {
  id: string
  description: string
  kind: string
  valid: boolean
  error: string | null
  size: number
  path: string
}
interface SkillRead extends SkillItem { content: string }
interface RetryData {
  autoRetry: boolean
  retryMax: number
  autoContinue: boolean
  continueMax: number
  continueText: string
}
type YuzakiSectionProps = PropsLocale<'yuzaki'>
const AGENT_FILES = ['AGENTS.md', 'CLAUDE.md'] as const

interface IconButtonProps {
  label: string
  icon: ReactNode
  onClick: () => void
  disabled?: boolean
  tone?: 'accent' | 'danger'
  side?: 'top' | 'bottom'
  expanded?: boolean
}

function IconButton({ label, icon, onClick, disabled = false, tone, side = 'top', expanded }: IconButtonProps): ReactNode {
  return <Tooltip label={label} side={side}>
    <button type="button" className={clsx(css.iconButton, tone === 'accent' && css.accent, tone === 'danger' && css.danger)}
      aria-label={label} aria-expanded={expanded} disabled={disabled} onClick={onClick}>
      {icon}
    </button>
  </Tooltip>
}

function InfoBadge({ label, icon }: { label: string; icon?: ReactNode }): ReactNode {
  return <Tooltip label={label} side="bottom" maxWidth={320} openOnClick>
    <span className={css.infoBadge} role="img" tabIndex={0} aria-label={label}>{icon ?? <IconInfoOutlineMedium size={16} />}</span>
  </Tooltip>
}

function tabLabel(tab: Tab, t: YuzakiSectionProps['t']): string {
  return t(tab === 'rules' ? 'tab.rules' : tab === 'skills' ? 'tab.skills' : tab === 'prompt' ? 'tab.prompt' : 'tab.retry')
}

function tabIcon(tab: Tab): ReactNode {
  if (tab === 'rules') return <IconChecklistOutlineMedium size={18} />
  if (tab === 'skills') return <IconSkillOutlineMedium size={18} />
  if (tab === 'prompt') return <IconListPenOutlineMedium size={18} />
  return <IconRefreshOutlineMedium size={18} />
}

interface RuleRowProps {
  rule: RuleItem
  active: boolean
  busy: boolean
  t: YuzakiSectionProps['t']
  onActivate: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

function RuleRow({ rule, active, busy, t, onActivate, onEdit, onDelete }: RuleRowProps): ReactNode {
  const activate = useCallback((): void => { onActivate(rule.id) }, [onActivate, rule.id])
  const edit = useCallback((): void => { onEdit(rule.id) }, [onEdit, rule.id])
  const remove = useCallback((): void => { onDelete(rule.id) }, [onDelete, rule.id])
  return <div className={css.item} data-active={active}>
    {active
      ? <Tooltip label={t('rule.active')} side="top"><span className={css.activeIcon} role="img" tabIndex={0} aria-label={t('rule.active')}><IconCheckCircleFillMedium size={18} /></span></Tooltip>
      : <span className={css.itemIcon} aria-hidden="true"><IconChecklistOutlineMedium size={18} /></span>}
    <div className={css.itemText}>
      <span className={css.itemName}>{rule.name || rule.id}</span>
      <span className={css.itemMeta}>{rule.target}</span>
    </div>
    <div className={css.itemActions}>
      {!active && <IconButton label={t('action.activate')} icon={<IconPlayOutlineMedium size={17} />} disabled={busy} onClick={activate} />}
      <IconButton label={t('action.edit')} icon={<IconEditOutlineMedium size={17} />} disabled={busy} onClick={edit} />
      <IconButton label={t('action.delete')} icon={<IconTrashOutlineMedium size={17} />} tone="danger" disabled={busy} onClick={remove} />
    </div>
  </div>
}

interface SkillRowProps {
  skill: SkillItem
  busy: boolean
  t: YuzakiSectionProps['t']
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

function SkillRow({ skill, busy, t, onEdit, onDelete }: SkillRowProps): ReactNode {
  const edit = useCallback((): void => { onEdit(skill.id) }, [onEdit, skill.id])
  const remove = useCallback((): void => { onDelete(skill.id) }, [onDelete, skill.id])
  return <div className={css.item} data-invalid={!skill.valid}>
    {skill.valid
      ? <span className={css.itemIcon} aria-hidden="true"><IconSkillOutlineMedium size={18} /></span>
      : <Tooltip label={skill.error || t('skill.invalid')} side="top" maxWidth={280}><span className={css.invalidIcon} role="img" tabIndex={0} aria-label={skill.error || t('skill.invalid')}><IconWarningTriangleOutlineMedium size={18} /></span></Tooltip>}
    <div className={css.itemText}>
      <span className={css.itemName}>{skill.id}</span>
      {skill.description && <span className={css.itemMeta}>{skill.description}</span>}
    </div>
    <div className={css.itemActions}>
      <IconButton label={t('action.edit')} icon={<IconEditOutlineMedium size={17} />} disabled={busy} onClick={edit} />
      <IconButton label={t('action.delete')} icon={<IconTrashOutlineMedium size={17} />} tone="danger" disabled={busy} onClick={remove} />
    </div>
  </div>
}

async function request<T>(body: Record<string, unknown>): Promise<T> {
  const response = await fetch('/yuzaki-api/admin', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const result = await response.json() as T & Reply
  if (!response.ok || result.ok === false) throw new Error(result.error || `HTTP ${response.status}`)
  return result
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function bytes(data: Uint8Array): string {
  let out = ''
  for (let i = 0; i < data.length; i += 8192) out += String.fromCharCode(...data.subarray(i, i + 8192))
  return btoa(out)
}

export function YuzakiSection({ t }: YuzakiSectionProps): ReactNode {
  const [tab, setTab] = useState<Tab>('rules')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [rulesData, setRulesData] = useState<RulesData | null>(null)
  const [ruleEditing, setRuleEditing] = useState(false)
  const [ruleOptionsOpen, setRuleOptionsOpen] = useState(false)
  const [ruleId, setRuleId] = useState('')
  const [ruleName, setRuleName] = useState('')
  const [ruleTarget, setRuleTarget] = useState('AGENTS.md')
  const [ruleContent, setRuleContent] = useState('')
  const [skillData, setSkillData] = useState<SkillItem[]>([])
  const [skillEditing, setSkillEditing] = useState(false)
  const [skillId, setSkillId] = useState('')
  const [skillDesc, setSkillDesc] = useState('')
  const [skillContent, setSkillContent] = useState('')
  const [promptText, setPromptText] = useState('')
  const [promptCustom, setPromptCustom] = useState(false)
  const [retry, setRetry] = useState<RetryData>({
    autoRetry: true,
    retryMax: 3,
    autoContinue: false,
    continueMax: 3,
    continueText: '',
  })

  const run = useCallback(async (task: () => Promise<void>): Promise<void> => {
    if (busy) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await task()
    } catch (failure) {
      setError(message(failure))
    } finally {
      setBusy(false)
    }
  }, [busy])

  const refreshRules = useCallback(async (): Promise<void> => {
    setRulesData(await request<RulesData>({ kind: 'rules', op: 'status' }))
  }, [])

  const refreshSkills = useCallback(async (): Promise<void> => {
    const result = await request<{ skills: SkillItem[] }>({ kind: 'skills', op: 'status' })
    setSkillData(result.skills)
  }, [])

  const loadPrompt = useCallback(async (): Promise<void> => {
    const result = await request<{ content: string; customized: boolean }>({ kind: 'prompt', op: 'get' })
    setPromptText(result.content)
    setPromptCustom(result.customized)
  }, [])

  const loadRetry = useCallback(async (): Promise<void> => {
    const result = await request<{ settings: RetryData }>({ kind: 'retry', op: 'get' })
    setRetry(result.settings)
  }, [])

  useEffect(() => {
    void run(refreshRules)
  }, [])

  function selectTab(next: Tab): void {
    setTab(next)
    setRuleEditing(false)
    setRuleOptionsOpen(false)
    setSkillEditing(false)
    setError('')
    setNotice('')
    void run(async () => {
      if (next === 'rules') await refreshRules()
      else if (next === 'skills') await refreshSkills()
      else if (next === 'prompt') await loadPrompt()
      else await loadRetry()
    })
  }

  const openRule = useCallback(async (id: string): Promise<void> => {
    await run(async () => {
      const item = await request<RuleRead>({ kind: 'rules', op: 'read', id })
      setRuleId(item.id)
      setRuleName(item.name)
      setRuleTarget(item.target)
      setRuleContent(item.content)
      setRuleEditing(true)
    })
  }, [run])

  const newRule = useCallback((): void => {
    setRuleEditing(true)
    setRuleId('')
    setRuleName('')
    setRuleTarget(AGENT_FILES[0])
    setRuleContent('')
    setError('')
    setNotice('')
  }, [])

  const ruleAction = useCallback((op: string, id: string, extra: Record<string, unknown> = {}): void => {
    void run(async () => {
      await request({ kind: 'rules', op, id, ...extra })
      await refreshRules()
      if (op === 'save') setRuleEditing(false)
      if (op === 'delete' && id === ruleId) setRuleEditing(false)
      setNotice(t(op === 'activate' ? 'notice.ruleActivated' : 'notice.rulesUpdated'))
    })
  }, [refreshRules, ruleId, run, t])

  const resetRules = useCallback((): void => {
    void run(async () => {
      await request({ kind: 'rules', op: 'reset' })
      await refreshRules()
      setNotice(t('notice.resetFactory'))
    })
  }, [refreshRules, run, t])

  const saveRule = useCallback((): void => {
    ruleAction('save', ruleId.trim(), { name: ruleName, target: ruleTarget, content: ruleContent })
  }, [ruleAction, ruleContent, ruleId, ruleName, ruleTarget])

  function setPolicy(policy: string): void {
    void run(async () => {
      await request({ kind: 'rules', op: 'set-policy', policy })
      await refreshRules()
    })
  }

  function toggleCandidate(item: Candidate): void {
    void run(async () => {
      await request({ kind: 'rules', op: 'toggle-cwd', path: item.path, enabled: !item.selected })
      await refreshRules()
    })
  }

  const openSkill = useCallback(async (id: string): Promise<void> => {
    await run(async () => {
      const item = await request<SkillRead>({ kind: 'skills', op: 'read', id })
      setSkillId(item.id)
      setSkillDesc(item.description)
      setSkillContent(item.content)
      setSkillEditing(true)
    })
  }, [run])

  const newSkill = useCallback((): void => {
    setSkillEditing(true)
    setSkillId('')
    setSkillDesc('')
    setSkillContent('')
    setError('')
    setNotice('')
  }, [])

  const importFiles = useCallback(async (files: File[]): Promise<void> => {
    if (!files.length) return
    await run(async () => {
      const payload: Record<string, unknown> = { kind: 'skill-import', op: 'import' }
      const single = files.length === 1 ? files[0] : undefined
      if (single && /\.(zip|tgz|tar\.gz|tar|skill)$/i.test(single.name)) {
        payload.name = single.name
        payload.data = bytes(new Uint8Array(await single.arrayBuffer()))
      } else {
        payload.name = ''
        payload.files = await Promise.all(files.map(async (file) => {
          const relative = (file as File & { webkitRelativePath?: string }).webkitRelativePath
          return {
            path: relative || file.name,
            content: bytes(new Uint8Array(await file.arrayBuffer())),
            encoding: 'base64',
          }
        }))
      }
      await request(payload)
      await refreshSkills()
      setNotice(t('notice.imported'))
    })
  }, [refreshSkills, run, t])

  const pickFolder = useCallback((): void => {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.setAttribute('webkitdirectory', '')
    input.addEventListener('change', () => { void importFiles(Array.from(input.files ?? [])) }, { once: true })
    input.click()
  }, [importFiles])

  const pickArchive = useCallback((): void => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.zip,.tgz,.tar.gz,.tar,.skill'
    input.addEventListener('change', () => { void importFiles(Array.from(input.files ?? [])) }, { once: true })
    input.click()
  }, [importFiles])

  const deleteSkill = useCallback((id: string): void => {
    void run(async () => {
      await request({ kind: 'skills', op: 'delete', id })
      await refreshSkills()
      if (id === skillId) setSkillEditing(false)
    })
  }, [refreshSkills, run, skillId])

  const saveSkill = useCallback((): void => {
    void run(async () => {
      await request({ kind: 'skills', op: 'save', id: skillId.trim(), description: skillDesc, content: skillContent })
      await refreshSkills()
      setSkillEditing(false)
      setNotice(t('notice.skillSaved'))
    })
  }, [refreshSkills, run, skillContent, skillDesc, skillId, t])

  const savePrompt = useCallback((): void => {
    void run(async () => {
      const result = await request<{ content: string; customized: boolean }>({
        kind: 'prompt', op: 'save', content: promptText,
      })
      setPromptText(result.content)
      setPromptCustom(true)
      setNotice(t('notice.promptSaved'))
    })
  }, [promptText, run, t])

  const resetPrompt = useCallback((): void => {
    void run(async () => {
      await request({ kind: 'prompt', op: 'reset' })
      setPromptText('')
      setPromptCustom(false)
      setNotice(t('notice.promptReset'))
      await loadPrompt()
    })
  }, [loadPrompt, run, t])

  const saveRetry = useCallback((): void => {
    void run(async () => {
      const result = await request<{ settings: RetryData }>({ kind: 'retry', op: 'save', settings: retry })
      setRetry(result.settings)
      setNotice(t('notice.retrySaved'))
    })
  }, [retry, run, t])

  const refreshRulesNow = useCallback((): void => { void run(refreshRules) }, [refreshRules, run])
  const refreshSkillsNow = useCallback((): void => { void run(refreshSkills) }, [refreshSkills, run])
  const toggleRuleOptions = useCallback((): void => { setRuleOptionsOpen(open => !open) }, [])
  const activateRule = useCallback((id: string): void => { ruleAction('activate', id) }, [ruleAction])
  const editRule = useCallback((id: string): void => { void openRule(id) }, [openRule])
  const deleteRule = useCallback((id: string): void => { ruleAction('delete', id) }, [ruleAction])
  const editSkill = useCallback((id: string): void => { void openSkill(id) }, [openSkill])
  const removeSkill = useCallback((id: string): void => { deleteSkill(id) }, [deleteSkill])
  const closeRuleEditor = useCallback((): void => { setRuleEditing(false) }, [])
  const closeSkillEditor = useCallback((): void => { setSkillEditing(false) }, [])
  const changeAutoRetry = useCallback((autoRetry: boolean): void => { setRetry(previous => ({ ...previous, autoRetry })) }, [])
  const changeAutoContinue = useCallback((autoContinue: boolean): void => { setRetry(previous => ({ ...previous, autoContinue })) }, [])

  return <div className={css.page}>
    <div className={css.heading}>
      <h2 className={css.title}>{t('nav')}</h2>
      <div className={css.headingStatus}>
        {busy
          ? <span className={css.working} role="status" aria-label={t('status.working')}><IconLoadingOutlineMedium size={16} className={css.spin} /></span>
          : notice
            ? <Tooltip label={notice} side="bottom" maxWidth={320}><span className={css.saved} role="status" aria-label={notice}><IconCheckCircleFillMedium size={16} /></span></Tooltip>
            : null}
      </div>
    </div>
    <div className={css.tabs} role="tablist" aria-label={t('nav')}>
      {(['rules', 'skills', 'prompt', 'retry'] as const).map(item => <Tooltip key={item} label={tabLabel(item, t)} side="bottom">
        <button
          type="button"
          role="tab"
          className={css.tab}
          aria-label={tabLabel(item, t)}
          aria-selected={tab === item}
          data-active={tab === item}
          onClick={() => { selectTab(item) }}
        >
          <span className={css.tabIcon} aria-hidden="true">{tabIcon(item)}</span>
          <span className={css.tabText}>{tabLabel(item, t)}</span>
        </button>
      </Tooltip>)}
    </div>
    {error && <div className={css.error} role="alert"><IconWarningTriangleOutlineMedium size={16} /><span>{error}</span></div>}

    {tab === 'rules' && <div className={css.panel} role="tabpanel" aria-label={t('tab.rules')}>
      <div className={css.toolbar}>
        <div className={css.toolbarGroup}>
          <IconButton label={t('action.newRule')} icon={<IconPlusOutlineMedium size={18} />} tone="accent" onClick={newRule} />
          <IconButton label={t('action.refresh')} icon={<IconRefreshOutlineMedium size={18} />} disabled={busy} onClick={refreshRulesNow} />
          <IconButton label={t('action.resetFactory')} icon={<IconArchiveOutlineMedium size={18} />} disabled={busy} onClick={resetRules} />
          <IconButton label={t('rule.options')} icon={<IconSlidersTwoOutlineMedium size={18} />} expanded={ruleOptionsOpen}
            onClick={toggleRuleOptions} />
        </div>
        <InfoBadge label={t('rule.paths', {
          cwd: rulesData?.cwd || t('rule.unset'),
          active: rulesData?.active || t('rule.none'),
        })} />
      </div>

      {ruleOptionsOpen && <div className={css.optionsPanel} id="yuzaki-rule-options">
        <div className={css.policyRow}>
          <IconSlidersTwoOutlineMedium size={16} />
          <label className={css.inlineField}>
            <span>{t('rule.policy')}</span>
            <select
              className={css.select}
              aria-label={t('rule.policy')}
              value={rulesData?.workspace_policy ?? 'fallback'}
              disabled={busy || !rulesData}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => { setPolicy(event.target.value) }}
            >{(rulesData?.workspace_policies ?? ['fallback', 'strict', 'always']).map(policy => (
                <option key={policy} value={policy}>{policy}</option>
              ))}</select>
          </label>
        </div>
        {rulesData?.cwd_candidates.map(item => <label className={css.candidate} key={item.path}>
          <input type="checkbox" checked={item.selected} disabled={busy} onChange={() => { toggleCandidate(item) }} />
          <IconFolderOpenOutlineMedium size={16} />
          <span>{item.path}</span>
        </label>)}
        {rulesData && rulesData.cwd_candidates.length === 0 && <div className={css.hint}>{t('rule.candidatesEmpty')}</div>}
      </div>}

      <div className={css.list}>
        {rulesData?.rules.map(rule => <RuleRow key={rule.id} rule={rule} active={rulesData.active === rule.id} busy={busy} t={t}
          onActivate={activateRule} onEdit={editRule} onDelete={deleteRule} />)}
        {rulesData && rulesData.rules.length === 0 && <div className={css.empty}>{t('rule.empty')}</div>}
      </div>

      {ruleEditing && <div className={css.editor} id="yuzaki-rule-editor">
        <div className={css.editorHead}>
          <h3>{ruleId ? t('rule.editing') : t('action.newRule')}</h3>
          <div className={css.toolbarGroup}>
            <IconButton label={t('action.saveRule')} icon={<IconSaveOutlineMedium size={18} />} tone="accent" disabled={busy || !ruleId.trim()} onClick={saveRule} />
            <IconButton label={t('action.close')} icon={<IconCloseOutlineMedium size={18} />} onClick={closeRuleEditor} />
          </div>
        </div>
        <div className={css.fieldRow}>
          <label className={css.field}>
            <span>{t('rule.id')}</span>
            <input placeholder={t('rule.idPlaceholder')} value={ruleId} onChange={(event: ChangeEvent<HTMLInputElement>) => { setRuleId(event.target.value) }} />
          </label>
          <label className={css.field}>
            <span>{t('rule.target')}</span>
            <select value={ruleTarget} onChange={(event: ChangeEvent<HTMLSelectElement>) => { setRuleTarget(event.target.value) }}>
              {AGENT_FILES.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
        </div>
        <label className={css.field}>
          <span>{t('rule.name')}</span>
          <input placeholder={t('rule.namePlaceholder')} value={ruleName} onChange={(event: ChangeEvent<HTMLInputElement>) => { setRuleName(event.target.value) }} />
        </label>
        <label className={css.field}>
          <span>{t('rule.content')}</span>
          <textarea placeholder={t('rule.contentPlaceholder')} value={ruleContent} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => { setRuleContent(event.target.value) }} />
        </label>
      </div>}
    </div>}

    {tab === 'skills' && <div className={css.panel} role="tabpanel" aria-label={t('tab.skills')}>
      <div className={css.toolbar}>
        <div className={css.toolbarGroup}>
          <IconButton label={t('action.newSkill')} icon={<IconPlusOutlineMedium size={18} />} tone="accent" onClick={newSkill} />
          <IconButton label={t('action.importArchive')} icon={<IconArchiveOutlineMedium size={18} />} disabled={busy} onClick={pickArchive} />
          <IconButton label={t('action.importFolder')} icon={<IconFolderOpenOutlineMedium size={18} />} disabled={busy} onClick={pickFolder} />
          <IconButton label={t('action.refresh')} icon={<IconRefreshOutlineMedium size={18} />} disabled={busy} onClick={refreshSkillsNow} />
        </div>
        <InfoBadge label={t('skill.hint')} />
      </div>
      <div className={css.list}>
        {skillData.map(skill => <SkillRow key={skill.id} skill={skill} busy={busy} t={t} onEdit={editSkill} onDelete={removeSkill} />)}
        {!busy && skillData.length === 0 && <div className={css.empty}>{t('skill.empty')}</div>}
      </div>
      {skillEditing && <div className={css.editor} id="yuzaki-skill-editor">
        <div className={css.editorHead}>
          <h3>{skillId ? t('skill.editing') : t('action.newSkill')}</h3>
          <div className={css.toolbarGroup}>
            <IconButton label={t('action.saveSkill')} icon={<IconSaveOutlineMedium size={18} />} tone="accent" disabled={busy || !skillId.trim()} onClick={saveSkill} />
            <IconButton label={t('action.close')} icon={<IconCloseOutlineMedium size={18} />} onClick={closeSkillEditor} />
          </div>
        </div>
        <label className={css.field}>
          <span>{t('skill.id')}</span>
          <input placeholder={t('skill.idPlaceholder')} value={skillId} onChange={(event: ChangeEvent<HTMLInputElement>) => { setSkillId(event.target.value) }} />
        </label>
        <label className={css.field}>
          <span>{t('skill.desc')}</span>
          <input placeholder={t('skill.descPlaceholder')} value={skillDesc} onChange={(event: ChangeEvent<HTMLInputElement>) => { setSkillDesc(event.target.value) }} />
        </label>
        <label className={css.field}>
          <span>{t('skill.content')}</span>
          <textarea placeholder={t('skill.contentPlaceholder')} value={skillContent} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => { setSkillContent(event.target.value) }} />
        </label>
      </div>}
    </div>}

    {tab === 'prompt' && <div className={css.panel} role="tabpanel" aria-label={t('tab.prompt')}>
      <div className={css.toolbar}>
        <div className={css.toolbarGroup}>
          <IconButton label={t('action.savePrompt')} icon={<IconSaveOutlineMedium size={18} />} tone="accent" disabled={busy || !promptText.trim()} onClick={savePrompt} />
          <IconButton label={t('action.resetPrompt')} icon={<IconRefreshOutlineMedium size={18} />} disabled={busy} onClick={resetPrompt} />
        </div>
        <InfoBadge label={t(promptCustom ? 'prompt.customHint' : 'prompt.builtinHint')} icon={promptCustom ? <IconSparkleMedium size={16} /> : <IconInfoOutlineMedium size={16} />} />
      </div>
      <textarea
        className={clsx(css.area, css.promptArea)}
        aria-label={t('tab.prompt')}
        value={promptText}
        disabled={busy}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => { setPromptText(event.target.value) }}
      />
    </div>}

    {tab === 'retry' && <div className={css.panel} role="tabpanel" aria-label={t('tab.retry')}>
      <div className={css.toolbar}>
        <div className={css.toolbarGroup}>
          <IconButton label={t('action.saveRetry')} icon={<IconSaveOutlineMedium size={18} />} tone="accent" disabled={busy} onClick={saveRetry} />
        </div>
      </div>
      <div className={css.settingsList}>
        <div className={css.settingRow}>
          <span className={css.settingIcon} aria-hidden="true"><IconRefreshOutlineMedium size={18} /></span>
          <span className={css.settingLabel}>{t('retry.autoRetry')}</span>
          <Switch checked={retry.autoRetry} disabled={busy} label={t('retry.autoRetry')} onChange={changeAutoRetry} />
        </div>
        <label className={css.settingRow}>
          <span className={css.settingIcon} aria-hidden="true"><IconGaugeOutlineMedium size={18} /></span>
          <span className={css.settingLabel}>{t('retry.retryMax')}</span>
          <input className={css.numberInput} type="number" min="0" max="20" aria-label={t('retry.retryMax')} value={retry.retryMax} disabled={busy}
            onChange={(event) => { setRetry({ ...retry, retryMax: Number(event.target.value) }) }} />
        </label>
        <div className={css.settingRow}>
          <span className={css.settingIcon} aria-hidden="true"><IconPlayOutlineMedium size={18} /></span>
          <span className={css.settingLabel}>{t('retry.autoContinue')}</span>
          <Switch checked={retry.autoContinue} disabled={busy} label={t('retry.autoContinue')} onChange={changeAutoContinue} />
        </div>
        <label className={css.settingRow}>
          <span className={css.settingIcon} aria-hidden="true"><IconQueueOutlineMedium size={18} /></span>
          <span className={css.settingLabel}>{t('retry.continueMax')}</span>
          <input className={css.numberInput} type="number" min="0" max="20" aria-label={t('retry.continueMax')} value={retry.continueMax} disabled={busy}
            onChange={(event) => { setRetry({ ...retry, continueMax: Number(event.target.value) }) }} />
        </label>
        <label className={css.settingRow}>
          <span className={css.settingIcon} aria-hidden="true"><IconListPenOutlineMedium size={18} /></span>
          <span className={css.settingLabel}>{t('retry.continueText')}</span>
          <input className={css.textInput} aria-label={t('retry.continueText')} value={retry.continueText} disabled={busy}
            onChange={(event) => { setRetry({ ...retry, continueText: event.target.value }) }} />
        </label>
      </div>
    </div>}
  </div>
}
