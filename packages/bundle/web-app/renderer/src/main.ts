/** Renderer entry for the Electron application. */
import '@deepseek-ai/dsh-client-ui-theme/brand-font.css'
import { AppWebEntry, applyIndexInjections } from '@deepseek-ai/dsh-client-web'

interface DesktopBootGlobal {
  dshDesktopBoot?: {
    failed(message: string): Promise<void>
    ready(): Promise<{ injections: Parameters<typeof applyIndexInjections>[0]; streamBaseUrl: string }>
  }
}
try {
  const desktop = (globalThis as DesktopBootGlobal).dshDesktopBoot
  if (desktop === undefined) throw new Error('YuzakiAgent renderer: Electron boot bridge is missing')
  const el = document.getElementById('root')
  if (el === null) throw new Error('YuzakiAgent renderer: missing #root')
  const entry = new AppWebEntry(el)
  const reportFailure = (reason: unknown): void => {
    void desktop.failed(reason instanceof Error ? reason.message : String(reason)).catch(console.error)
  }
  const gate = (globalThis as { __DSH_BOOT_READY__?: PromiseWithResolvers<void> }).__DSH_BOOT_READY__
  if (gate === undefined) throw new Error('YuzakiAgent renderer: boot readiness is missing')
  void desktop.ready().then(async ({ injections, streamBaseUrl }) => {
    const transport = globalThis as { __DSH_TRANSPORT__?: { ownsHost: boolean; streamBaseUrl: string } }
    transport.__DSH_TRANSPORT__ = { ownsHost: true, streamBaseUrl }
    await applyIndexInjections(injections, src => new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = src
      script.onload = () => { resolve() }
      script.onerror = () => { reject(new Error(`YuzakiAgent renderer: failed to load ${src}`)) }
      document.head.append(script)
    }))
    gate.resolve()
  }).catch((error: unknown) => { gate.reject(error) })
  void entry.run(reportFailure)
} catch (reason) {
  const desktop = (globalThis as DesktopBootGlobal).dshDesktopBoot
  if (desktop === undefined) console.error(reason)
  else void desktop.failed(reason instanceof Error ? reason.message : String(reason)).catch(console.error)
}
