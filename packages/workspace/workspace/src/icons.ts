/** Built-in Workspace label icons; the durable id stays stable across UI releases. */
export const WORKSPACE_ICONS = ['folder', 'code', 'terminal', 'sparkle', 'layers', 'shield', 'globe', 'database', 'api', 'light', 'clock', 'users'] as const

/** One built-in Workspace label icon. */
export type WorkspaceIcon = (typeof WORKSPACE_ICONS)[number]

/** Icon for Workspaces created before icons were stored, and for new projects. */
export const DEFAULT_WORKSPACE_ICON: WorkspaceIcon = 'folder'

/**
 * Check a value received from storage or Remote input.
 * @param value - candidate icon id.
 * @returns whether value is one of the built-in icon ids.
 */
export function isWorkspaceIcon(value: unknown): value is WorkspaceIcon {
  return typeof value === 'string' && (WORKSPACE_ICONS as readonly string[]).includes(value)
}
