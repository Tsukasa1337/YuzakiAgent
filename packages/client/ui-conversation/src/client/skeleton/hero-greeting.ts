/** Time-of-day greetings and open-ended prompts for the blank conversation. */

/** Greeting selected for the local hour. */
export type HeroGreetingKey = 'morning' | 'noon' | 'afternoon' | 'evening' | 'nightOwl'

/** Prompt selected independently of the time of day. */
export type HeroPromptKey = 'write' | 'make' | 'idea' | 'solve' | 'improve' | 'learn' | 'start' | 'together'

/** Locale keys for one blank-conversation headline. */
export interface HeroCopy {
  readonly greeting: `hero.greeting.${HeroGreetingKey}`
  readonly prompt: `hero.prompt.${HeroPromptKey}`
}

const PROMPTS = [
  'write', 'make', 'idea', 'solve', 'improve', 'learn', 'start', 'together',
] as const satisfies readonly HeroPromptKey[]

/**
 * Select the greeting for a local clock hour.
 * @param hour - Local hour from 0 through 23.
 * @returns Greeting for that hour; late night and early morning share the night-owl greeting.
 */
export function greetingForHour(hour: number): HeroGreetingKey {
  if (hour >= 5 && hour < 11) return 'morning'
  if (hour >= 11 && hour < 14) return 'noon'
  if (hour >= 14 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 23) return 'evening'
  return 'nightOwl'
}

/**
 * Choose the headline keys for the moment the blank conversation appears.
 * @param now - Local date and time used for the greeting.
 * @param random - Random source in [0, 1); defaults to Math.random.
 * @returns Locale keys for the greeting and one of eight prompts.
 */
export function heroCopyAt(now: Date, random: () => number = Math.random): HeroCopy {
  const greeting = greetingForHour(now.getHours())
  const index = Math.min(PROMPTS.length - 1, Math.max(0, Math.floor(random() * PROMPTS.length)))
  return { greeting: `hero.greeting.${greeting}`, prompt: `hero.prompt.${PROMPTS[index] ?? 'write'}` }
}
