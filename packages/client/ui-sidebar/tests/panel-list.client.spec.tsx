// @vitest-environment jsdom
/** Retired global-panel navigation stays out of the sidebar even when contributors register. */
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { SlotTestRuntime } from '@deepseek-ai/dsh-client-test-runtime'
import { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client'
import { en as commonEn } from '@deepseek-ai/dsh-client-locale/src/locales/en.ts'
import { zh as commonZh } from '@deepseek-ai/dsh-client-locale/src/locales/zh.ts'
import type { ILayout, MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type { PropsRenderSlots, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import { apply, inject } from '../src/client/index.ts'

const ALPHA = 'sidebar-test-alpha' as MainPanelId
const runtimes = new Set<SlotTestRuntime>()

afterEach(async () => {
  try {
    for (const runtime of runtimes) await runtime.dispose()
  } finally {
    runtimes.clear()
    cleanup()
    localStorage.clear()
  }
})

async function bench(collapsed: boolean) {
  const runtime = await SlotTestRuntime.create()
  runtimes.add(runtime)
  const locale = new LocaleRuntime(runtime.ctx)
  const layout = {
    panelInfo: runtime.panelInfo,
    beginNavigation: vi.fn(() => new AbortController().signal),
    toggleSidebar: vi.fn(),
    selectPanel: vi.fn((activePanelId: MainPanelId | null) => { runtime.panelInfo.set({ activePanelId }) }),
    openRightbar: vi.fn(),
    closeRightbar: vi.fn(),
  } satisfies ILayout
  await runtime.mount({
    inject: ['slots'],
    apply(ctx: Context) {
      ctx.provide('shortcuts', { catalog: createSnapshotStore([]) } as never)
      ctx.provide('layout', layout)
      ctx.provide('uiWorkspace', { startSession: vi.fn() } as never)
      ctx.provide('locale', locale)
      ctx.effect(() => locale.register('common', { zh: commonZh, en: commonEn }), 'sidebar panel test: common locale')
      ctx.slots.installLocale(locale)
      ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'conversation' }, () => (
        <p>Conversation content</p>
      )))
    },
  })
  function Frame({ usePanelInfo, renderSlot }: PropsRuntime<'root'> & PropsRenderSlots<'sidebar' | 'main'>) {
    const activePanelId = usePanelInfo(info => info.activePanelId)
    return (
      <>
        <aside>{renderSlot('sidebar', { collapsed, width: collapsed ? 56 : 300, drawer: false, animating: false })}</aside>
        <main>{renderSlot('main', {}, { entryKey: activePanelId ?? 'conversation' })}</main>
      </>
    )
  }
  await runtime.root.declare({
    sidebar: { kind: 'single', scope: 'root' },
    main: { kind: 'keyed', scope: 'root' },
  }, Frame)
  await runtime.mount({ inject: [...inject], apply })
  return runtime
}

describe('retired global panels', () => {
  it.each([false, true])('ignores panel rows, More actions and their main bodies (collapsed: %s)', async (collapsed) => {
    const runtime = await bench(collapsed)
    function PanelBody() { return <h1>Alpha panel body</h1> }
    function PanelIcon() { return <span data-testid="alpha-icon">A</span> }
    await runtime.mount({
      inject: ['slots'],
      apply(ctx: Context) {
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: ALPHA }, PanelBody))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: ALPHA, label: 'Alpha panel', order: 1,
        }, PanelIcon))
        ctx.slots.inject('sidebar.panellist.actions', () => ctx.slots.register({
          name: 'sidebar.panellist.actions', id: 'more-actions',
        }, ({ entries, onOpen }: PropsRuntime<'sidebar.panellist.actions'>) => (
          <button type="button" role="menuitem" onClick={() => { onOpen(entries[0]!.id) }}>Open {entries[0]!.label}</button>
        )))
      },
    })
    const view = runtime.renderRoot()
    expect(view.getByText('Conversation content')).toBeTruthy()
    expect(view.queryByRole('navigation', { name: 'Global panels' })).toBeNull()
    expect(view.queryByRole('button', { name: 'Alpha panel' })).toBeNull()
    expect(view.queryByRole('button', { name: 'More' })).toBeNull()
    expect(view.queryByRole('menuitem')).toBeNull()
    expect(view.queryByTestId('alpha-icon')).toBeNull()
    expect(view.queryByText('Alpha panel body')).toBeNull()
    expect(view.container.querySelector('[data-slot="sidebar.panellist"]')).toBeNull()
    if (!collapsed) expect(view.queryByText('YuzakiAgent')).toBeTruthy()
  })
})
