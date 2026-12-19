/** Boot the materialized target runtime without access to a user's Harness profile. */

import { mkdtempSync, readFileSync } from 'node:fs'
import { rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DesktopHostProcess } from '../src/host-process.ts'
import { createPluginProfile } from '../src/project-manager.ts'
import type { DesktopRuntimeDescriptor } from '../src/runtime-tree.ts'
import { YUZAKI_DESKTOP_BUNDLES } from '@deepseek-ai/dsh-official-bundles'

const OFFICE_SKILLS = ['office']

/**
 * Require the bundled `office` skill to be listed and loaded with a nonempty body.
 * @param results - Host probe results; `bytes` is the loaded body length, 0 when unlisted or not loaded.
 * @returns Nothing when every required skill is present and nonempty.
 * @throws Error listing every result when a bundled skill is missing or empty.
 */
export function assertOfficeSkillsLoadable(results: ReadonlyArray<{ readonly name: string; readonly bytes: number }>): void {
  if (!OFFICE_SKILLS.every(name => results.some(skill => skill.name === name && skill.bytes > 0))) {
    throw new Error(`desktop runtime: packaged Office skills are not loadable: ${JSON.stringify(results)}`)
  }
}

/**
 * Boot the packaged YuzakiAgent Host in a private home and request its authenticated frontend.
 * Desktop profiles use the fixed built-in bundle set; third-party DSH plugin profiles are a separate product.
 * @param root - Materialized dsh resources.
 * @param node - Prepared target Electron executable.
 * @param _runtime - Verified resource descriptor.
 * @param environment - Credential-scrubbed build environment.
 * @param resourcesRuntime - Bundled interpreters outside the application archive.
 * @returns Resolves after checking the fixed profile, frontend response, and process teardown.
 */
export async function smokeDesktopRuntime(
  root: string, node: string, _runtime: DesktopRuntimeDescriptor, environment: NodeJS.ProcessEnv, resourcesRuntime: string,
): Promise<void> {
  const home = mkdtempSync(join(tmpdir(), 'dsh-desktop-smoke-'))
  const profile = join(home, 'profiles', 'desktop')
  const hostEnvironment = {
    ...environment,
    DSH_HOME: home, YUZAKI_HOME: home,
    HOME: home, USERPROFILE: home,
    XDG_CONFIG_HOME: join(home, 'config'), XDG_CACHE_HOME: join(home, 'cache'), XDG_STATE_HOME: join(home, 'state'), XDG_DATA_HOME: join(home, 'data'),
    BILI_CONFIG_FILE: join(home, 'config', 'billion-context.json'),
    APPDATA: home, LOCALAPPDATA: home,
  }
  const host = new DesktopHostProcess(node, root, profile, {
    environment: hostEnvironment, primaryRuntime: join(resourcesRuntime, 'primary-runtime'),
  })
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    createPluginProfile(profile)
    const manifest = JSON.parse(readFileSync(join(profile, 'package.json'), 'utf8')) as {
      dsh?: { profile?: { bundles?: unknown } }
    }
    if (JSON.stringify(manifest.dsh?.profile?.bundles) !== JSON.stringify(YUZAKI_DESKTOP_BUNDLES)) {
      throw new Error('desktop runtime: generated profile does not use the fixed YuzakiAgent bundles')
    }
    const ready = await Promise.race([host.start(), new Promise<never>((_, reject) => {
      timer = setTimeout(() => { reject(new Error('desktop runtime: Host readiness exceeded 120 seconds')) }, 120_000)
    })])
    clearTimeout(timer)
    const response = await fetch(new URL('/', ready.url), { headers: { cookie: ready.authenticationCookie } })
    const page = await response.text()
    if (response.status !== 200 || !page.includes('<html')) {
      throw new Error(`desktop runtime: packaged frontend smoke failed with HTTP ${response.status}`)
    }
    console.log('desktop runtime: YuzakiAgent frontend served with private authentication')
  } finally {
    clearTimeout(timer)
    try { await host.stop() } finally {
      await rm(home, { recursive: true, force: true, maxRetries: 20, retryDelay: 50 })
    }
  }
}
