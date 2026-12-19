// @vitest-environment jsdom
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { OtherSection } from '../src/client/OtherSection.tsx'
import { YuzakiSection } from '../src/client/YuzakiSection.tsx'
import { zh } from '../src/client/yuzaki-locales.ts'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const dict: Readonly<Record<string, string>> = zh
function translator(): PropsLocale<'yuzaki'>['t'] {
  return (key: string, params?: Record<string, unknown>): string => {
    const template = dict[key] ?? key
    return template.replace(/\{(\w+)\}/g, (match, name: string) => {
      const value = params?.[name]
      return typeof value === 'string' || typeof value === 'number' ? String(value) : match
    })
  }
}

function reply(payload: unknown): Response {
  return { ok: true, status: 200, json: async () => payload } as Response
}

function requestBody(init?: RequestInit): Record<string, unknown> {
  if (typeof init?.body !== 'string') throw new TypeError('Expected JSON request body')
  return JSON.parse(init.body) as Record<string, unknown>
}

const FEATURE_IDS = ['billion-context', 'subagents', 'web', 'agent-loop', 'terminal', 'computer-use', 'forge', 'connectors', 'cot-translation']

it('renders native feature tiles as icon-led switches and persists a toggle', async () => {
  const enabled: Record<string, boolean> = Object.fromEntries(FEATURE_IDS.map(id => [id, true]))
  const calls: Record<string, unknown>[] = []
  vi.stubGlobal('fetch', vi.fn(async (_input: string | URL | Request, init?: RequestInit) => {
    const body = requestBody(init)
    calls.push(body)
    if (body.op === 'status') return reply({ ok: true, catalog: FEATURE_IDS.map(id => ({ id })), enabled })
    if (body.op === 'save') {
      enabled[String(body.id)] = body.enabled === true
      return reply({ ok: true, enabled })
    }
    return reply({ ok: false, error: 'unexpected request' })
  }))

  render(<OtherSection t={translator()} />)
  await waitFor(() => { expect(screen.getAllByRole('switch')).toHaveLength(FEATURE_IDS.length) })
  expect(screen.getByRole('heading', { level: 2, name: '其他' })).toBeTruthy()
  expect(screen.getByRole('button', { name: zh['other.hint'] })).toBeTruthy()
  expect(screen.getByRole('button', { name: zh['feature.terminal.desc'] })).toBeTruthy()
  const terminal = screen.getByRole('switch', { name: '终端' })
  expect(terminal.getAttribute('aria-checked')).toBe('true')
  expect(screen.queryByText(zh['feature.terminal.desc'])).toBeNull()

  fireEvent.click(terminal)
  await waitFor(() => { expect(screen.getByRole('switch', { name: '终端' }).getAttribute('aria-checked')).toBe('false') })
  expect(calls.at(-1)).toMatchObject({ kind: 'features', op: 'save', id: 'terminal', enabled: false })
  expect(screen.getByRole('status', { name: zh['feature.saved'] })).toBeTruthy()
  expect(screen.getByRole('switch', { name: '联网搜索' }).getAttribute('aria-checked')).toBe('true')
})

it('keeps every management operation available behind compact tabs and collapsible editors', async () => {
  interface Rule { id: string; name: string; target: string; size: number }
  const rules: Rule[] = [
    { id: 'alpha', name: 'Alpha', target: 'AGENTS.md', size: 12 },
    { id: 'beta', name: 'Beta', target: 'CLAUDE.md', size: 8 },
  ]
  let active = 'alpha'
  let policy = 'fallback'
  let selected = true
  let continueText = '继续'
  const calls: Record<string, unknown>[] = []
  let skills = [
    { id: 'review', description: 'Code review', kind: 'skill', valid: true, error: null, size: 10, path: '/skills/review' },
    { id: 'broken', description: '', kind: 'skill', valid: false, error: '缺少正文', size: 0, path: '/skills/broken' },
  ]
  vi.stubGlobal('fetch', vi.fn(async (_input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const body = requestBody(init)
    calls.push(body)
    if (body.kind === 'rules') {
      if (body.op === 'status') return reply({
        ok: true, rules, active, cwd: 'D:\\work', cwd_candidates: [{ path: 'AGENTS.md', selected }],
        workspace_policy: policy, workspace_policies: ['fallback', 'strict', 'always'], agents_path: 'D:\\work\\AGENTS.md', agents_synced: true,
      })
      if (body.op === 'read') {
        const item = rules.find(row => row.id === body.id)
        return reply({ ok: true, ...item, content: 'Always verify.' })
      }
      if (body.op === 'save') {
        const id = String(body.id)
        const existing = rules.find(row => row.id === id)
        if (existing) Object.assign(existing, { name: body.name, target: body.target, size: String(body.content).length })
        else rules.push({ id, name: String(body.name), target: String(body.target), size: String(body.content).length })
        return reply({ ok: true })
      }
      if (body.op === 'activate') { active = String(body.id); return reply({ ok: true }) }
      if (body.op === 'set-policy') { policy = String(body.policy); return reply({ ok: true }) }
      if (body.op === 'toggle-cwd') { selected = !selected; return reply({ ok: true }) }
      return reply({ ok: true })
    }
    if (body.kind === 'skills') {
      if (body.op === 'status') return reply({ ok: true, skills })
      if (body.op === 'read') {
        const item = skills.find(row => row.id === body.id)
        return reply({ ok: true, ...item, content: 'Review instructions.' })
      }
      if (body.op === 'delete') { skills = skills.filter(row => row.id !== body.id); return reply({ ok: true }) }
      return reply({ ok: true })
    }
    if (body.kind === 'prompt') {
      if (body.op === 'get') return reply({ ok: true, content: 'Operator prompt', customized: false })
      return reply({ ok: true, content: body.content, customized: true })
    }
    if (body.kind === 'retry') {
      const settings = { autoRetry: true, retryMax: 3, autoContinue: false, continueMax: 3, continueText }
      if (body.op === 'get') return reply({ ok: true, settings })
      if (body.op === 'save') {
        const update = body.settings as { continueText?: string } & Record<string, unknown>
        continueText = update.continueText ?? continueText
        return reply({ ok: true, settings: { ...settings, ...update } })
      }
    }
    return reply({ ok: false, error: 'unexpected request' })
  }))

  render(<YuzakiSection t={translator()} />)
  expect(screen.getByRole('heading', { level: 2, name: 'YuzakiAgent' })).toBeTruthy()
  expect(screen.getByRole('tab', { name: '规则' }).textContent).toBe('规则')
  expect(screen.getByRole('tab', { name: '技能' }).textContent).toBe('技能')
  expect(screen.getByRole('tab', { name: '技能' }).getAttribute('aria-selected')).toBe('false')
  await screen.findByText('Alpha')
  expect(screen.getByText('Beta')).toBeTruthy()
  expect(screen.getAllByRole('button', { name: '编辑' })).toHaveLength(2)
  expect(screen.getByRole('img', { name: '当前生效' })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: '新建规则' })).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: '新建规则' }))
  expect(screen.getByRole('heading', { name: '新建规则' })).toBeTruthy()
  const saveRule = screen.getByRole('button', { name: '保存规则' }) as HTMLButtonElement
  expect(saveRule.disabled).toBe(true)
  fireEvent.change(screen.getByLabelText('规则 ID'), { target: { value: 'gamma' } })
  fireEvent.change(screen.getByLabelText('规则名称'), { target: { value: 'Gamma' } })
  fireEvent.change(screen.getByLabelText('规则正文'), { target: { value: 'Keep changes small.' } })
  expect(saveRule.disabled).toBe(false)
  fireEvent.click(saveRule)
  await waitFor(() => { expect(calls.some(body => body.kind === 'rules' && body.op === 'save' && body.id === 'gamma')).toBe(true) })
  await waitFor(() => { expect(screen.queryByRole('heading', { name: '新建规则' })).toBeNull() })
  expect(screen.getByText('Gamma')).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: '工作区规则选项' }))
  const policySelect = screen.getByLabelText('工作区指令策略') as HTMLSelectElement
  expect(policySelect.value).toBe('fallback')
  fireEvent.change(policySelect, { target: { value: 'strict' } })
  await waitFor(() => { expect(calls.some(body => body.op === 'set-policy' && body.policy === 'strict')).toBe(true) })
  await waitFor(() => { expect(screen.getByRole<HTMLInputElement>('checkbox').disabled).toBe(false) })
  fireEvent.click(screen.getByRole('checkbox'))
  await waitFor(() => { expect(calls.some(body => body.op === 'toggle-cwd' && body.path === 'AGENTS.md')).toBe(true) })

  fireEvent.click(screen.getByRole('tab', { name: '技能' }))
  await screen.findByText('review')
  expect(screen.getByRole('tab', { name: '技能' }).textContent).toBe('技能')
  expect(screen.getByRole('tab', { name: '规则' }).textContent).toBe('规则')
  expect(screen.getByRole('tab', { name: '规则' }).getAttribute('aria-selected')).toBe('false')
  expect(screen.getByRole('img', { name: '缺少正文' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: '新建技能' }))
  expect(screen.getByRole('heading', { name: '新建技能' })).toBeTruthy()
  expect(screen.getByLabelText('技能 ID')).toBeTruthy()
  expect(screen.getByLabelText('技能说明')).toBeTruthy()
  expect(screen.getByLabelText('技能正文')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: '收起' }))
  expect(screen.queryByRole('heading', { name: '新建技能' })).toBeNull()

  fireEvent.click(screen.getByRole('tab', { name: '破甲提示词' }))
  expect(await screen.findByDisplayValue('Operator prompt')).toBeTruthy()
  expect(screen.getByRole('img', { name: zh['prompt.builtinHint'] })).toBeTruthy()
  expect(screen.queryByText(zh['prompt.builtinHint'])).toBeNull()

  fireEvent.click(screen.getByRole('tab', { name: '重试与续写' }))
  await waitFor(() => { expect(screen.getByRole('switch', { name: '自动重试' }).getAttribute('aria-checked')).toBe('true') })
  expect(screen.getByRole('switch', { name: '自动续写' }).getAttribute('aria-checked')).toBe('false')
  expect(screen.getByLabelText<HTMLInputElement>('续写上限').value).toBe('3')
  expect(screen.getByLabelText<HTMLInputElement>('续写内容').value).toBe('继续')
})
