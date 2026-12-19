/** Per-language JSON resources shared by NSIS packaging, native UI tests and the i18n check. */
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const defaultDirectory = fileURLToPath(new URL('../installer/locales/', import.meta.url))

/**
 * Read and validate installer translations before generating compiler input.
 * @param {string} directory - Directory containing one JSON file per installer language.
 * @returns {{id: string, nsisLanguage: string, strings: Record<string, string>, uninstaller: Record<string, string>}[]} Complete language resources.
 */
export function readInstallerLocales(directory = defaultDirectory) {
  const locales = readdirSync(directory).filter(name => name === 'zh_CN.json').map(name => {
    /** @type {unknown} */
    const resource = JSON.parse(readFileSync(`${directory}/${name}`, 'utf8'))
    if (typeof resource !== 'object' || resource === null || !('nsisLanguage' in resource)
      || typeof resource.nsisLanguage !== 'string' || !/^[A-Z]+$/u.test(resource.nsisLanguage)) {
      throw new Error(`${name}: invalid NSIS language identifier`)
    }
    /** @param {unknown} value - Parsed JSON dictionary. @returns {Record<string, string>} Nonempty text values. */
    const dictionary = (value) => {
      if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new Error(`${name}: expected text dictionary`)
      /** @type {Record<string, string>} */
      const result = {}
      for (const [key, text] of Object.entries(value)) {
        if (typeof text !== 'string' || text.trim() === '') throw new Error(`${name}: ${key} must be nonempty text`)
        if (/[\u200b\ufeff]/u.test(text)) throw new Error(`${name}: ${key} contains an invisible locale character`)
        result[key] = text
      }
      return result
    }
    const strings = dictionary('strings' in resource ? resource.strings : undefined)
    if (Object.keys(strings).some(key => !/^INSTALLER_[A-Z_]+$/u.test(key))) throw new Error(`${name}: invalid installer string key`)
    return { id: name.slice(0, -5), nsisLanguage: resource.nsisLanguage, strings,
      uninstaller: dictionary('uninstaller' in resource ? resource.uninstaller : undefined) }
  })
  const chinese = locales[0]
  if (!chinese || chinese.nsisLanguage !== 'SIMPCHINESE' || !Object.keys(chinese.strings).length) {
    throw new Error('installer locales: expected Simplified Chinese strings in zh_CN.json')
  }
  if (Object.keys(chinese.uninstaller).sort().join(',') !== 'finished,welcome') {
    throw new Error('installer locales: expected uninstaller welcome and finished text')
  }
  return locales
}

/**
 * Generate guarded NSIS LangString declarations from validated JSON resources.
 * @param {ReturnType<typeof readInstallerLocales>} locales - Resources for all languages or one isolated native-test build.
 * @returns {string} UTF-8 NSIS source, with literal dollar signs, quotes and line breaks escaped.
 */
export function renderInstallerStrings(locales) {
  const escape = (/** @type {string} */ text) => text.replace(/\$|"|\r|\n/gu, character => ({ '$': '$$', '"': '$\\"', '\r': '$\\r', '\n': '$\\n' })[character])
  return '; Generated from installer/locales/*.json.\n' + locales.map(locale =>
    `!ifdef LANG_${locale.nsisLanguage}\n` + Object.entries(locale.strings).map(([key, text]) =>
      `LangString ${key} \${LANG_${locale.nsisLanguage}} "${escape(text)}"\n`).join('') + '!endif\n').join('')
}

if (import.meta.main) {
  const locales = readInstallerLocales()
  console.log(`verify-installer-locales: ${locales[0].id} is the only installer language.`)
}
