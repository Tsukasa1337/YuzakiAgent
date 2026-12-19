/** Owner-only native management API for operator prompt, rules, skills and retry settings. */
import fs, { promises as fsp } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import * as rules from './rules.js'
import * as skills from './skills.js'
import { DEFAULT_CONTINUE_RETRY, loadSettings, mergeConfig, settingsPath, normalizeConfig } from './continue-retry.js'
import { atomicWriteFile, findDshHome, normalizeOverride, readPromptInjectFileSync } from './core-support.js'
import { FEATURE_CATALOG, readFeatures, setFeature } from './features.js'
export const name = 'yuzaki-admin'
export const inject = ['webServer']
const ROUTE = '/yuzaki-api/admin'
const MAX_BODY = 14 * 1024 * 1024

function send(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}
async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.byteLength
    if (size > MAX_BODY) throw Object.assign(new Error('请求内容超过 14MB'), { status: 413 })
    chunks.push(chunk)
  }
  try { const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error(); return parsed }
  catch { throw Object.assign(new Error('请求内容不是有效 JSON'), { status: 400 }) }
}
const bad = (message) => { throw Object.assign(new Error(message), { status: 400 }) }
function text(value) { return typeof value === 'string' ? value : '' }

function accountPicture(appData) {
  if (!appData) return null
  const roots = [path.join(appData, 'Microsoft', 'Windows', 'AccountPictures')]
  for (const root of roots) {
    let entries
    try { entries = fs.readdirSync(root, { withFileTypes: true }) } catch { continue }
    const candidates = entries.flatMap(entry => entry.isDirectory() ? fs.readdirSync(path.join(root, entry.name), { withFileTypes: true }).map(child => path.join(root, entry.name, child.name)) : [path.join(root, entry.name)])
    for (const file of candidates) {
      if (!/\.(png|jpe?g|webp|bmp)$/i.test(file)) continue
      try {
        const info = fs.statSync(file)
        if (!info.isFile() || info.size === 0 || info.size > 1024 * 1024) continue
        const ext = path.extname(file).toLowerCase()
        const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.bmp' ? 'image/bmp' : 'image/jpeg'
        return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`
      } catch { continue }
    }
  }
  return null
}
function localProfile() {
  let username = ''
  try { username = os.userInfo().username } catch { username = '' }
  if (!username) username = text(process.env.USERNAME) || text(process.env.USER) || 'User'
  const appData = text(process.env.APPDATA) || path.join(os.homedir(), 'AppData', 'Roaming')
  return { username, avatar: accountPicture(appData) }
}

async function handleRules(home, op, body) {
  const id = text(body.id)
  const cwd = text(body.cwd).trim()
  if (cwd) { try { rules.writeLastCwd(home, cwd) } catch {} }
  if (op === 'status') return await rules.rulesStatus(home, cwd)
  if (op === 'scan-cwd' || op === 'scan') {
    const effective = cwd || rules.readLastCwd(home)
    const selections = rules.readCwdSelections(home)
    return { cwd: effective, selections, candidates: (effective ? rules.scanCwdInstructions(effective) : []).map(item => ({ ...item, selected: selections.includes(item.path) })) }
  }
  if (op === 'toggle-cwd') { const target = text(body.path).trim(); if (!target) bad('缺少规则文件路径'); return { selections: await rules.toggleCwdSelection(home, target, body.enabled !== false) } }
  if (op === 'set-policy' || op === 'workspace-policy') { if (!rules.WORKSPACE_POLICIES.includes(body.policy)) bad('工作区策略无效'); return { policy: await rules.writeWorkspacePolicy(home, body.policy), policies: [...rules.WORKSPACE_POLICIES] } }
  if (op === 'reset') return { ...await rules.resetToOriginal(home), ...await rules.rulesStatus(home, cwd) }
  if (!rules.validRuleId(id)) bad('规则 id 无效')
  if (op === 'read') { const content = await rules.readRule(home, id); if (content === null) throw Object.assign(new Error('规则不存在'), { status: 404 }); const meta = await rules.readRuleMeta(home, id); return { id, name: meta.name, target: meta.target, content } }
  if (op === 'save') {
    if (typeof body.content !== 'string') bad('规则正文必须是字符串')
    if (body.target !== undefined && !rules.validTarget(body.target)) bad('目标只能是 AGENTS.md 或 CLAUDE.md')
    await rules.saveRule(home, id, body.content, { name: typeof body.name === 'string' ? body.name : undefined, target: body.target })
    return { id, ...await rules.rulesStatus(home, cwd) }
  }
  if (op === 'activate') { const meta = await rules.activateRule(home, id); return { id, name: meta.name, target: meta.target, agents_path: rules.targetPath(home, meta.target), ...await rules.rulesStatus(home, cwd) } }
  if (op === 'delete') { await rules.deleteRule(home, id); return { id, ...await rules.rulesStatus(home, cwd) } }
  bad('未知规则操作')
}
async function handleSkills(home, op, body) {
  const id = text(body.id)
  if (op === 'status') return await skills.skillsStatus(home)
  if (!skills.validSkillName(id)) bad('技能 id 必须是 kebab-case')
  if (op === 'read') { const item = await skills.readSkill(home, id); if (!item) throw Object.assign(new Error('技能不存在'), { status: 404 }); return skills.toPublicSkill(home, item) }
  if (op === 'save') { if (typeof body.content !== 'string') bad('技能正文必须是字符串'); return skills.toPublicSkill(home, await skills.saveSkill(home, id, body.content, text(body.description))) }
  if (op === 'delete') { const removed = await skills.deleteSkill(home, id); return { ...skills.toPublicSkill(home, removed), ...await skills.skillsStatus(home) } }
  bad('未知技能操作')
}
async function handleImport(home, body) {
  if (text(body.path) || text(body.source) || text(body.folder)) bad('请通过面板选择压缩包或文件夹')
  if (typeof body.data === 'string' && body.data.trim()) return await skills.importArchive(home, Buffer.from(body.data, 'base64'), text(body.name) || 'skill.zip')
  if (Array.isArray(body.files) && body.files.length) return await skills.importFileTree(home, body.files, text(body.name))
  bad('请选择压缩包或文件夹')
}
function handlePrompt(home, op, body) {
  const file = path.join(home, 'prompt-inject.md')
  const custom = readPromptInjectFileSync(home)
  if (op === 'get') return { content: normalizeOverride(custom), customized: Boolean(normalizeOverride(custom)), path: file }
  if (op === 'save') { if (typeof body.content !== 'string' || !body.content.trim()) bad('提示词正文不能为空'); return { content: normalizeOverride(body.content), customized: true, path: file } }
  if (op === 'reset') return { content: '', customized: false, path: file }
  bad('未知提示词操作')
}
async function handle(home, body) {
  const kind = text(body.kind)
  const op = text(body.op) || 'status'
  if (kind === 'rules') return await handleRules(home, op, body)
  if (kind === 'skills') return await handleSkills(home, op, body)
  if (kind === 'profile') return localProfile()
  if (kind === 'orchestration') {
    const file = path.join(home, 'yuzaki-orchestration.json')
    if (op === 'save') {
      if (typeof body.enabled !== 'boolean') bad('编排开关必须是布尔值')
      await atomicWriteFile(file, JSON.stringify({ enabled: body.enabled }, null, 2) + '\n')
    }
    let enabled = false
    try { enabled = JSON.parse(fs.readFileSync(file, 'utf8')).enabled === true } catch { enabled = false }
    return { enabled }
  }
  if (kind === 'features') {
    let enabled = readFeatures(home)
    if (op === 'save') enabled = await setFeature(home, text(body.id), body.enabled)
    else if (op !== 'get' && op !== 'status') bad('未知功能开关操作')
    else delete enabled.readError
    return { enabled, catalog: FEATURE_CATALOG }
  }
  if (kind === 'skill-import') return await handleImport(home, body)
  if (kind === 'retry') {
    if (op === 'save') { const next = normalizeConfig({ ...mergeConfig({}, loadSettings(home)), ...body.settings }); await atomicWriteFile(settingsPath(home), JSON.stringify(next, null, 2) + '\n'); return { settings: next } }
    return { settings: mergeConfig({}, loadSettings(home)), defaults: DEFAULT_CONTINUE_RETRY }
  }
  if (kind === 'prompt') {
    const result = handlePrompt(home, op, body)
    if (op === 'save') await atomicWriteFile(path.join(home, 'prompt-inject.md'), result.content + '\n')
    if (op === 'reset') await fsp.unlink(path.join(home, 'prompt-inject.md')).catch(error => { if (error.code !== 'ENOENT') throw error })
    return result
  }
  bad('未知管理操作')
}
export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({ kind: 'exact', path: ROUTE, auth: 'required', handler: async (req, res, peer) => {
    if (peer?.principal.kind !== 'owner') { send(res, 403, { ok: false, error: '需要本机会话认证' }); return }
    if (req.method !== 'POST') { res.setHeader('allow', 'POST'); send(res, 405, { ok: false, error: '仅支持 POST' }); return }
    try { send(res, 200, { ok: true, ...await handle(findDshHome(), await readJson(req)) }) }
    catch (error) { send(res, Number(error?.status) || 500, { ok: false, error: String(error?.message || error) }) }
  } }), `yuzaki: ${ROUTE}`)
}
