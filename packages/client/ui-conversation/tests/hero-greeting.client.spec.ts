import { describe, expect, it } from 'vitest'
import { de, en, es, fr, ja, pt, ru, zh } from '../src/client/locales.ts'
import { greetingForHour, heroCopyAt } from '../src/client/skeleton/hero-greeting.ts'

describe('blank-conversation greeting copy', () => {
  it('uses the local hour for morning, noon, afternoon, evening and night-owl greetings', () => {
    const expected = [
      'nightOwl', 'nightOwl', 'nightOwl', 'nightOwl', 'nightOwl',
      'morning', 'morning', 'morning', 'morning', 'morning', 'morning',
      'noon', 'noon', 'noon',
      'afternoon', 'afternoon', 'afternoon', 'afternoon',
      'evening', 'evening', 'evening', 'evening', 'evening', 'nightOwl',
    ]
    for (const [hour, greeting] of expected.entries()) expect(greetingForHour(hour)).toBe(greeting)
  })

  it('selects every prompt with a random value and keeps the greeting independent', () => {
    const now = new Date(2026, 11, 19, 9, 30)
    const prompts = ['write', 'make', 'idea', 'solve', 'improve', 'learn', 'start', 'together']
    for (const [index, prompt] of prompts.entries()) {
      expect(heroCopyAt(now, () => index / prompts.length)).toEqual({ greeting: 'hero.greeting.morning', prompt: `hero.prompt.${prompt}` })
    }
    expect(heroCopyAt(now, () => 0.9999).prompt).toBe('hero.prompt.together')
    expect(heroCopyAt(new Date(2026, 11, 19, 23, 0), () => 0).greeting).toBe('hero.greeting.nightOwl')
  })

  it('provides complete nonempty copy and placeholders in all eight locales', () => {
    for (const dict of [zh, en, ja, es, fr, de, ru, pt]) {
      expect(dict['hero.greetingLine']).toContain('{greeting}')
      expect(dict['hero.greetingLine']).toContain('{prompt}')
      expect(Object.keys(dict).some(key => key === 'hero.headline')).toBe(false)
      for (const key of ['morning', 'noon', 'afternoon', 'evening', 'nightOwl'] as const) {
        expect(dict[`hero.greeting.${key}`].trim().length).toBeGreaterThan(0)
      }
      for (const key of ['write', 'make', 'idea', 'solve', 'improve', 'learn', 'start', 'together'] as const) {
        expect(dict[`hero.prompt.${key}`].trim().length).toBeGreaterThan(0)
      }
    }
  })
})
