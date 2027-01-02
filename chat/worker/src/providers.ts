// Model providers behind one function type. Pick one with the PROVIDER setting:
//   anthropic          Claude through the Messages API (LLM_API_KEY, MODEL)
//   openai-compatible  OpenAI, Google Gemini, Groq, OpenRouter and others (LLM_API_KEY, MODEL, LLM_BASE_URL)
//   workers-ai         Cloudflare Workers AI through the AI binding (MODEL); no extra key
import type { ModelFn, Msg } from './types.ts'

export interface AiBinding { run(model: string, input: unknown): Promise<unknown> }

export interface ProviderEnv {
  PROVIDER?: string
  MODEL?: string
  LLM_API_KEY?: string
  LLM_BASE_URL?: string
  /** Claude only: effort level ("low" keeps answers fast and cheap). Set to "none" to leave it out. */
  ANTHROPIC_EFFORT?: string
  MAX_OUTPUT_TOKENS?: string
  /** OpenAI-compatible and Workers AI only. Workers AI uses 0.2 when this is not set. Claude takes no temperature. */
  TEMPERATURE?: string
  AI?: AiBinding
}

type Fetch = (input: string, init: RequestInit) => Promise<Response>

const TIMEOUT_MS = 20_000

export class ProviderError extends Error {
  /** 'quota' when the provider's own limit is used up, for example the Workers AI free daily allowance. */
  readonly code: 'quota' | 'other'
  constructor(message: string, code: 'quota' | 'other' = 'other') { super(message); this.code = code }
}

const isQuota = (status: number, text: string) => status === 429 || /\b3036\b|account limited|quota|rate limit/i.test(text)

export function makeModel(env: ProviderEnv, fetchImpl: Fetch = fetch): ModelFn {
  const provider = (env.PROVIDER ?? '').trim()
  const model = (env.MODEL ?? '').trim()
  const maxTokens = Number(env.MAX_OUTPUT_TOKENS) || 1024
  if (!provider) throw new ProviderError('PROVIDER is not set')
  if (!model) throw new ProviderError('MODEL is not set')

  if (provider === 'anthropic') {
    if (!env.LLM_API_KEY) throw new ProviderError('LLM_API_KEY is not set')
    const effort = (env.ANTHROPIC_EFFORT ?? 'low').trim()
    return async (system, messages) => {
      const body: Record<string, unknown> = { model, max_tokens: maxTokens, system, messages }
      if (effort && effort !== 'none') body.output_config = { effort }
      const res = await fetchImpl((env.LLM_BASE_URL || 'https://api.anthropic.com') + '/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': env.LLM_API_KEY!, 'anthropic-version': '2026-10-21' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (!res.ok) { const t = (await res.text()).slice(0, 300); throw new ProviderError(`anthropic ${res.status}: ${t}`, isQuota(res.status, t) ? 'quota' : 'other') }
      const data = (await res.json()) as { content?: { type: string; text?: string }[]; stop_reason?: string }
      const text = (data.content ?? []).filter((b) => b.type === 'text').map((b) => b.text ?? '').join('').trim()
      if (data.stop_reason === 'refusal') return { text, refused: true }
      return { text }
    }
  }

  if (provider === 'openai-compatible') {
    if (!env.LLM_API_KEY) throw new ProviderError('LLM_API_KEY is not set')
    const base = (env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '')
    // OpenAI's own API wants max_completion_tokens; most compatible APIs take max_tokens.
    const tokenField = /api\.openai\.com/.test(base) ? 'max_completion_tokens' : 'max_tokens'
    return async (system, messages) => {
      const res = await fetchImpl(base + '/chat/completions', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${env.LLM_API_KEY}` },
        body: JSON.stringify({
          model, [tokenField]: maxTokens, messages: [{ role: 'system', content: system }, ...messages],
          ...(env.TEMPERATURE ? { temperature: Number(env.TEMPERATURE) } : {}),
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (!res.ok) { const t = (await res.text()).slice(0, 300); throw new ProviderError(`openai-compatible ${res.status}: ${t}`, isQuota(res.status, t) ? 'quota' : 'other') }
      const data = (await res.json()) as { choices?: { message?: { content?: string | null; refusal?: string | null }; finish_reason?: string }[] }
      const choice = data.choices?.[0]
      if (choice?.message?.refusal || choice?.finish_reason === 'content_filter') return { text: '', refused: true }
      return { text: (choice?.message?.content ?? '').trim() }
    }
  }

  if (provider === 'workers-ai') {
    const ai = env.AI
    if (!ai) throw new ProviderError('The AI binding is missing (see wrangler.toml)')
    return async (system, messages: Msg[]) => {
      let out: unknown
      try {
        // A low temperature keeps smaller models closer to the rules.
        out = await ai.run(model, { messages: [{ role: 'system', content: system }, ...messages], max_tokens: maxTokens, temperature: Number(env.TEMPERATURE ?? 0.2) })
      } catch (err) {
        const t = String(err).slice(0, 300)
        throw new ProviderError(`workers-ai: ${t}`, isQuota(0, t) ? 'quota' : 'other')
      }
      return { text: workersAiText(out).trim() }
    }
  }

  throw new ProviderError(`Unknown PROVIDER "${provider}". Use anthropic, openai-compatible or workers-ai.`)
}

/** Workers AI models answer in a few shapes: { response }, chat completions, or the Responses API. */
export function workersAiText(out: unknown): string {
  const o = out as {
    response?: unknown
    choices?: { message?: { content?: string | null } }[]
    output_text?: unknown
    output?: { type?: string; content?: { type?: string; text?: string }[] }[]
  } | null
  if (!o) return ''
  if (typeof o.response === 'string') return o.response
  const chat = o.choices?.[0]?.message?.content
  if (typeof chat === 'string') return chat
  if (typeof o.output_text === 'string') return o.output_text
  if (Array.isArray(o.output)) {
    return o.output.filter((p) => p.type === 'message').flatMap((p) => p.content ?? []).filter((c) => c.type === 'output_text').map((c) => c.text ?? '').join('')
  }
  return ''
}
