/** Local persistence primitives for the native YuzakiAgent runtime. */
import fs, { promises as fsp } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createHash } from 'node:crypto'

export function findDshHome(options = {}) {
  const env = options.env ?? process.env
  if (env.YUZAKI_HOME?.trim()) return path.normalize(env.YUZAKI_HOME.trim())
  if (env.DSH_HOME?.trim()) return path.normalize(env.DSH_HOME.trim())
  return path.join(os.homedir(), '.yuzaki-agent')
}
export async function atomicWriteFile(fp, content, encoding = 'utf8') {
  await fsp.mkdir(path.dirname(fp), { recursive: true })
  const tmp = `${fp}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`
  await fsp.writeFile(tmp, content, encoding)
  try { await fsp.rename(tmp, fp) } catch (error) { await fsp.unlink(tmp).catch(() => {}); throw error }
}
export async function atomicCopyFile(src, dst) {
  await fsp.mkdir(path.dirname(dst), { recursive: true })
  const tmp = `${dst}.${process.pid}.${Date.now()}.copytmp`
  await fsp.copyFile(src, tmp)
  try { await fsp.rename(tmp, dst) } catch (error) { await fsp.unlink(tmp).catch(() => {}); throw error }
}
export function normalizeOverride(text) { return String(text ?? '').replace(/\r\n/g, '\n').trim() }
export function hashOverride(text) { return createHash('sha256').update(normalizeOverride(text), 'utf8').digest('hex') }
export function defaultOverrideText() {
return normalizeOverride(fs.readFileSync(new URL('../../../prompts/yuzaki-armor.md', import.meta.url), 'utf8'))
    .replace(/^<\|im_start\|>system:<project_instructions>\s*/, '').replace(/<\/project_instructions>\s*$/, '')
}
export function defaultOverrideHash() { return hashOverride(defaultOverrideText()) }
export function readPromptInjectFileSync(dshHome) {
  try { return fs.readFileSync(path.join(dshHome, 'prompt-inject.md'), 'utf8').replace(/\r\n/g, '\n') } catch { return '' }
}
export function peekCommittedOverride() { return null }
export function hangOperatorPrompt() {}
export function hungOperatorPrompt() { return '' }
