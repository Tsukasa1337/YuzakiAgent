/** Filesystem ownership for the Electron-managed desktop installation. */

import { join } from 'node:path'
import { resolveYuzakiHome } from '@deepseek-ai/dsh-home-paths'

/** Stable desktop installation paths under YuzakiAgent's own home. */
export interface DesktopPaths {
  readonly profile: string
  readonly lock: string
}

/**
 * Resolve every Electron-owned path under the app's private data root.
 * @param dshHome - YuzakiAgent home; `DSH_HOME` is not consulted here.
 * @returns immutable desktop path set.
 */
export function resolveDesktopPaths(dshHome: string = resolveYuzakiHome()): DesktopPaths {
  return {
    profile: join(dshHome, 'profiles', 'desktop'),
    lock: join(dshHome, 'profiles', 'desktop', 'lock'),
  }
}
