/** Inert update carrier for YuzakiAgent: DSH self-update is not exposed. */
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { DesktopUpdateBridge, DesktopUpdateView } from '../types.ts'

/** Holds the static idle update view; the Desktop preload update bridge is ignored. */
export class DesktopUpdateSource {
  /** Framework-observed carrier status; always idle. */
  readonly store = createSnapshotStore<DesktopUpdateView>({ failed: false, opening: false })

  /** @param _bridge - Ignored Desktop update bridge. */
  constructor(_bridge?: DesktopUpdateBridge) {
    void _bridge
  }

  /** No-op: update actions are not available. */
  open(): void {}

  /** Nothing is subscribed, so disposal needs no teardown. */
  dispose(): void {}
}
