// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { installTaskNotifications, TaskNotificationRow } from '../src/client/TaskNotificationRow.tsx'

afterEach(() => { cleanup(); localStorage.clear(); vi.unstubAllGlobals(); vi.restoreAllMocks() })
it('delivers only enabled outcomes at the selected foreground policy and stops on disposal', async () => {
  const send = vi.fn()
  class DesktopNotification {
    static permission = 'granted'
    constructor(title: string, options: NotificationOptions) { send(title, options) }
  }
  vi.stubGlobal('Notification', DesktopNotification)
  vi.spyOn(document, 'hasFocus').mockReturnValue(true)
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => false })
  const stop = installTaskNotifications(key => key)
  const end = (detail: string) => window.dispatchEvent(new CustomEvent('yuzaki:task-ended', { detail }))
  try {
    render(<TaskNotificationRow t={key => key}/>)
    end('completed')
    fireEvent.click(screen.getByRole('switch', { name: 'task.enable' }))
    await screen.findByRole('combobox')
    end('completed')
    expect(send).not.toHaveBeenCalled()
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'always' } })
    end('completed'); end('failed'); end('aborted')
    expect(send).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('switch', { name: 'task.failed' }))
    end('failed')
    expect(send).toHaveBeenLastCalledWith('YuzakiAgent', { body: 'task.failBody' })
  } finally { stop(); Reflect.deleteProperty(document, 'hidden') }
  end('completed')
  expect(send).toHaveBeenCalledTimes(2)
})
it('does not enable delivery when permission is denied', async () => {
  vi.stubGlobal('Notification', { permission: 'default', requestPermission: async () => 'denied' })
  render(<TaskNotificationRow t={key => key}/>)
  fireEvent.click(screen.getByRole('switch', { name: 'task.enable' }))
  await waitFor(() => expect(screen.getByRole('status').textContent).toBe('task.permission'))
  expect(screen.queryByRole('combobox')).toBeNull()
})
