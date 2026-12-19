vi.mock('../src/web-document.ts', () => ({
  serveWebDocument: vi.fn(), forwardWebRequest: vi.fn(), removeLegacyHostCookies: async () => {},
}))
/** Desktop opens the workspace directly without the native welcome window. */

import { afterEach, expect, it, vi } from 'vitest'
import type { BrowserWindowConstructorOptions } from 'electron'
import { DESKTOP_IPC } from '../src/ipc.ts'

const state = vi.hoisted(() => ({
  appListeners: new Map<string, (...args: unknown[]) => void>(),
  preference: 'zh',
  themePreference: 'dark',
  hasApiKey: false,
  loggedIn: false,
  openWelcome: vi.fn(),
  startHost: vi.fn().mockResolvedValue({ url: 'http://127.0.0.1:3080/', injections: [], authenticationCookie: 'dsh-desktop-session=fixture' }),
  stopHost: vi.fn<() => Promise<void>>().mockResolvedValue(undefined),
  loadWorkspace: vi.fn<(url: string) => Promise<void>>().mockResolvedValue(undefined),
  showWorkspace: vi.fn(),
  focusWorkspace: vi.fn(),
  handlers: new Map<string, (...args: unknown[]) => unknown>(),
  listeners: new Map<string, (...args: unknown[]) => void>(),
  contents: undefined as { mainFrame: { url: string }; send: ReturnType<typeof vi.fn> } | undefined,
  windowOptions: undefined as BrowserWindowConstructorOptions | undefined,
  nativeTheme: { themeSource: 'system', shouldUseDarkColors: false, on: vi.fn(), removeListener: vi.fn() },
}))
const workspaceContents = () => state.contents

vi.mock('../src/crash-report.ts', async importOriginal => ({
  ...await importOriginal<typeof import('../src/crash-report.ts')>(),
  writeCrashReport: vi.fn(async () => undefined),
  pruneCrashReports: vi.fn(async () => {}),
}))
vi.mock('electron', () => ({
  clipboard: { writeText: vi.fn() },
  app: {
    isPackaged: false, name: 'Harness', requestSingleInstanceLock: () => true,
    setAsDefaultProtocolClient: vi.fn(), commandLine: { getSwitchValue: () => '' },
    whenReady: () => Promise.resolve(), getLocale: () => 'en', getVersion: () => '1.0.0',
    setAboutPanelOptions: vi.fn(), getAppPath: () => '/development-app',
    getPath: (name: string) => name === 'userData' ? '/desktop-user-data' : `/development-${name}`,
    setAppLogsPath: vi.fn(), getPreferredSystemLanguages: () => ['en-US'],
    on: (name: string, callback: (...args: unknown[]) => void) => { state.appListeners.set(name, callback) },
    quit: vi.fn(), exit: vi.fn(),
  },
  powerMonitor: { on: vi.fn(), off: vi.fn() },
  BrowserWindow: class {
    constructor(options: BrowserWindowConstructorOptions) { state.windowOptions = options }
    private ready: (() => void) | undefined
    webContents = { mainFrame: { url: 'dsh-app://app/' }, setWindowOpenHandler: vi.fn(), on: vi.fn(), once: vi.fn(), send: vi.fn() }
    static getAllWindows() { return [] }
    once(name: string, callback: () => void) { if (name === 'ready-to-show') this.ready = callback; return this }
    on() { return this }
    isDestroyed() { return false }
    isMinimized() { return false }
    restore = vi.fn()
    focus = state.focusWorkspace
    moveTop = vi.fn()
    hide = vi.fn()
    setBackgroundColor = vi.fn()
    show = state.showWorkspace
    showInactive = vi.fn()
    async loadURL(url: string) { state.contents = this.webContents; await state.loadWorkspace(url); this.ready?.() }
  },
  nativeTheme: state.nativeTheme,
  session: { defaultSession: {
    on: vi.fn(), cookies: {},
    setPermissionCheckHandler: vi.fn(), setPermissionRequestHandler: vi.fn(), webRequest: { onBeforeSendHeaders: vi.fn() },
  } },
  protocol: { registerSchemesAsPrivileged: vi.fn(), handle: vi.fn() },
  ipcMain: {
    handle: (name: string, callback: (...args: unknown[]) => unknown) => { state.handlers.set(name, callback) },
    on: (name: string, callback: (...args: unknown[]) => void) => { state.listeners.set(name, callback) },
  },
  dialog: { showErrorBox: vi.fn(), showMessageBox: vi.fn() },
  Menu: { buildFromTemplate: vi.fn(() => []), setApplicationMenu: vi.fn() },
  nativeImage: { createFromPath: (path: string) => ({ path, resize: (size: Electron.Size) => ({ path, ...size }) }) },
}))
vi.mock('../src/tray.ts', () => ({ DesktopTray: class { relabel() {} dispose() {} } }))
vi.mock('../src/paths.ts', () => ({ resolveDesktopPaths: () => ({ profile: '/profile' }) }))
vi.mock('../src/settings.ts', () => ({ readDesktopSettings: () => ({ linuxTrayEnabled: false, updates: { allowTestAuthPopupWindow: false } }) }))
vi.mock('../src/login-shell-environment.ts', async importOriginal => ({
  ...await importOriginal<typeof import('../src/login-shell-environment.ts')>(),
  readDesktopLoginShellEnvironment: async (base: NodeJS.ProcessEnv) => ({ environment: base, failures: [] }),
}))
vi.mock('../src/project-manager.ts', () => ({ DesktopProjectManager: class {
  applyRelease = vi.fn(async () => {})
  canRecoverProfile = vi.fn(() => true)
} }))
vi.mock('../src/host-process.ts', () => ({
  DesktopHostProcess: class {
    start = state.startHost
    stop = state.stopHost
    fetch() { return Promise.resolve(Response.json({ hasApiKey: true, writable: true, localePreference: null, themePreference: 'system' })) }
  },
}))
vi.mock('../src/welcome-backend.ts', () => ({
  connectDesktopWelcome: () => ({
    analyticsEnabled: async () => false,
    readLocalePreference: async () => state.preference,
    read: async () => ({ loggedIn: state.loggedIn, hasApiKey: state.hasApiKey, writable: true,
      localePreference: state.preference, themePreference: state.themePreference }),
    account: { watch: () => () => {}, state: async () => ({ status: 'signed-out', attempt: null }) },
  }),
}))
vi.mock('node:fs/promises', async importOriginal => ({
  ...await importOriginal<typeof import('node:fs/promises')>(), readFile: vi.fn(async () => '{}'),
}))
vi.mock('../src/update-dialog.ts', () => ({ DesktopUpdateDialog: class { dispose() {} } }))
vi.mock('../src/update-coordinator.ts', () => ({ DesktopUpdateCoordinator: class {
  state = { phase: 'idle' }
  check = vi.fn(async () => this.state)
  dispose = vi.fn()
} }))
vi.mock('../src/welcome-window.ts', () => ({ openWelcomeWindow: state.openWelcome }))

afterEach(() => {
  vi.clearAllMocks()
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it.each([
  ['darwin', false, false, false],
  ['linux', false, true, false],
  ['win32', true, false, false],
  ['win32', false, false, true],
] as const)('opens the workspace directly without onboarding or sign-in (%s, updated=%s, apiKey=%s, signedIn=%s)', async (platform, updated, hasApiKey, loggedIn) => {
  vi.resetModules()
  state.preference = 'zh'
  state.themePreference = updated ? 'dark' : 'light'
  state.hasApiKey = hasApiKey
  state.loggedIn = loggedIn
  state.contents = undefined
  state.windowOptions = undefined
  vi.stubGlobal('process', { ...process, platform, argv: updated ? ['desktop', '--updated'] : ['desktop'] })
  vi.stubEnv('DSH_CLIENT_VERSION', '1.2.3')
  vi.stubEnv('DSH_DESKTOP_DEV_PROJECT_DIR', '/development-profile')
  vi.stubEnv('DSH_DESKTOP_NODE_BINARY', '/runtime/node')
  vi.stubEnv('DSH_DESKTOP_PNPM_ENTRY', '/runtime/pnpm')
  vi.stubEnv('DSH_DESKTOP_DSH_DIR', '/runtime/dsh')
  vi.stubEnv('DSH_DESKTOP_PRIMARY_RUNTIME_DIR', '/runtime/primary-runtime')
  vi.stubEnv('DSH_DESKTOP_HOST_INSPECT_PORT', undefined)
  vi.stubEnv('DSH_DESKTOP_OPEN_DEVTOOLS', '0')
  vi.stubEnv('DSH_DESKTOP_MANDATORY_UPDATE_CONFIG', undefined)
  vi.stubEnv('DSH_DESKTOP_UPDATE_JOURNAL_DIR', undefined)
  await import('../src/main.ts')
  await vi.waitFor(() => { expect(state.showWorkspace).toHaveBeenCalledOnce() })
  expect(state.openWelcome).not.toHaveBeenCalled()
  expect(state.startHost).toHaveBeenCalledOnce()
  expect(state.loadWorkspace).toHaveBeenCalledExactlyOnceWith('dsh-app://app/')
  expect(state.nativeTheme.themeSource).toBe(state.themePreference)
  expect(state.windowOptions).toMatchObject({ webPreferences: { contextIsolation: true, sandbox: true } })
  const contents = workspaceContents()
  if (contents === undefined) throw new Error('workspace renderer was not loaded')
  expect(contents.send).not.toHaveBeenCalled()
  const event = { sender: contents, senderFrame: contents.mainFrame }
  expect(await state.handlers.get(DESKTOP_IPC.localeBootstrap)!(event)).toEqual({ languages: ['en-US'], preference: 'zh' })
  state.showWorkspace.mockClear()
  state.focusWorkspace.mockClear()
  state.appListeners.get('second-instance')!()
  expect(state.showWorkspace).toHaveBeenCalledOnce()
  expect(state.focusWorkspace).toHaveBeenCalledOnce()
})
