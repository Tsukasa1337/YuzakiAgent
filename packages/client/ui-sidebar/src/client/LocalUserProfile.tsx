/** Local Windows profile shown at the bottom of the sidebar. */
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import clsx from 'clsx'
import css from './SidebarRoot.module.css'

interface LocalProfile {
  username: string
  avatar: string | null
}

function initialsOf(username: string): string {
  const parts = username.trim().split(/\s+/).filter(Boolean)
  if (parts.length > 1) return parts.slice(0, 2).map(part => Array.from(part)[0] ?? '').join('').toUpperCase()
  return Array.from(username.trim()).slice(0, 2).join('').toUpperCase()
}

/** Reads the operating-system profile through the local host endpoint. */
export function LocalUserProfile({ wide }: { wide: boolean }): ReactNode {
  const [profile, setProfile] = useState<LocalProfile | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    void (async () => {
      try {
        const response = await fetch('/yuzaki-api/admin', {
          method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ kind: 'profile' }), signal: controller.signal,
        })
        if (!response.ok) return
        const data: unknown = await response.json()
        if (controller.signal.aborted || data === null || typeof data !== 'object') return
        const username = 'username' in data && typeof data.username === 'string' ? data.username : ''
        const avatar = 'avatar' in data && typeof data.avatar === 'string' ? data.avatar : null
        if (username) setProfile({ username, avatar })
      } catch {
        if (controller.signal.aborted) return
        setProfile(null)
      }
    })()
    return () => { controller.abort() }
  }, [])
  const username = profile?.username ?? ''
  return (
    <div className={clsx(css.profile, !wide && css.profileCollapsed)} title={username || undefined}>
      <span className={css.avatar} aria-hidden="true">
        {profile?.avatar ? <img src={profile.avatar} alt="" draggable={false} /> : <span className={css.avatarInitials}>{initialsOf(username) || '···'}</span>}
      </span>
      {wide && <span className={css.profileName}>{username || '···'}</span>}
    </div>
  )
}
