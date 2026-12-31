// Shared types for the chat assistant. Nothing here depends on the host (Cloudflare, Vercel or Node).

export type Role = 'user' | 'assistant'
export interface Msg { role: Role; content: string }

export interface Chunk { id: string; title: string; url: string; text: string }
export interface Knowledge { name: string; email: string; allowedHosts: string[]; chunks: Chunk[] }

/** What the model returned. `refused` is set when the provider itself declined (for example a safety stop). */
export interface ModelOutput { text: string; refused?: boolean }
export type ModelFn = (system: string, messages: Msg[]) => Promise<ModelOutput>

export interface HitResult { allowed: boolean; remaining: number; resetAt: number }
/** Counts one message for a key in a fixed window. Implementations must be atomic per key. */
export interface Limiter { hit(key: string, max: number, windowMs: number, now: number): Promise<HitResult> }

export interface ChatConfig {
  /** Messages each visitor can send in one window. */
  maxMessages: number
  windowMinutes: number
  /** Messages for all visitors together in one UTC day. Protects the model bill. */
  dailyBudget: number
  maxInputChars: number
  /** Earlier messages sent to the model with each question. */
  maxHistory: number
  maxOutputChars: number
}

export const DEFAULT_CONFIG: ChatConfig = {
  maxMessages: 10,
  windowMinutes: 60,
  dailyBudget: 300,
  maxInputChars: 500,
  maxHistory: 6,
  maxOutputChars: 1200,
}

export type ReplyKind = 'answer' | 'refusal' | 'limit' | 'error'
export interface Source { title: string; url: string }
export interface ChatBody {
  reply: string
  kind: ReplyKind
  /** Why the reply is not an answer: too_long, empty, visitor_limit, daily_limit, injection, out_of_scope, output_blocked, model_error. */
  reason?: string
  remaining?: number
  retryAfterSeconds?: number
  sources?: Source[]
}
export interface ChatResult { status: number; body: ChatBody; headers?: Record<string, string> }
