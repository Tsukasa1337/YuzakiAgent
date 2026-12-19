/**
 * Paths for conversations that run without registration in a Workspace.
 *
 * @module
 */

import { resolve } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'

/**
 * Resolve the private working directory used by Workspace-independent conversations.
 * @returns the reserved Host directory.
 */
export function workspaceIndependentDirectory(): string {
  return dshPath('data', 'session-controller', 'standalone')
}

/**
 * @param cwd - persisted or requested working directory.
 * @returns whether the directory is reserved for conversations outside Workspaces.
 */
export function isWorkspaceIndependentDirectory(cwd: string | undefined): boolean {
  return cwd !== undefined && resolve(cwd) === resolve(workspaceIndependentDirectory())
}
