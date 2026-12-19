import { createRequire } from 'node:module'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { expect, test } from 'vitest'

interface Denial { reason: string; info: { name: string; code: string } }
interface FeaturesApi {
  DEFAULT_FEATURES: Record<string, boolean>
  FEATURE_CATALOG: readonly unknown[]
  FEATURE_IDS: readonly string[]
  featureDenial: (snapshot: Record<string, unknown>, toolName: string) => Denial | undefined
  featureOwnsTool: (feature: string, name: string) => boolean
  featuresPath: (home: string) => string
  maskedToolNames: (snapshot: Record<string, unknown>, names: readonly string[]) => string[]
  readFeatures: (home: string) => Record<string, unknown>
  setFeature: (home: string, id: unknown, enabled: unknown) => Promise<Record<string, unknown>>
}
const api = createRequire(import.meta.url)('../src/runtime/yuzaki/features.js') as FeaturesApi
const {
  DEFAULT_FEATURES, FEATURE_CATALOG, FEATURE_IDS, featureDenial, featureOwnsTool,
  featuresPath, maskedToolNames, readFeatures, setFeature,
} = api

async function withHome(run: (home: string) => Promise<void>): Promise<void> {
  const home = await mkdtemp(path.join(tmpdir(), 'yuzaki-features-'))
  try { await run(home) } finally { await rm(home, { recursive: true, force: true }) }
}

test('all built-in features default on, including with no settings file', async () => {
  await withHome(async (home) => {
    const snapshot = readFeatures(home)
    expect(snapshot).toEqual(DEFAULT_FEATURES)
    expect(FEATURE_IDS).toEqual(['billion-context', 'subagents', 'web', 'agent-loop', 'terminal', 'computer-use', 'forge', 'connectors', 'cot-translation'])
    expect(FEATURE_CATALOG).toHaveLength(FEATURE_IDS.length)
    expect(JSON.stringify(snapshot).includes('ENOENT')).toBe(false)
  })
})

test('switches update independently and survive a fresh read', async () => {
  await withHome(async (home) => {
    expect((await setFeature(home, 'web', false)).web).toBe(false)
    expect((await setFeature(home, 'cot-translation', false))['cot-translation']).toBe(false)
    expect((await setFeature(home, 'terminal', false)).terminal).toBe(false)
    expect((await setFeature(home, 'terminal', true)).terminal).toBe(true)
    expect(JSON.parse(await readFile(featuresPath(home), 'utf8'))).toEqual({
      version: 1,
      features: { 'billion-context': true, subagents: true, web: false, 'agent-loop': true, terminal: true, 'computer-use': true, forge: true, connectors: true, 'cot-translation': false },
    })
    expect(readFeatures(home).web).toBe(false)
    expect(readFeatures(home).terminal).toBe(true)
  })
})

test('invalid updates and recoverable malformed files leave usable settings', async () => {
  await withHome(async (home) => {
    for (const [id, enabled] of [['unknown', false], ['web', 'false'], ['web', 0], [null, false]] as const) {
      await expect(setFeature(home, id, enabled)).rejects.toMatchObject({ status: 400 })
    }
    await writeFile(featuresPath(home), '{broken')
    expect(readFeatures(home).web).toBe(true)
    await writeFile(featuresPath(home), JSON.stringify({ features: { web: false, terminal: 'off', 'agent-loop': false, rogue: false } }))
    const snapshot = readFeatures(home)
    expect(snapshot.web).toBe(false)
    expect(snapshot.terminal).toBe(true)
    expect(snapshot['agent-loop']).toBe(false)
    expect('rogue' in snapshot).toBe(false)
  })
})

test('tool ownership covers fixed, prefixed, and unrelated tools without overlapping families', () => {
  for (const name of ['subagent', 'subagent_fork', 'subagent_acp', 'subagent_oar', 'list_subagent_models', 'send_message', 'wait_agent', 'list_agents', 'interrupt_agent']) {
    expect(featureOwnsTool('subagents', name), name).toBe(true)
  }
  for (const name of ['pwsh', 'bash', 'terminal_open', 'terminal_send', 'terminal_read', 'terminal_signal', 'terminal_close', 'terminal_list']) {
    expect(featureOwnsTool('terminal', name), name).toBe(true)
  }
  for (const name of ['mcp__docs__search', 'list_mcp_resources', 'read_mcp_resource', 'list_mcp_resource_templates']) {
    expect(featureOwnsTool('connectors', name), name).toBe(true)
  }
  for (const name of ['cua', 'cua_run_code']) expect(featureOwnsTool('computer-use', name), name).toBe(true)
  for (const name of ['web_search', 'web_fetch']) expect(featureOwnsTool('web', name), name).toBe(true)
  expect(featureOwnsTool('web', 'subagent_web')).toBe(false)
  expect(featureOwnsTool('web', 'mcp__web__search')).toBe(false)
  expect(featureOwnsTool('subagents', 'run_code')).toBe(false)
  expect(featureOwnsTool('subagents', 'sendMessage')).toBe(false)
})

test('disabled families leave unrelated tools visible and deny matching execution', () => {
  const snapshot = { ...DEFAULT_FEATURES, subagents: false, terminal: false, connectors: false }
  const names = ['run_code', 'cua', 'cua_run_code', 'web_search', 'web_fetch', 'subagent', 'subagent_acp', 'list_subagent_models', 'list_agents', 'pwsh', 'bash', 'terminal_open', 'terminal_close', 'mcp__docs__search', 'read_mcp_resource', 'forge_review', 'other_tool']
  const denied = ['subagent', 'subagent_acp', 'list_subagent_models', 'list_agents', 'pwsh', 'bash', 'terminal_open', 'terminal_close', 'mcp__docs__search', 'read_mcp_resource']
  expect(maskedToolNames(snapshot, names)).toEqual(denied)
  for (const name of names) expect(featureDenial(snapshot, name) !== undefined, name).toBe(denied.includes(name))
})

test('loop switch withdraws every other tool but retains run_code for the execution guard', () => {
  const snapshot = { ...DEFAULT_FEATURES, 'agent-loop': false }
  const names = ['run_code', 'web_search', 'cua', 'subagent_fork', 'terminal_read', 'mcp__docs__search', 'unknown_tool']
  expect(maskedToolNames(snapshot, names)).toEqual(['web_search', 'cua', 'subagent_fork', 'terminal_read', 'mcp__docs__search', 'unknown_tool'])
  for (const name of names) {
    const denial = featureDenial(snapshot, name)
    expect(denial?.info.code).toBe('YUZAKI_FEATURE_DISABLED')
    expect(denial?.reason).toMatch(/Agent 循环/)
  }
  expect(featureDenial(DEFAULT_FEATURES, 'run_code')).toBeUndefined()
})
