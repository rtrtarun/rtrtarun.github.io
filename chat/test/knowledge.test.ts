import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildKnowledge } from '../knowledge/build.ts'
import { knowledge } from './helpers.ts'

test('knowledge.json matches the site content (run npm run chat:knowledge if this fails)', () => {
  assert.deepEqual(knowledge, JSON.parse(JSON.stringify(buildKnowledge())))
})

test('knowledge holds no phone numbers, no other emails and no gaps', () => {
  const all = knowledge.chunks.map((c) => c.text + ' ' + c.title).join('\n')
  const phones = (all.match(/\+?\d[\d\s().-]{8,}\d/g) ?? []).filter((m) => m.replace(/\D/g, '').length >= 10)
  assert.deepEqual(phones, [])
  const emails = new Set((all.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? []).map((e) => e.toLowerCase()))
  assert.deepEqual([...emails].filter((e) => e !== knowledge.email), [])
  assert.equal(/\bundefined\b|\[object Object\]/.test(all), false)
  assert.equal(new Set(knowledge.chunks.map((c) => c.id)).size, knowledge.chunks.length)
})
