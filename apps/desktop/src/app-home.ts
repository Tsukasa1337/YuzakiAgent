/** YuzakiAgent-owned data roots for the Host and the tools it launches. */

import { join } from 'node:path'

/**
 * Point the Host and its child processes at YuzakiAgent's private data tree.
 * Inherited DSH and XDG overrides are replaced so a DeepSeek Harness installation or another
 * desktop application shares no profile, credentials, model cache, or tool settings with this app.
 * @param home - Resolved YuzakiAgent home.
 * @param inherited - Environment read from Electron or the login shell.
 * @returns a new environment for the Host child process.
 */
export function desktopHostEnvironment(home: string, inherited: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  return {
    ...inherited,
    DSH_HOME: home,
    DSH_AGENTS_HOME: join(home, 'agents'),
    XDG_CONFIG_HOME: join(home, 'config'),
    XDG_DATA_HOME: join(home, 'data'),
    XDG_CACHE_HOME: join(home, 'cache'),
    XDG_STATE_HOME: join(home, 'state'),
    BILI_CONFIG_FILE: join(home, 'config', 'billion-context.json'),
  }
}
