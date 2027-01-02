import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyHit, MemoryLimiter } from '../worker/src/limiter.ts'

test('fixed window allows max hits, then blocks until reset', () => {
  let s = undefined as ReturnType<typeof applyHit>['state'] | undefined
  const results = []
  for (let i = 0; i < 11; i++) {
    const r = applyHit(s, 10, 60_000, 1000 + i)
    s = r.state
    results.push(r.result)
  }
  assert.deepEqual(results.slice(0, 10).map((r) => r.remaining), [9, 8, 7, 6, 5, 4, 3, 2, 1, 0])
  assert.equal(results[10].allowed, false)
  assert.equal(results[10].resetAt, 61_000)
  const after = applyHit(s, 10, 60_000, 61_000)
  assert.equal(after.result.allowed, true)
  assert.equal(after.result.remaining, 9)
})

test('memory limiter keeps keys apart', async () => {
  const l = new MemoryLimiter()
  for (let i = 0; i < 3; i++) await l.hit('a', 3, 1000, 0)
  assert.equal((await l.hit('a', 3, 1000, 0)).allowed, false)
  assert.equal((await l.hit('b', 3, 1000, 0)).allowed, true)
})
