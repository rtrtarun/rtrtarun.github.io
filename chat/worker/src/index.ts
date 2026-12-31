// Cloudflare Worker entry point. Holds the model key, applies the guardrails and counts messages per visitor.
import { DurableObject } from 'cloudflare:workers'
import { configFromEnv, handleChat } from './core.ts'
import { applyHit, type Window } from './limiter.ts'
import { makeModel, type ProviderEnv } from './providers.ts'
import { DEFAULT_CONFIG, type HitResult, type Knowledge, type Limiter } from './types.ts'
import knowledgeJson from './knowledge.json' with { type: 'json' }

const knowledge = knowledgeJson as Knowledge
const MAX_BODY_BYTES = 16_000

export interface Env extends ProviderEnv {
  LIMITER: DurableObjectNamespace<RateLimiter>
  /** Comma-separated origins that may call /chat, for example https://rtrtarun.github.io */
  ALLOWED_ORIGINS?: string
  /** Secret mixed into the hashed visitor IP, so the stored keys cannot be turned back into IPs. */
  LIMIT_SALT?: string
  MAX_MESSAGES?: string
  WINDOW_MINUTES?: string
  DAILY_BUDGET?: string
}

/** One Durable Object per visitor (and one per day for the global budget). Storage calls in one object run in order, so counts are exact. */
export class RateLimiter extends DurableObject<Env> {
  async hit(max: number, windowMs: number, now: number): Promise<HitResult> {
    const before = await this.ctx.storage.get<Window>('w')
    const { state, result } = applyHit(before, max, windowMs, now)
    if (result.allowed) {
      await this.ctx.storage.put('w', state)
      if (!before || before.resetAt <= now) await this.ctx.storage.setAlarm(state.resetAt + 60_000)
    }
    return result
  }
  /** Removes the counter after its window, so no visitor data stays behind. */
  async alarm() {
    await this.ctx.storage.deleteAll()
  }
}

const durableLimiter = (env: Env): Limiter => ({
  hit: (key, max, windowMs, now) => env.LIMITER.get(env.LIMITER.idFromName(key)).hit(max, windowMs, now),
})

async function sha256(text: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function corsHeaders(origin: string | null, allowed: string | undefined): Record<string, string> | null {
  const list = (allowed ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  if (!origin || !list.includes(origin)) return null
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

const json = (body: unknown, status: number, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } })

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const cors = corsHeaders(request.headers.get('Origin'), env.ALLOWED_ORIGINS)

    if (url.pathname === '/health') return json({ ok: true }, 200, cors ?? {})
    if (url.pathname !== '/chat') return json({ error: 'not_found' }, 404)
    if (request.method === 'OPTIONS') return new Response(null, { status: cors ? 204 : 403, headers: cors ?? {} })
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, cors ?? {})
    // Browsers always send Origin on this cross-site call. Calls from other sites or with no Origin are refused.
    if (!cors) return json({ error: 'origin_not_allowed' }, 403)

    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return json({ kind: 'error', reason: 'too_large', reply: 'The request is too large.' }, 413, cors)
    let body: unknown
    try { body = JSON.parse(raw) } catch { return json({ kind: 'error', reason: 'bad_request', reply: 'The request is not valid.' }, 400, cors) }

    let model
    try { model = makeModel(env) } catch (err) {
      console.log(JSON.stringify({ error: String(err) }))
      return json({ kind: 'error', reason: 'not_configured', reply: 'The assistant is not set up yet. Please use the contact form on this page.' }, 503, cors)
    }

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    const visitor = await sha256(`${env.LIMIT_SALT ?? ''}:${ip}`)
    const result = await handleChat(body, visitor, {
      model,
      limiter: durableLimiter(env),
      knowledge,
      config: configFromEnv(env as unknown as Record<string, unknown>, DEFAULT_CONFIG),
      log: (e) => console.log(JSON.stringify(e)),
    })
    return json(result.body, result.status, { ...cors, ...result.headers })
  },
}
