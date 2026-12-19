import { join } from 'node:path'
import { expect, it } from 'vitest'
import { desktopHostEnvironment } from '../src/app-home.ts'

it('gives the Host a private configuration and replaces inherited DSH and XDG locations', () => {
  const home = join('C:/Users', 'example', '.yuzaki-agent')
  const inherited = {
    DSH_HOME: 'C:/Users/example/.dsh', DSH_AGENTS_HOME: 'C:/Users/example/.agents',
    XDG_CONFIG_HOME: 'C:/Users/example/.config', XDG_DATA_HOME: 'C:/Users/example/.local/share',
    XDG_CACHE_HOME: 'C:/Users/example/.cache', XDG_STATE_HOME: 'C:/Users/example/.local/state',
    BILI_CONFIG_FILE: 'C:/Users/example/.config/billion-context.json', API_TOKEN: 'kept',
  }
  const result = desktopHostEnvironment(home, inherited)
  expect(result).toEqual({
    API_TOKEN: 'kept', DSH_HOME: home, DSH_AGENTS_HOME: join(home, 'agents'),
    XDG_CONFIG_HOME: join(home, 'config'), XDG_DATA_HOME: join(home, 'data'),
    XDG_CACHE_HOME: join(home, 'cache'), XDG_STATE_HOME: join(home, 'state'),
    BILI_CONFIG_FILE: join(home, 'config', 'billion-context.json'),
  })
  expect(inherited.DSH_HOME).toBe('C:/Users/example/.dsh')
})
