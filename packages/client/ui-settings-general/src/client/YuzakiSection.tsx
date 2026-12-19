/** YuzakiAgent management page: operator prompt, rules, skills and automatic retry settings. */
import { useEffect, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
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
  const [ruleId, setRuleId] = useState('')
  const [ruleName, setRuleName] = useState('')
  const [ruleTarget, setRuleTarget] = useState('AGENTS.md')
  const [ruleContent, setRuleContent] = useState('')
  const [skillData, setSkillData] = useState<SkillItem[]>([])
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

  async function run(task: () => Promise<void>): Promise<void> {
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
  }

  async function refreshRules(): Promise<void> {
    setRulesData(await request<RulesData>({ kind: 'rules', op: 'status' }))
  }

  async function refreshSkills(): Promise<void> {
    const result = await request<{ skills: SkillItem[] }>({ kind: 'skills', op: 'status' })
    setSkillData(result.skills)
  }

  async function loadPrompt(): Promise<void> {
    const result = await request<{ content: string; customized: boolean }>({ kind: 'prompt', op: 'get' })
    setPromptText(result.content)
    setPromptCustom(result.customized)
  }

  async function loadRetry(): Promise<void> {
    const result = await request<{ settings: RetryData }>({ kind: 'retry', op: 'get' })
    setRetry(result.settings)
  }

  useEffect(() => {
    void run(refreshRules)
  }, [])

  function selectTab(next: Tab): void {
    setTab(next)
    setError('')
    setNotice('')
    void run(async () => {
      if (next === 'rules') await refreshRules()
      else if (next === 'skills') await refreshSkills()
      else if (next === 'prompt') await loadPrompt()
      else await loadRetry()
    })
  }

  async function openRule(id: string): Promise<void> {
    await run(async () => {
      const item = await request<RuleRead>({ kind: 'rules', op: 'read', id })
      setRuleId(item.id)
      setRuleName(item.name)
      setRuleTarget(item.target)
      setRuleContent(item.content)
    })
  }

  function newRule(): void {
    setRuleId('')
    setRuleName('')
    setRuleTarget(AGENT_FILES[0])
    setRuleContent('')
    setError('')
    setNotice('')
  }

  function ruleAction(op: string, id: string, extra: Record<string, unknown> = {}): void {
    void run(async () => {
      await request({ kind: 'rules', op, id, ...extra })
      await refreshRules()
      setNotice(t(op === 'activate' ? 'notice.ruleActivated' : 'notice.rulesUpdated'))
    })
  }

  function resetRules(): void {
    void run(async () => {
      await request({ kind: 'rules', op: 'reset' })
      await refreshRules()
      setNotice(t('notice.resetFactory'))
    })
  }

  function saveRule(): void {
    ruleAction('save', ruleId.trim(), { name: ruleName, target: ruleTarget, content: ruleContent })
  }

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

  async function openSkill(id: string): Promise<void> {
    await run(async () => {
      const item = await request<SkillRead>({ kind: 'skills', op: 'read', id })
      setSkillId(item.id)
      setSkillDesc(item.description)
      setSkillContent(item.content)
    })
  }

  function newSkill(): void {
    setSkillId('')
    setSkillDesc('')
    setSkillContent('')
    setError('')
    setNotice('')
  }

  async function importFiles(files: File[]): Promise<void> {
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
  }

  function pickFolder(): void {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.setAttribute('webkitdirectory', '')
    input.addEventListener('change', () => { void importFiles(Array.from(input.files ?? [])) }, { once: true })
    input.click()
  }

  function deleteSkill(id: string): void {
    void run(async () => {
      await request({ kind: 'skills', op: 'delete', id })
      await refreshSkills()
    })
  }

  function saveSkill(): void {
    void run(async () => {
      await request({ kind: 'skills', op: 'save', id: skillId.trim(), description: skillDesc, content: skillContent })
      await refreshSkills()
      setNotice(t('notice.skillSaved'))
    })
  }

  function savePrompt(): void {
    void run(async () => {
      const result = await request<{ content: string; customized: boolean }>({
        kind: 'prompt', op: 'save', content: promptText,
      })
      setPromptText(result.content)
      setPromptCustom(true)
      setNotice(t('notice.promptSaved'))
    })
  }

  function resetPrompt(): void {
    void run(async () => {
      await request({ kind: 'prompt', op: 'reset' })
      setPromptText('')
      setPromptCustom(false)
      setNotice(t('notice.promptReset'))
      await loadPrompt()
    })
  }

  function saveRetry(): void {
    void run(async () => {
      const result = await request<{ settings: RetryData }>({ kind: 'retry', op: 'save', settings: retry })
      setRetry(result.settings)
      setNotice(t('notice.retrySaved'))
    })
  }

  return <div className={css.page}>
    <h2 className={css.title}>{t('nav')}</h2>
    <div className={css.tabs} role="tablist">
      {(['rules', 'skills', 'prompt', 'retry'] as const).map(item => <button
        key={item}
        type="button"
        role="tab"
        aria-selected={tab === item}
        data-active={tab === item}
        onClick={() => selectTab(item)}
      >{t(item === 'rules' ? 'tab.rules' : item === 'skills' ? 'tab.skills' : item === 'prompt' ? 'tab.prompt' : 'tab.retry')}</button>)}
    </div>
    {error && <div className={css.error} role="alert">{error}</div>}
    {notice && <div className={css.hint} role="status">{notice}</div>}
    {tab === 'rules' && <div className={css.card}>
      <div className={css.hint}>{t('rule.paths', {
        cwd: rulesData?.cwd || t('rule.unset'),
        active: rulesData?.active || t('rule.none'),
      })}</div>
      <div className={css.list}>
        {rulesData?.rules.map(rule => <div className={css.item} key={rule.id}>
          <span className={css.grow}>{rule.name || rule.id} · {rule.target} · {rule.size} B</span>
          <button type="button" className={css.button} onClick={() => void openRule(rule.id)}>{t('action.edit')}</button>
          <button type="button" className={css.button} disabled={busy} onClick={() => ruleAction('activate', rule.id)}>
            {t('action.activate')}
          </button>
          <button type="button" className={css.button} disabled={busy} onClick={() => ruleAction('delete', rule.id)}>
            {t('action.delete')}
          </button>
        </div>)}
        {rulesData?.rules.length === 0 && <div className={css.hint}>{t('rule.empty')}</div>}
      </div>
      <div className={css.row}>
        <button type="button" className={css.button} onClick={newRule}>{t('action.newRule')}</button>
        <button type="button" className={css.button} disabled={busy} onClick={resetRules}>{t('action.resetFactory')}</button>
      </div>
      <div className={css.row}>
        <input
          className={css.input}
          aria-label={t('rule.id')}
          placeholder={t('rule.idPlaceholder')}
          value={ruleId}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setRuleId(event.target.value)}
        />
        <input
          className={css.input}
          aria-label={t('rule.name')}
          placeholder={t('rule.namePlaceholder')}
          value={ruleName}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setRuleName(event.target.value)}
        />
        <select
          className={css.input}
          aria-label={t('rule.target')}
          value={ruleTarget}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => setRuleTarget(event.target.value)}
        >{AGENT_FILES.map(name => <option key={name} value={name}>{name}</option>)}</select>
      </div>
      <textarea
        className={css.area}
        aria-label={t('rule.content')}
        placeholder={t('rule.contentPlaceholder')}
        value={ruleContent}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setRuleContent(event.target.value)}
      />
      <div className={css.row}>
        <button type="button" className={css.button} disabled={busy || !ruleId.trim()} onClick={saveRule}>
          {t('action.saveRule')}
        </button>
      </div>
      <div className={css.row}>
        <span>{t('rule.policy')}</span>
        <select
          className={css.input}
          aria-label={t('rule.policy')}
          value={rulesData?.workspace_policy ?? 'fallback'}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => setPolicy(event.target.value)}
        >{(rulesData?.workspace_policies ?? ['fallback', 'strict', 'always']).map(policy => (
            <option key={policy} value={policy}>{policy}</option>
          ))}</select>
      </div>
      <div className={css.list}>
        {rulesData?.cwd_candidates.map(item => <label className={css.check} key={item.path}>
          <input type="checkbox" checked={item.selected} disabled={busy} onChange={() => toggleCandidate(item)} />
          <span className={css.grow}>{item.path}</span>
        </label>)}
        {rulesData?.cwd_candidates.length === 0 && <div className={css.hint}>{t('rule.candidatesEmpty')}</div>}
      </div>
    </div>}
    {tab === 'skills' && <div className={css.card}>
      <div className={css.hint}>{t('skill.hint')}</div>
      <div className={css.list}>
        {skillData.map(skill => <div className={css.item} key={skill.id}>
          <span className={css.grow}>
            {skill.id} · {skill.valid ? t('skill.valid') : skill.error || t('skill.invalid')} · {skill.description}
          </span>
          <button type="button" className={css.button} onClick={() => void openSkill(skill.id)}>{t('action.edit')}</button>
          <button type="button" className={css.button} disabled={busy} onClick={() => deleteSkill(skill.id)}>
            {t('action.delete')}
          </button>
        </div>)}
        {skillData.length === 0 && <div className={css.hint}>{t('skill.empty')}</div>}
      </div>
      <div className={css.row}>
        <button type="button" className={css.button} onClick={newSkill}>{t('action.newSkill')}</button>
        <label className={css.button}>{t('action.importArchive')}
          <input
            hidden
            type="file"
            accept=".zip,.tgz,.tar.gz,.tar,.skill"
            disabled={busy}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              void importFiles(Array.from(event.target.files ?? []))
              event.target.value = ''
            }}
          />
        </label>
        <button type="button" className={css.button} disabled={busy} onClick={pickFolder}>{t('action.importFolder')}</button>
      </div>
      <input
        className={css.input}
        aria-label={t('skill.id')}
        placeholder={t('skill.idPlaceholder')}
        value={skillId}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setSkillId(event.target.value)}
      />
      <input
        className={css.input}
        aria-label={t('skill.desc')}
        placeholder={t('skill.descPlaceholder')}
        value={skillDesc}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setSkillDesc(event.target.value)}
      />
      <textarea
        className={css.area}
        aria-label={t('skill.content')}
        placeholder={t('skill.contentPlaceholder')}
        value={skillContent}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setSkillContent(event.target.value)}
      />
      <div className={css.row}>
        <button type="button" className={css.button} disabled={busy || !skillId.trim()} onClick={saveSkill}>
          {t('action.saveSkill')}
        </button>
      </div>
    </div>}
    {tab === 'prompt' && <div className={css.card}>
      <div className={css.hint}>{t(promptCustom ? 'prompt.customHint' : 'prompt.builtinHint')}</div>
      <textarea
        className={css.area}
        aria-label={t('tab.prompt')}
        value={promptText}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setPromptText(event.target.value)}
      />
      <div className={css.row}>
        <button type="button" className={css.button} disabled={busy || !promptText.trim()} onClick={savePrompt}>
          {t('action.savePrompt')}
        </button>
        <button type="button" className={css.button} disabled={busy} onClick={resetPrompt}>
          {t('action.resetPrompt')}
        </button>
      </div>
    </div>}
    {tab === 'retry' && <div className={css.card}>
      <label className={css.check}>
        <input type="checkbox" checked={retry.autoRetry}
          onChange={event => setRetry({ ...retry, autoRetry: event.target.checked })} />
        {t('retry.autoRetry')}
      </label>
      <label className={css.check}>{t('retry.retryMax')}
        <input className={css.input} type="number" min="0" max="20" value={retry.retryMax}
          onChange={event => setRetry({ ...retry, retryMax: Number(event.target.value) })} />
      </label>
      <label className={css.check}>
        <input type="checkbox" checked={retry.autoContinue}
          onChange={event => setRetry({ ...retry, autoContinue: event.target.checked })} />
        {t('retry.autoContinue')}
      </label>
      <label className={css.check}>{t('retry.continueMax')}
        <input className={css.input} type="number" min="0" max="20" value={retry.continueMax}
          onChange={event => setRetry({ ...retry, continueMax: Number(event.target.value) })} />
      </label>
      <input
        className={css.input}
        aria-label={t('retry.continueText')}
        value={retry.continueText}
        onChange={event => setRetry({ ...retry, continueText: event.target.value })}
      />
      <div className={css.row}>
        <button type="button" className={css.button} disabled={busy} onClick={saveRetry}>
          {t('action.saveRetry')}
        </button>
      </div>
    </div>}
  </div>
}
