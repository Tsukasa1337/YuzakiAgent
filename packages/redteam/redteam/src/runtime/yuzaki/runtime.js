/** Host-owned native runtime services for YuzakiAgent. */
import { registerCwdVariable } from './cwd-variable.js'
import { installContinueRetry, mergeConfig, loadSettings } from './continue-retry.js'
import { findDshHome } from './core-support.js'
import { applyOrchestrator } from './orchestrator/index.js'
import * as featuresRuntime from './features-runtime.js'
import WorktreeService from '@deepseek-ai/dsh-experimental-worktree'
import * as worktreeTools from '@deepseek-ai/dsh-experimental-tool-worktree'
export const name = 'yuzaki-runtime'
export function apply(ctx) {
  ctx.plugin(WorktreeService, { retainOnArchive: false, directory: '.agents/worktrees', namePrefix: 'orch-' })
  ctx.plugin(worktreeTools)
  registerCwdVariable(ctx)
  const retry = installContinueRetry(ctx, { getConfig: () => mergeConfig({}, loadSettings(findDshHome())) })
  ctx.effect(() => () => retry.dispose())
  ctx.inject(['tools', 'systemPrompt'], (child) => { applyOrchestrator(child) })
  ctx.plugin(featuresRuntime)
}
