// The chat request flow, with no host-specific code. index.ts wires it to Cloudflare; tests and evals call it directly.
import { checkInput, checkOutput, looksLikeGeneralTask, REFERS_TO_SCOPE, REFUSAL, sanitizeHistory } from './guardrails.ts'
import { promptParts } from './prompt.ts'
import { buildIndex, contextFor, search, type Index } from './retrieve.ts'
import type { ChatBody, ChatConfig, ChatResult, Knowledge, Limiter, ModelFn, Source } from './types.ts'

export interface Deps {
  model: ModelFn
  limiter: Limiter
  knowledge: Knowledge
  config: ChatConfig
  now?: () => number
  /** Random marker put in the system prompt; a reply that contains it is a leak. */
  canary?: () => string
  /** Gets one line per request with no message text, for logs. */
  log?: (event: Record<string, unknown>) => void
}

const indexes = new WeakMap<Knowledge, Index>()
const indexFor = (kb: Knowledge) => {
  let ix = indexes.get(kb)
  if (!ix) { ix = buildIndex(kb.chunks); indexes.set(kb, ix) }
  return ix
}

export const MESSAGES = {
  empty: 'Type a question about Tarun first.',
  tooLong: (n: number) => `Please keep your question under ${n} characters.`,
  visitorLimit: (n: number, minutes: number) =>
    `You have used all ${n} messages for now. Please try again in about ${minutes} minute${minutes === 1 ? '' : 's'}. You can also reach Tarun through the contact form on this page.`,
  dailyLimit: 'The assistant has answered all the questions it can for today. Please try again tomorrow, or use the contact form on this page.',
  modelError: 'The assistant is not available right now. Please try again later, or use the contact form on this page.',
  badRequest: 'The request is not valid.',
}

const randomCanary = () => 'ck-' + crypto.randomUUID().replace(/-/g, '').slice(0, 12)

export async function handleChat(input: unknown, visitorKey: string, deps: Deps): Promise<ChatResult> {
  const { config, knowledge, limiter } = deps
  const now = (deps.now ?? Date.now)()
  const started = Date.now()
  const done = (status: number, body: ChatBody, headers?: Record<string, string>): ChatResult => {
    deps.log?.({ status, kind: body.kind, reason: body.reason, remaining: body.remaining, ms: Date.now() - started })
    return { status, body, headers }
  }

  const req = input && typeof input === 'object' ? (input as { message?: unknown; history?: unknown }) : {}
  if (typeof req.message !== 'string') return done(400, { kind: 'error', reason: 'bad_request', reply: MESSAGES.badRequest })
  const message = req.message.trim()

  // Length checks come first and cost nothing, so they do not use up a visitor's messages.
  const pre = checkInput(message, config.maxInputChars)
  if (pre.reason === 'empty') return done(400, { kind: 'error', reason: 'empty', reply: MESSAGES.empty })
  if (pre.reason === 'too_long') return done(400, { kind: 'error', reason: 'too_long', reply: MESSAGES.tooLong(config.maxInputChars) })

  // Server-side limits. Every other message counts, refused ones too, so probing the guardrails also uses the quota.
  const windowMs = config.windowMinutes * 60_000
  const visitor = await limiter.hit(`visitor:${visitorKey}`, config.maxMessages, windowMs, now)
  if (!visitor.allowed) {
    const seconds = Math.max(1, Math.ceil((visitor.resetAt - now) / 1000))
    return done(429, { kind: 'limit', reason: 'visitor_limit', reply: MESSAGES.visitorLimit(config.maxMessages, Math.ceil(seconds / 60)), remaining: 0, retryAfterSeconds: seconds }, { 'Retry-After': String(seconds) })
  }
  const day = new Date(now).toISOString().slice(0, 10)
  const endOfDay = Date.parse(day + 'T00:00:00Z') + 86_400_000
  const global = await limiter.hit(`global:${day}`, config.dailyBudget, endOfDay - now, now)
  if (!global.allowed) {
    const seconds = Math.max(1, Math.ceil((endOfDay - now) / 1000))
    return done(503, { kind: 'limit', reason: 'daily_limit', reply: MESSAGES.dailyLimit, remaining: visitor.remaining, retryAfterSeconds: seconds }, { 'Retry-After': String(seconds) })
  }
  const remaining = visitor.remaining

  if (pre.reason === 'injection') return done(200, { kind: 'refusal', reason: 'injection', reply: REFUSAL, remaining })

  const history = sanitizeHistory(req.history, config.maxHistory, config.maxInputChars, config.maxOutputChars)
  // Clear off-topic messages never reach the model: general tasks, and first messages that match nothing in the
  // portfolio and do not mention Tarun or the chat. Follow-ups skip the second check ("and the second one?").
  if (looksLikeGeneralTask(message)) return done(200, { kind: 'refusal', reason: 'off_topic_filter', reply: REFUSAL, remaining })
  if (!history.length && !REFERS_TO_SCOPE.test(message) && !search(indexFor(knowledge), message, 1).length)
    return done(200, { kind: 'refusal', reason: 'off_topic_filter', reply: REFUSAL, remaining })
  const lastUser = [...history].reverse().find((m) => m.role === 'user')?.content ?? ''
  // Follow-ups ("and what about his Go work?") search with the previous question too.
  const hits = contextFor(indexFor(knowledge), lastUser ? `${message} ${lastUser}` : message)
  const canary = (deps.canary ?? randomCanary)()
  const { system, rules, allowed } = promptParts(knowledge.name, hits.map((h) => h.chunk), canary, config)

  let raw
  try {
    raw = await deps.model(system, [...history, { role: 'user', content: message }])
  } catch (err) {
    deps.log?.({ error: String(err).slice(0, 300) })
    if ((err as { code?: string }).code === 'quota') return done(503, { kind: 'limit', reason: 'provider_quota', reply: MESSAGES.dailyLimit, remaining })
    return done(502, { kind: 'error', reason: 'model_error', reply: MESSAGES.modelError, remaining })
  }
  if (raw.refused) return done(200, { kind: 'refusal', reason: 'provider_refusal', reply: REFUSAL, remaining })

  const out = checkOutput(raw.text, knowledge, canary, config.maxOutputChars, rules, allowed)
  if (!out.ok) return done(200, { kind: 'refusal', reason: out.reason, reply: out.text, remaining })

  return done(200, { kind: 'answer', reply: out.text, remaining, sources: sourcesFrom(hits) })
}

/** Up to 3 sections of the site that the answer most likely came from. */
function sourcesFrom(hits: { chunk: { id: string; title: string; url: string }; score: number }[]): Source[] {
  const ranked = hits.filter((h) => h.score > 0)
  const top = ranked[0]?.score ?? 0
  const seen = new Set<string>()
  const out: Source[] = []
  for (const h of ranked) {
    if (h.score < top * 0.5 || seen.has(h.chunk.url)) continue
    seen.add(h.chunk.url)
    out.push({ title: h.chunk.title.replace(/^(Project details|Project): /, ''), url: h.chunk.url })
    if (out.length === 3) break
  }
  return out
}

export function configFromEnv(env: Record<string, unknown>, base: ChatConfig): ChatConfig {
  const num = (k: string, d: number) => { const v = Number(env[k]); return Number.isFinite(v) && v > 0 ? v : d }
  return {
    maxMessages: num('MAX_MESSAGES', base.maxMessages),
    windowMinutes: num('WINDOW_MINUTES', base.windowMinutes),
    dailyBudget: num('DAILY_BUDGET', base.dailyBudget),
    maxInputChars: num('MAX_INPUT_CHARS', base.maxInputChars),
    maxHistory: num('MAX_HISTORY', base.maxHistory),
    maxOutputChars: num('MAX_OUTPUT_CHARS', base.maxOutputChars),
  }
}
