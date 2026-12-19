import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

/** Run the shipped browser loader factory as ESM for the in-process settings assembly. */
export function bundledBiliClient(): Plugin {
  const name = '@deepseek-ai/dsh-billion-context-ui/client'
  const id = '\0' + name
  const react = createRequire(new URL('../packages/test-support/client-runtime/package.json', import.meta.url)).resolve('react').replaceAll('\\', '/')
  const path = fileURLToPath(new URL('../thirdparty/billion-context-ui/dist/dsh-native-client.js', import.meta.url))
  return {
    name: 'vitest-bundled-bili-client',
    enforce: 'pre',
    resolveId(source) { return source === name ? id : null },
    load(request) {
      if (request !== id) return null
      this.addWatchFile(path)
      const bundle = readFileSync(path, 'utf8')
      const register = 'window.__ModuleLoader__.load('
      if (!bundle.startsWith(register)) throw new Error('Unexpected billion-context browser bundle entry')
      return [
        'import * as React from ' + JSON.stringify(react) + ';',
        'let entry;',
        'function load({factory}) { entry = factory(name => { if (name === "react") return React; throw Error("Unknown billion-context import: " + name) }); }',
        bundle.replace(register, 'load('),
        'export const { apply, inject } = entry;',
      ].join('\n')
    },
  }
}
