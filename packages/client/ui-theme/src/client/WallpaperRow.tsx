/** Local wallpaper controls; image contents never enter session events or host configuration. */
import { useRef, useState } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import css from './AppearanceRow.module.css'

const imageKey = 'yuzaki.wallpaper.image'
const blurKey = 'yuzaki.wallpaper.blur'
const supported = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/
function paint(image: string | null): void {
  const root = document.documentElement
  root.toggleAttribute('data-wallpaper', Boolean(image))
  if (image) root.style.setProperty('--yuzaki-wallpaper', 'url("' + image + '")')
  else root.style.removeProperty('--yuzaki-wallpaper')
}
function strength(): number {
  const value = Number(localStorage.getItem(blurKey) ?? 8)
  return Number.isInteger(value) && value >= 0 && value <= 24 ? value : 8
}
/** Restore the local device's wallpaper. @returns a theme teardown callback. */
export function restoreWallpaper(): () => void {
  if (typeof document === 'undefined') return () => {}
  try {
    const image = localStorage.getItem(imageKey)
    paint(image && supported.test(image) ? image : null)
    document.documentElement.style.setProperty('--yuzaki-wallpaper-blur', strength() + 'px')
  } catch { /* Storage may be disabled; leave the theme background unchanged. */ }
  return () => { paint(null); document.documentElement.style.removeProperty('--yuzaki-wallpaper-blur') }
}

/** Settings controls for selecting, softening and removing the local image. */
export function WallpaperRow({ t }: PropsLocale<'settings.theme'>) {
  const [blur, setBlur] = useState(() => parseInt(document.documentElement.style.getPropertyValue('--yuzaki-wallpaper-blur')) || 0)
  const [enabled, setEnabled] = useState(document.documentElement.hasAttribute('data-wallpaper'))
  const [failed, setFailed] = useState(false)
  const pending = useRef(0)
  const picker = useRef<HTMLInputElement>(null)
  return <section className={css.group}>
    <div className={css.title}>{t('wallpaper.title')}</div>
    <div className={css.wallActions}>
      <button type="button" onClick={() => picker.current?.click()}>{t('wallpaper.pick')}</button>
      <input ref={picker} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => {
        const file = event.currentTarget.files?.[0]
        event.currentTarget.value = ''
        if (!file) return
        const version = ++pending.current
        if (file.size > 2 * 1024 * 1024 || !['image/png','image/jpeg','image/webp'].includes(file.type)) { setFailed(true); return }
        const reader = new FileReader()
        reader.onerror = () => { if (version === pending.current) setFailed(true) }
        reader.onload = () => {
          if (version !== pending.current) return
          try {
            if (typeof reader.result !== 'string' || !supported.test(reader.result)) throw new Error('Invalid image')
            localStorage.setItem(imageKey, reader.result)
            paint(reader.result); setEnabled(true); setFailed(false)
          } catch { setFailed(true) }
        }
        reader.readAsDataURL(file)
      }}/>
      <button type="button" disabled={!enabled} onClick={() => {
        ++pending.current
        try { localStorage.removeItem(imageKey); paint(null); setEnabled(false); setFailed(false) }
        catch { setFailed(true) }
      }}>{t('wallpaper.clear')}</button>
    </div>
    <label>{t('wallpaper.blur')} · {blur} px
      <input className={css.wallRange} type="range" min="0" max="24" value={blur} disabled={!enabled} onChange={(e) => {
        const next = e.currentTarget.valueAsNumber
        try { localStorage.setItem(blurKey, String(next)); document.documentElement.style.setProperty('--yuzaki-wallpaper-blur', next + 'px'); setBlur(next); setFailed(false) }
        catch { setFailed(true) }
      }}/>
    </label>
    {failed && <span role="alert">{t('wallpaper.error')}</span>}
  </section>
}
