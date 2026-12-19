/** Vite build for the renderer embedded in the YuzakiAgent Electron application. */
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { clientBuildEnvironmentDefines } from '../../../../scripts/client-build-environment.ts'
import { productWebBundleIsolation } from './product-isolation.ts'
import { katexWoff2Fonts } from './katex-fonts.ts'
import { rejectShellReact } from './reject-react.ts'

const src = (rel: string): string => fileURLToPath(new URL(rel, import.meta.url))
const DEFAULT_CLIENT_TITLE = 'YuzakiAgent'

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Project the renderer title into the initial Electron document. */
function rendererDocumentTitle(): Plugin {
  const title = escapeHtmlText(process.env.DSH_CLIENT_TITLE ?? DEFAULT_CLIENT_TITLE)
  return {
    name: 'dsh-renderer-document-title',
    transformIndexHtml(html) {
      return html.replace('<title>YuzakiAgent</title>', `<title>${title}</title>`)
    },
  }
}

/** Keep the redistribution license beside the bundled brand font. */
function brandFontLicense(): Plugin {
  return {
    name: 'dsh-brand-font-license',
    async generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'assets/fonts/Montserrat-OFL.txt',
        source: await readFile(src('../../../../packages/client/ui-theme/src/styles/Montserrat-OFL.txt')),
      })
    },
  }
}

/** The renderer has no browser development server; Electron loads its built files. */
function rejectStandaloneServe(): Plugin {
  return {
    name: 'dsh-reject-renderer-serve',
    config(_config, env) {
      if (env.command === 'serve') throw new Error('The YuzakiAgent renderer is built for Electron only; use pnpm run dev:desktop.')
    },
  }
}

/** Heavy render dependencies keep stable vendor chunks across renderer edits. */
const VENDOR_PACKAGES: ReadonlySet<string> = new Set([
  'katex', 'shiki', 'mdast-util-from-markdown', 'mdast-util-gfm',
  'micromark-core-commonmark', 'micromark-extension-gfm', 'micromark-factory-space',
  'micromark-util-character', 'micromark-util-classify-character', 'micromark-util-sanitize-uri',
  'micromark-util-symbol', 'micromark-util-types',
])
const BOOT_GRAMMAR_FILES: readonly string[] = ['dist/typescript.mjs', 'dist/shellscript.mjs', 'dist/json.mjs']
const FONT_EXTENSIONS: readonly string[] = ['.woff2', '.woff', '.ttf']

function npmPackageOf(id: string): string | undefined {
  const parts = id.split('/node_modules/')
  if (parts.length === 1) return undefined
  const [first, second] = parts[parts.length - 1]?.split('/') ?? []
  if (first === undefined || first.startsWith('.')) return undefined
  if (first.startsWith('@')) return second === undefined ? undefined : `${first}/${second}`
  return first
}

export default defineConfig({
  root: src('.'),
  base: './',
  plugins: [
    rejectStandaloneServe(), rendererDocumentTitle(), brandFontLicense(), katexWoff2Fonts(), rejectShellReact(),
    productWebBundleIsolation(src('../../../..'), src('.')),
  ],
  build: {
    outDir: resolve(src('.'), '../dist/renderer'),
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: true,
    rollupOptions: {
      input: { index: src('./index.html') },
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames(chunk): string {
          if (chunk.name === 'index' || chunk.name === 'vendor') return 'assets/[name]-[hash].js'
          const isLangChunk = chunk.moduleIds.some(id => id.includes('/node_modules/@shikijs/langs/'))
          return isLangChunk ? 'assets/langs/[name]-[hash].js' : 'assets/[name]-[hash].js'
        },
        assetFileNames(asset): string {
          const fileName = asset.names[0] ?? ''
          const isFont = FONT_EXTENSIONS.some(ext => fileName.endsWith(ext))
          return isFont ? 'assets/fonts/[name]-[hash][extname]' : 'assets/[name]-[hash][extname]'
        },
        manualChunks(id: string): string | undefined {
          const pkg = npmPackageOf(id)
          if (pkg === undefined) return undefined
          if (pkg === '@shikijs/langs') {
            return BOOT_GRAMMAR_FILES.some(file => id.endsWith(`/${file}`)) ? 'vendor' : undefined
          }
          return VENDOR_PACKAGES.has(pkg) ? 'vendor' : undefined
        },
      },
    },
  },
  resolve: {
    alias: [{ find: /^node:module$/, replacement: src('./src/node-module-stub.ts') }],
  },
  define: {
    ...clientBuildEnvironmentDefines(process.env),
    'process.versions.node': '"0.0.0"',
    'process.execArgv': '[]',
    'process.platform': '"browser"',
    'process.env.CORDIS_SHARED': 'undefined',
  },
})
