/** Mounts the renderer embedded in YuzakiAgent Desktop and exposes its internal origin. */

import { fileURLToPath } from 'node:url'
import { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import type {} from '@deepseek-ai/dsh-client-connection'
import * as FrontendStatic from '@deepseek-ai/dsh-host-frontend-static'
import { bindUrlHost, isLoopbackHost } from '@deepseek-ai/dsh-host-webserver'
import type {} from '@deepseek-ai/cordis-plugin-loader'
import type {} from '@deepseek-ai/dsh-shell-env'
import { parsePublicUrl } from './public-url.ts'

/** The application origin served privately to the Electron renderer. */
export interface WebApp {
  /**
   * Return the configured public URL, or the internal listener origin.
   * @returns the origin advertised to the desktop renderer.
   */
  getAdvertisedUrl(): string
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    /** The desktop renderer's origin, provided by the `web-runtime` row. */
    webApp: WebApp
  }
}

/** Stable Cordis plugin name. */
export const name = 'web-app'

/** Services required before the renderer runtime can mount. */
export const inject = ['webServer']

/** Renderer origin configuration supplied by the desktop host. */
export interface Config {
  /** Register the runtime URL as a shell variable for agents using this application. */
  surfaceContext: boolean
  /** Canonical HTTP(S) root advertised by the desktop host; absent uses the listener origin. */
  publicUrl?: string
}

export const Config: z<Config> = z.object({
  surfaceContext: z.boolean().default(true),
  publicUrl: z.transform(z.string(), value => parsePublicUrl(value).href),
})

const DSH_WEB_URL = 'DSH_WEB_URL' as const

/** Resolve the Vite renderer emitted beside this package's runtime entry. */
function resolveDistIndex(): string {
  return fileURLToPath(new URL('../dist/renderer/index.html', import.meta.url))
}

/** Test hooks for the embedded renderer asset path. */
export const internals: { resolveDistIndex: () => string } = { resolveDistIndex }

/**
 * Serve the embedded renderer, publish its origin, and optionally register the shell URL variable.
 * @param ctx - plugin context carrying the internal webServer service.
 * @param config - validated renderer configuration.
 */
export function apply(ctx: Context, config: Config): void {
  // An explicit YAML null bypasses the string transform and means unset.
  const publicUrl = config.publicUrl ?? undefined
  const boundHost = ctx.webServer.host
  if (publicUrl === undefined && bindUrlHost(boundHost) === undefined) {
    throw new Error(
      `YuzakiAgent Desktop: bind address ${JSON.stringify(boundHost)} carries an interface zone id;`
      + ' pass --public-url with the root clients reach it through',
    )
  }
  if (ctx.webServer.protocol === 'http:' && !isLoopbackHost(boundHost)) {
    console.warn(`YuzakiAgent Desktop: internal server listening on ${boundHost} over plain HTTP`)
  }
  const appRootUrl = (): string => publicUrl ?? ctx.webServer.getOrigin()
  ctx.provide('webApp', { getAdvertisedUrl: appRootUrl } satisfies WebApp)
  ctx.plugin(FrontendStatic, { distIndex: internals.resolveDistIndex() })
  if (config.surfaceContext) {
    ctx.inject(['shellEnv'], (runtimeCtx) => {
      runtimeCtx.shellEnv.register({
        name: 'web-runtime',
        variables: {
          [DSH_WEB_URL]: { description: 'Origin of the YuzakiAgent Desktop renderer.' },
        },
        resolve: () => ({ [DSH_WEB_URL]: appRootUrl() }),
      })
    })
  }
}
