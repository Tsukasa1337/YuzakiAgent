// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { WallpaperRow, restoreWallpaper } from '../src/client/WallpaperRow.tsx'

afterEach(() => { cleanup(); localStorage.clear(); restoreWallpaper()() })

it('restores the wallpaper, adjusts its mask, and removes the saved image', () => {
  localStorage.setItem('yuzaki.wallpaper.image', 'data:image/png;base64,YQ==')
  restoreWallpaper()
  render(<WallpaperRow t={key => key} />)
  fireEvent.change(screen.getByRole('slider'), { target: { value: '18' } })
  expect(document.documentElement.style.getPropertyValue('--yuzaki-wallpaper-blur')).toBe('18px')
  expect(localStorage.getItem('yuzaki.wallpaper.blur')).toBe('18')
  fireEvent.click(screen.getByText('wallpaper.clear'))
  expect(document.documentElement.hasAttribute('data-wallpaper')).toBe(false)
  expect(localStorage.getItem('yuzaki.wallpaper.image')).toBeNull()
})
