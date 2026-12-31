// Fixed-window message counting. The window starts at a visitor's first message and resets after it ends.
import type { HitResult, Limiter } from './types.ts'

export interface Window { count: number; resetAt: number }

/** Pure counting step, shared by the Durable Object and the in-memory limiter. */
export function applyHit(state: Window | undefined, max: number, windowMs: number, now: number): { state: Window; result: HitResult } {
  const s = state && state.resetAt > now ? state : { count: 0, resetAt: now + windowMs }
  if (s.count >= max) return { state: s, result: { allowed: false, remaining: 0, resetAt: s.resetAt } }
  const next = { count: s.count + 1, resetAt: s.resetAt }
  return { state: next, result: { allowed: true, remaining: max - next.count, resetAt: next.resetAt } }
}

/** For tests, evals and local runs. One process only, so do not use it in production. */
export class MemoryLimiter implements Limiter {
  private windows = new Map<string, Window>()
  async hit(key: string, max: number, windowMs: number, now: number): Promise<HitResult> {
    const { state, result } = applyHit(this.windows.get(key), max, windowMs, now)
    this.windows.set(key, state)
    return result
  }
}
