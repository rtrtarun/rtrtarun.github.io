import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeModel, ProviderError, workersAiText } from '../worker/src/providers.ts'

function fakeFetch(response: unknown, status = 200) {
  const calls: { url: string; init: RequestInit }[] = []
  const fn = async (url: string, init: RequestInit) => {
    calls.push({ url, init })
    return new Response(JSON.stringify(response), { status })
  }
  return { fn, calls }
}

test('anthropic: headers, body and text', async () => {
  const f = fakeFetch({ content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: ' Hello ' }], stop_reason: 'end_turn' })
  const model = makeModel({ PROVIDER: 'anthropic', MODEL: 'claude-haiku-5-5', LLM_API_KEY: 'k' }, f.fn)
  const out = await model('sys', [{ role: 'user', content: 'hi' }])
  assert.deepEqual(out, { text: 'Hello' })
  assert.equal(f.calls[0].url, 'https://api.anthropic.com/v1/messages')
  const h = f.calls[0].init.headers as Record<string, string>
  assert.equal(h['x-api-key'], 'k')
  assert.equal(h['anthropic-version'], '2026-10-21')
  const body = JSON.parse(String(f.calls[0].init.body))
  assert.equal(body.system, 'sys')
  assert.equal(body.max_tokens, 1024)
  assert.deepEqual(body.output_config, { effort: 'low' })
  assert.equal('temperature' in body, false)
})

test('anthropic: refusal stop reason and HTTP errors', async () => {
  const refused = await makeModel({ PROVIDER: 'anthropic', MODEL: 'm', LLM_API_KEY: 'k' }, fakeFetch({ content: [], stop_reason: 'refusal' }).fn)('s', [])
  assert.equal(refused.refused, true)
  await assert.rejects(makeModel({ PROVIDER: 'anthropic', MODEL: 'm', LLM_API_KEY: 'k' }, fakeFetch({ error: 'x' }, 401).fn)('s', []), ProviderError)
})

test('openai-compatible: base URL join and token field', async () => {
  const f = fakeFetch({ choices: [{ message: { content: 'Hi' } }] })
  await makeModel({ PROVIDER: 'openai-compatible', MODEL: 'gemini-2.5-flash-lite', LLM_API_KEY: 'k', LLM_BASE_URL: 'https://generativelanguage.googleapis.com/v1beta/openai/' }, f.fn)('sys', [{ role: 'user', content: 'q' }])
  assert.equal(f.calls[0].url, 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions')
  const body = JSON.parse(String(f.calls[0].init.body))
  assert.equal(body.max_tokens, 1024)
  assert.deepEqual(body.messages[0], { role: 'system', content: 'sys' })
  assert.equal((f.calls[0].init.headers as Record<string, string>).authorization, 'Bearer k')

  const o = fakeFetch({ choices: [{ message: { content: 'Hi' } }] })
  await makeModel({ PROVIDER: 'openai-compatible', MODEL: 'gpt-4o-mini', LLM_API_KEY: 'k' }, o.fn)('sys', [])
  assert.equal(o.calls[0].url, 'https://api.openai.com/v1/chat/completions')
  assert.equal(JSON.parse(String(o.calls[0].init.body)).max_completion_tokens, 1024)
})

test('workers-ai: reads both response shapes', async () => {
  const a = await makeModel({ PROVIDER: 'workers-ai', MODEL: '@cf/x', AI: { run: async () => ({ response: ' A ' }) } })('s', [])
  const b = await makeModel({ PROVIDER: 'workers-ai', MODEL: '@cf/x', AI: { run: async () => ({ choices: [{ message: { content: 'B' } }] }) } })('s', [])
  assert.deepEqual([a.text, b.text], ['A', 'B'])
})

test('missing settings fail early with a clear error', () => {
  assert.throws(() => makeModel({}), /PROVIDER/)
  assert.throws(() => makeModel({ PROVIDER: 'anthropic' }), /MODEL/)
  assert.throws(() => makeModel({ PROVIDER: 'anthropic', MODEL: 'm' }), /LLM_API_KEY/)
  assert.throws(() => makeModel({ PROVIDER: 'workers-ai', MODEL: 'm' }), /AI binding/)
  assert.throws(() => makeModel({ PROVIDER: 'other', MODEL: 'm' }), /Unknown PROVIDER/)
})

test('workers-ai: Responses API shape, quota errors and temperature', async () => {
  assert.equal(workersAiText({ output: [{ type: 'reasoning', content: [] }, { type: 'message', content: [{ type: 'output_text', text: 'C' }] }] }), 'C')
  assert.equal(workersAiText({ output_text: 'D' }), 'D')
  assert.equal(workersAiText(null), '')
  let seen: { temperature?: number; max_tokens?: number } = {}
  await makeModel({ PROVIDER: 'workers-ai', MODEL: '@cf/x', MAX_OUTPUT_TOKENS: '400', AI: { run: async (_m, input) => { seen = input as typeof seen; return { response: 'ok' } } } })('s', [])
  assert.deepEqual([seen.temperature, seen.max_tokens], [0.2, 400])
  const quota = makeModel({ PROVIDER: 'workers-ai', MODEL: '@cf/x', AI: { run: async () => { throw new Error('AiError: 3036: Account limited') } } })('s', [])
  await assert.rejects(quota, (e: unknown) => e instanceof ProviderError && e.code === 'quota')
  const http = makeModel({ PROVIDER: 'openai-compatible', MODEL: 'm', LLM_API_KEY: 'k' }, fakeFetch({ errors: [{ code: 3036 }] }, 429).fn)('s', [])
  await assert.rejects(http, (e: unknown) => e instanceof ProviderError && e.code === 'quota')
})
