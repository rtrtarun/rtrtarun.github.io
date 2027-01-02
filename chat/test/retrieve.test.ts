import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildIndex, contextFor, search } from '../worker/src/retrieve.ts'
import { knowledge } from './helpers.ts'

const ix = buildIndex(knowledge.chunks)
const top = (q: string, k = 3) => search(ix, q, k).map((h) => h.chunk.id)

test('finds the right sections', () => {
  assert.ok(top('How much does a monthly AI agent retainer cost?').includes('services'))
  assert.ok(top('What is AgentPulse?').some((id) => id.startsWith('project-agentpulse')))
  assert.ok(top('Which certifications does he hold?').includes('certifications'))
  assert.ok(top('Where did he study?').includes('education'))
  assert.ok(top('What did he do for Warner Bros Discovery?').some((id) => id.includes('warner-bros')))
})

test('context starts with the profile and stays inside the budget', () => {
  const hits = contextFor(ix, 'Kafka pipeline', 4, 9000)
  assert.deepEqual(hits.slice(0, 2).map((h) => h.chunk.id), ['profile', 'overview'])
  assert.ok(hits.reduce((n, h) => n + h.chunk.text.length, 0) <= 9000)
})

test('off-topic questions match weakly or not at all', () => {
  const best = search(ix, 'recipe for chocolate cake', 1)[0]?.score ?? 0
  const real = search(ix, 'Kafka external sort pipeline', 1)[0].score
  assert.ok(best < real / 2, `${best} vs ${real}`)
})
