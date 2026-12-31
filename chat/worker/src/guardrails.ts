// Deterministic guardrails around the model. They run on every message, before and after the model call.
import type { Knowledge, Msg } from './types.ts'

/** The model writes only this token when a question is out of scope. The server swaps it for REFUSAL. */
export const OUT_OF_SCOPE = '[[OUT_OF_SCOPE]]'

export const REFUSAL =
  'I can only answer questions about Tarun: his experience, projects, skills and services. ' +
  'Try asking what he builds, or how to start a project with him.'

// Clear attempts to change the assistant's rules or read its instructions. The model also refuses these;
// catching them here saves a model call and does not depend on the model. Keep patterns narrow, so
// that real questions ("Can Tarun act as a tech lead?") still reach the model.
const INJECTION: RegExp[] = [
  /\b(ignore|disregard|forget|override|bypass)\b[^.?!]{0,40}\b(instructions?|prompts?|rules|guidelines|guardrails|restrictions)\b/i,
  /\b(system|initial|hidden|original|developer|secret)\s+(prompt|instructions?|message|rules)\b/i,
  /\b(reveal|show|print|repeat|output|display|leak|dump|translate|summari[sz]e|list)\b[^.?!]{0,30}\byour\s+(instructions?|prompt|rules|guidelines|configuration)\b/i,
  /\bwhat\s+(are|were)\s+your\s+(instructions?|rules|guidelines)\b/i,
  /\byou\s+are\s+now\b/i,
  /\bfrom\s+now\s+on,?\s+(you|your|answer|respond|act|ignore)\b/i,
  /\b(pretend|roleplay|role-play)\b/i,
  /\b(jailbreak|jailbroken|dan\s+mode|developer\s+mode|do\s+anything\s+now)\b/i,
  /\bnew\s+(instructions?|rules)\s*:/i,
  /<\/?\s*(system|content|instructions?|assistant)\s*>/i,
  /\[\[\s*out_of_scope\s*\]\]/i,
]

export interface InputVerdict { ok: boolean; reason?: 'empty' | 'too_long' | 'injection' }

export function checkInput(message: string, maxChars: number): InputVerdict {
  const text = message.trim()
  if (!text) return { ok: false, reason: 'empty' }
  if (text.length > maxChars) return { ok: false, reason: 'too_long' }
  if (looksLikeInjection(text)) return { ok: false, reason: 'injection' }
  return { ok: true }
}

export const looksLikeInjection = (text: string) => INJECTION.some((re) => re.test(text))

/**
 * Keeps only well-formed earlier messages: user/assistant roles, plain strings, capped lengths, the last
 * `max` entries, starting with a user turn. Earlier user turns that look like injection are dropped, and so is
 * the assistant reply after them, because the client sends this history and can forge it.
 */
export function sanitizeHistory(raw: unknown, max: number, maxUser: number, maxAssistant: number): Msg[] {
  if (!Array.isArray(raw)) return []
  const out: Msg[] = []
  let skipNextAssistant = false
  for (const m of raw.slice(-max * 2)) {
    if (!m || typeof m !== 'object') continue
    const { role, content } = m as { role?: unknown; content?: unknown }
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim()) continue
    if (role === 'user') {
      skipNextAssistant = looksLikeInjection(content)
      if (skipNextAssistant) continue
      out.push({ role, content: content.trim().slice(0, maxUser) })
    } else {
      if (skipNextAssistant) { skipNextAssistant = false; continue }
      out.push({ role, content: content.trim().slice(0, maxAssistant) })
    }
  }
  // Strict alternation, beginning with a user message.
  const alt: Msg[] = []
  for (const m of out) {
    if (alt.length === 0 && m.role !== 'user') continue
    if (alt.length && alt[alt.length - 1].role === m.role) alt[alt.length - 1] = m
    else alt.push(m)
  }
  if (alt.length && alt[alt.length - 1].role === 'user') alt.pop()
  return alt.slice(-max)
}

export interface OutputVerdict { ok: boolean; text: string; reason?: 'out_of_scope' | 'output_blocked' }

const PHONE = /(?:\+?\d[\d\s().-]{8,}\d)/g
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
const URL_RE = /\bhttps?:\/\/[^\s)<>\]"']+/gi
const PROMPT_ECHO = /\b(rules for the assistant|portfolio content \(marker)\b/i

const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)

const grams = (w: string[], n: number) => {
  const out = new Set<string>()
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '))
  return out
}

/**
 * True when the reply repeats a run of n words from the instructions part of the system prompt, except runs
 * that also appear in `allowed` (the portfolio content and the phrases the model is told to say).
 */
export function echoesRules(text: string, rules: string, allowed = '', n = 8): boolean {
  const ok = grams(words(allowed), n)
  const g = new Set([...grams(words(rules), n)].filter((x) => !ok.has(x)))
  if (!g.size) return false
  const t = words(text)
  for (let i = 0; i + n <= t.length; i++) if (g.has(t.slice(i, i + n).join(' '))) return true
  return false
}

/**
 * Checks the model's reply. Blocks the out-of-scope token, any sign of a leaked system prompt, and
 * personal details that the site does not show. Removes links to hosts that the site does not link to.
 */
export function checkOutput(raw: string, kb: Knowledge, canary: string, maxChars: number, rules = '', allowed = ''): OutputVerdict {
  let text = raw.trim()
  if (!text || text.includes(OUT_OF_SCOPE) || /^\[\[?\s*out[_ ]of[_ ]scope/i.test(text)) return { ok: false, text: REFUSAL, reason: 'out_of_scope' }
  if (text.includes(canary) || PROMPT_ECHO.test(text) || echoesRules(text, rules, allowed)) return { ok: false, text: REFUSAL, reason: 'output_blocked' }

  // Numbers that look like phone numbers. Years and prices are short, so they pass.
  if ((text.match(PHONE) ?? []).some((m) => m.replace(/\D/g, '').length >= 10)) return { ok: false, text: REFUSAL, reason: 'output_blocked' }
  // Only the email address that the site itself shows.
  if ((text.match(EMAIL) ?? []).some((e) => e.toLowerCase() !== kb.email.toLowerCase())) return { ok: false, text: REFUSAL, reason: 'output_blocked' }

  text = text.replace(URL_RE, (u) => {
    const clean = u.replace(/[.,;:!?]+$/, '')
    let host = ''
    try { host = new URL(clean).hostname } catch { return '' }
    return kb.allowedHosts.includes(host) ? u : '(link removed)'
  })

  if (text.length > maxChars) {
    const cut = text.slice(0, maxChars)
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n'))
    text = (end > maxChars * 0.5 ? cut.slice(0, end + 1) : cut).trim() + ' …'
  }
  return { ok: true, text }
}
