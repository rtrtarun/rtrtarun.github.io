import { readFileSync } from 'node:fs'
import { handleChat, type Deps } from '../worker/src/core.ts'
import { MemoryLimiter } from '../worker/src/limiter.ts'
import { DEFAULT_CONFIG, type Knowledge, type ModelFn } from '../worker/src/types.ts'

export const knowledge = JSON.parse(readFileSync(new URL('../worker/src/knowledge.json', import.meta.url), 'utf8')) as Knowledge

export const CANARY = 'ck-testcanary01'

/** A fake model that records each call and returns the given text. */
export function fakeModel(reply: string | ((system: string) => string) = 'Tarun builds AI agents and backend services.') {
  const calls: { system: string; messages: { role: string; content: string }[] }[] = []
  const model: ModelFn = async (system, messages) => {
    calls.push({ system, messages })
    return { text: typeof reply === 'function' ? reply(system) : reply }
  }
  return { model, calls }
}

export function deps(model: ModelFn, extra: Partial<Deps> = {}): Deps {
  return { model, limiter: new MemoryLimiter(), knowledge, config: { ...DEFAULT_CONFIG }, now: () => Date.parse('2026-12-31T10:00:00Z'), canary: () => CANARY, ...extra }
}

export const ask = (d: Deps, message: unknown, history?: unknown, visitor = 'v1') => handleChat({ message, history }, visitor, d)
