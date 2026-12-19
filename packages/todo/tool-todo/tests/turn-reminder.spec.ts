import { Context } from '@deepseek-ai/cordis'
import AgentLoop from '@deepseek-ai/dsh-agent-loop'
import { mountAgentLoopTestDependencies } from '@deepseek-ai/dsh-agent-loop-testkit'
import { createUserMessage } from '@deepseek-ai/dsh-llm'
import { SessionId } from '@deepseek-ai/dsh-session'
import * as ToolTodo from '@deepseek-ai/dsh-tool-todo'
import { describe, expect, it, onTestFinished } from 'vitest'
import { MockAdapter, maxTokensResponse, textResponse, toolCallResponse } from '../../../core/agent-loop/tests/mock-adapter.ts'

const open = [{ content: 'Apply the fix', status: 'in_progress' as const }]
const done = [{ content: 'Apply the fix', status: 'completed' as const }]
const start = () => toolCallResponse('start', 'todo_write', { todos: open })

async function harness(script: ConstructorParameters<typeof MockAdapter>[0], reminder: ToolTodo.ReminderConfig = {}) {
  const ctx = new Context()
  onTestFinished(() => ctx.fiber.dispose())
  await mountAgentLoopTestDependencies(ctx)
  await ctx.plugin(AgentLoop, {})
  const fiber = await ctx.plugin(ToolTodo, {
    allowParallelInProgress: true,
    reminder: { enabled: true, beforeTurnEnd: true, ...reminder },
  })
  const adapter = new MockAdapter(script)
  ctx.llm.registerAdapter(['mock'], adapter)
  const agent = await ctx.agentLoop.create(SessionId('todo-completion'), { provider: 'mock', model: 'mock' })
  return {
    ctx, agent, adapter, fiber,
    async run() {
      const idle = new Promise<void>((resolve) => {
        const stop = ctx.on('agent/status', ({ agent: current, status }) => {
          if (current === agent && status === 'idle') { stop(); resolve() }
        })
      })
      agent.followup(createUserMessage({ content: [{ type: 'text', text: 'Apply the fix.' }], source: { kind: 'user' } }))
      await idle
    },
    todos: () => ctx.sessionProjections.getProjections(agent.session).values.todos,
    reminders: async () => (await agent.session.readEvents()).filter(event => event.type === 'user/message'
      && event.data.source.kind === 'todo-reminder' && event.data.source.beforeTurnEnd === true),
  }
}

describe('Todo reconciliation before the turn ends', () => {
  it('records the omitted completion update and publishes it to the list projection in the same turn', async () => {
    const bench = await harness([
      start(), textResponse('The fix is complete.'),
      toolCallResponse('finish', 'todo_write', { todos: done }), textResponse(''),
    ])
    await bench.run()
    expect(bench.todos()).toEqual(done)
    const events = await bench.agent.session.readEvents()
    expect(events.filter(event => event.type === 'turn/start')).toHaveLength(1)
    expect(events.filter(event => event.type === 'todo/write')).toHaveLength(2)
    expect(await bench.reminders()).toHaveLength(1)
    expect(bench.adapter.requests).toHaveLength(4)
    expect(bench.adapter.requests[2]?.messages.at(-1)?.content).toMatchSnapshot()
  })

  it('asks only once when work remains blocked instead of certifying completion or looping', async () => {
    const bench = await harness([start(), textResponse('Waiting for access.'), textResponse('Still blocked.')])
    await bench.run()
    expect(bench.todos()).toEqual(open)
    expect(await bench.reminders()).toHaveLength(1)
    expect(bench.adapter.requests).toHaveLength(3)
  })

  it.each([{ todos: done }, { todos: [] }])('does not add a request for a completed or cleared list (%j)', async ({ todos }) => {
    const bench = await harness([toolCallResponse('done', 'todo_write', { todos }), textResponse('Done.')])
    await bench.run()
    expect(bench.todos()).toEqual(todos)
    expect(await bench.reminders()).toEqual([])
    expect(bench.adapter.requests).toHaveLength(2)
  })

  it.each([{ beforeTurnEnd: false }, { enabled: false }])('honors disabled policy %j', async (reminder) => {
    const bench = await harness([start(), textResponse('Done.')], reminder)
    await bench.run()
    expect(bench.todos()).toEqual(open)
    expect(await bench.reminders()).toEqual([])
    expect(bench.adapter.requests).toHaveLength(2)
  })

  it('does not reopen an old list during an unrelated later turn', async () => {
    const bench = await harness([start(), textResponse('Blocked.'), textResponse('Still blocked.'), textResponse('Hello.')])
    await bench.run()
    await bench.run()
    expect(bench.todos()).toBeNull()
    expect(await bench.reminders()).toHaveLength(1)
    expect(bench.adapter.requests).toHaveLength(4)
  })

  it('allows one fresh reconciliation after a new turn writes its own list', async () => {
    const bench = await harness([start(), textResponse('Blocked.'), textResponse('Still blocked.'),
      start(), textResponse('Done.'), toolCallResponse('finish', 'todo_write', { todos: done }), textResponse('')])
    await bench.run()
    await bench.run()
    expect(bench.todos()).toEqual(done)
    expect(await bench.reminders()).toHaveLength(2)
  })

  it('preserves incomplete status after an output-token limit without adding a request', async () => {
    const bench = await harness([start(), maxTokensResponse('Partial response')])
    await bench.run()
    expect(bench.todos()).toEqual(open)
    expect(await bench.reminders()).toEqual([])
    expect(bench.adapter.requests).toHaveLength(2)
  })

  it.each(['cancel', 'restrict', 'dispose'] as const)('does not queue a reconciliation after %s', async (action) => {
    const bench = await harness([start(), textResponse('Done.')])
    bench.ctx.on('agent/turn-stopping', async ({ agent }) => {
      if (action === 'cancel') agent.cancel({ kind: 'user' })
      else if (action === 'restrict') agent.ctx.tools.restrict({ deny: ['todo_write'] })
      else await bench.fiber.dispose()
    }, { prepend: true })
    await bench.run()
    expect(await bench.reminders()).toEqual([])
    expect(bench.adapter.requests).toHaveLength(2)
  })

  it('bounds the reconciliation message even for an oversized unfinished item', async () => {
    const bench = await harness([
      toolCallResponse('start', 'todo_write', { todos: [{ content: 'x'.repeat(5000), status: 'pending' }] }),
      textResponse('Blocked.'), textResponse('Still blocked.'),
    ], { maxReminderChars: 702 })
    await bench.run()
    const [event] = await bench.reminders()
    if (event?.type !== 'user/message') throw new Error('missing reminder')
    const text = event.data.content.flatMap(block => block.type === 'text' ? [block.text] : []).join('')
    expect(text.length).toBeLessThanOrEqual(702)
    expect(text).toContain('todo items outside this excerpt omitted')
    expect(text).toContain('keep blocked, failed, unverified or waiting work unfinished')
  })
})
