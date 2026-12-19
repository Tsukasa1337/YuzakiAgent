/**
 * Advisory reminders for unfinished session todo lists that remain unchanged across model steps.
 * Activated by `dsh-tool-todo` when `config.reminder.enabled` is true.
 */

import type { Context } from '@deepseek-ai/cordis'
import { z as zod } from 'zod'
import type { PreStepDecision } from '@deepseek-ai/dsh-agent'
import { createUserMessage } from '@deepseek-ai/dsh-llm'
import type {} from '@deepseek-ai/dsh-session-projection'
import type { TodoItem } from './types.ts'

/** Model-facing name of the Todo replacement tool. */
export const TODO_WRITE_TOOL_NAME = 'todo_write'
/** Default completed assistant messages required between Todo writes or reminders. */
export const DEFAULT_REMINDER_INTERVAL_STEPS = 64
/** Default maximum character length for one complete model-visible reminder. */
export const DEFAULT_MAX_REMINDER_CHARS = 16 * 1024

const REMINDER_SOURCE_NAME = 'todo-reminder'

const REMINDER_GUIDANCE =
  'An open task list has remained unchanged while the work continued. Reconcile it with actual '
  + 'progress before proceeding when the list is still useful. Invoke `'
  + TODO_WRITE_TOOL_NAME
  + '` with `todos` set '
  + 'to the entire replacement array: move finished work to `completed` as soon as it finishes, '
  + 'mark work currently underway `in_progress`, and leave later work `pending`. Rebuild the array '
  + 'when its items no longer match the task. If tracking adds no value, clear the recorded list '
  + 'with `todos: []`. Keep this maintenance note out of the response to the user.'

const REMINDER_PREFIX = [
  '<system-reminder>',
  REMINDER_GUIDANCE,
  '',
  'Current todo list:',
].join('\n')
const TURN_END_PREFIX = [
  '<system-reminder>',
  'Before ending this turn, reconcile the task list with actual progress using `todo_write` and '
    + 'the entire replacement array. Mark only verified finished work `completed`; keep blocked, '
    + 'failed, unverified or waiting work unfinished. This is task-list maintenance only: do not '
    + 'restart implementation, perform additional work, or repeat your final answer. If no status '
    + 'needs changing, leave the list as it is. Keep this note out of the response to the user.',
  '',
  'Current todo list:',
].join('\n')
const REMINDER_SUFFIX = '</system-reminder>'
const TRUNCATION_NOTICE =
  '[todo items outside this excerpt omitted; rebuild or clear the list instead of guessing their contents]'

/** Minimum character cap required to retain fixed guidance and truncation marker. */
export const MIN_REMINDER_CHARS = [
  REMINDER_PREFIX,
  TRUNCATION_NOTICE,
  REMINDER_SUFFIX,
].join('\n').length

/** Runtime zod schema for one {@link TodoItem} projection entry. */
export const todoItemSchema = zod.object({
  content: zod.string(),
  status: zod.union([zod.literal('pending'), zod.literal('in_progress'), zod.literal('completed')]),
})

const todoReminderStateSchema = zod.object({
  unfinishedTodos: zod.array(todoItemSchema).nullable(),
  assistantMessagesSinceAnchor: zod.number(),
  writtenThisTurn: zod.boolean(),
  turnEndReminded: zod.boolean(),
  normalReply: zod.boolean(),
})

/** Resolved reminder configuration consumed when reminders are enabled. */
export interface ResolvedReminderConfig {
  beforeTurnEnd: boolean
  intervalSteps: number
  maxReminderChars: number
}

function renderReminder(todos: readonly TodoItem[], maxChars: number, prefix = REMINDER_PREFIX): string {
  const lines = todos.map(
    (todo, index) => `${index + 1}. [${todo.status}] ${JSON.stringify(todo.content)}`,
  )
  const complete = [prefix, ...lines, REMINDER_SUFFIX].join('\n')
  if (complete.length <= maxChars) return complete

  const firstUnfinished = todos.findIndex(todo => todo.status !== 'completed')
  const before = lines.slice(0, firstUnfinished)
  const [anchor, ...after] = lines.slice(firstUnfinished) as [string, ...string[]]
  const kept: string[] = []
  let chars = [prefix, TRUNCATION_NOTICE, REMINDER_SUFFIX].join('\n').length
  const take = (line: string, prepend = false): boolean => {
    const lineChars = `\n${line}`.length
    if (chars + lineChars > maxChars) return false
    if (prepend) kept.unshift(line)
    else kept.push(line)
    chars += lineChars
    return true
  }
  if (take(anchor)) {
    const adjacent = before.at(-1)
    if (adjacent !== undefined) {
      if (take(adjacent, true)) before.pop()
      else before.length = 0
    }
    for (const line of after) {
      if (!take(line)) break
    }
    for (const line of before.reverse()) {
      if (!take(line, true)) break
    }
  }
  return [prefix, ...kept, TRUNCATION_NOTICE, REMINDER_SUFFIX].join('\n')
}

/**
 * Register log-backed periodic reminders and optional once-per-turn completion reconciliation.
 * @param ctx - plugin context carrying the tool registry, session projections, and agent events.
 * @param config - resolved interval and character-limit settings.
 * @returns when the projection registration is ready.
 */
export async function installTodoReminder(
  ctx: Context,
  config: ResolvedReminderConfig,
): Promise<void> {
  const { intervalSteps: interval, maxReminderChars } = config

  const projectionReady = ctx.sessionProjections.register({
    key: 'todoReminder',
    stateVersion: 2,
    stateSchema: todoReminderStateSchema,
    init: () => ({
      unfinishedTodos: null,
      assistantMessagesSinceAnchor: 0,
      writtenThisTurn: false,
      turnEndReminded: false,
      normalReply: false,
    }),
    apply: (state, event) => {
      if (event.type === 'turn/start') {
        return { ...state, writtenThisTurn: false, turnEndReminded: false, normalReply: false }
      }
      if (event.type === 'assistant/attempt') return { ...state, normalReply: false }
      if (event.type === 'todo/write') {
        const todos = event.data.todos
        const unfinishedTodos = todos.some(todo => todo.status !== 'completed') ? todos : null
        return {
          ...state,
          writtenThisTurn: true,
          unfinishedTodos,
          assistantMessagesSinceAnchor: 0,
        }
      }
      if (event.type === 'user/message' && event.data.source.kind === REMINDER_SOURCE_NAME) {
        return {
          ...state,
          assistantMessagesSinceAnchor: 0,
          turnEndReminded: state.turnEndReminded || event.data.source.beforeTurnEnd === true,
        }
      }
      if (event.type === 'assistant/message') {
        const finish = event.data.stream.findLast(record => record.type === 'chunk' && record.chunk.type === 'finish')
        const normalReply = event.data.interrupted !== true
          && !event.data.message.content.some(block => block.type === 'tool-call')
          && finish?.type === 'chunk' && finish.chunk.type === 'finish' && finish.chunk.reason.kind === 'stop'
        return {
          ...state,
          assistantMessagesSinceAnchor: state.assistantMessagesSinceAnchor + Number(state.unfinishedTodos !== null),
          normalReply,
        }
      }
      return state
    },
  })

  // The outermost listener appends this snapshot after downstream pre-step context.
  ctx.on('agent/pre-step', async (
    { agent, signal },
    next,
  ): Promise<PreStepDecision> => {
    const projectionHandle = await projectionReady
    ctx.fiber.assertActive()
    const decision = await next()
    if (decision.kind === 'reject'
      || signal.aborted
      || !ctx.tools.has(TODO_WRITE_TOOL_NAME, agent)) return decision

    const schedule = projectionHandle.stateOf(agent.session)
    const todos = schedule.unfinishedTodos
    if (todos === null || schedule.assistantMessagesSinceAnchor < interval) return decision

    const text = renderReminder(todos, maxReminderChars)
    return {
      ...decision,
      messages: [
        ...decision.messages,
        createUserMessage({
          content: [{ type: 'text', text }],
          source: {
            kind: REMINDER_SOURCE_NAME,
            form: 'snapshot',
            sections: [{ name: REMINDER_SOURCE_NAME, text }],
          },
        }),
      ],
    }
  }, { prepend: true })

  const projectionHandle = await projectionReady
  ctx.fiber.assertActive()
  if (config.beforeTurnEnd) {
    ctx.on('agent/turn-stopping', ({ agent, signal }) => {
      if (signal.aborted || !ctx.tools.has(TODO_WRITE_TOOL_NAME, agent)) return
      const state = projectionHandle.stateOf(agent.session)
      if (!state.writtenThisTurn || state.turnEndReminded || !state.normalReply || state.unfinishedTodos === null) return
      const text = renderReminder(state.unfinishedTodos, maxReminderChars, TURN_END_PREFIX)
      agent.steer(createUserMessage({
        content: [{ type: 'text', text }],
        source: {
          kind: REMINDER_SOURCE_NAME,
          beforeTurnEnd: true,
          form: 'snapshot',
          sections: [{ name: REMINDER_SOURCE_NAME, text }],
        },
      }))
    })
  }
}
