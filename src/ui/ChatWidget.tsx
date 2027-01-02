import { useEffect, useRef, useState } from 'react'
import { CHAT } from '../chat'

type Kind = 'answer' | 'refusal' | 'limit' | 'error'
interface Source { title: string; url: string }
interface Line { role: 'user' | 'assistant'; content: string; kind?: Kind; sources?: Source[] }
interface Saved { lines: Line[]; left: number; retryAt: number }

const KEY = 'chat-assistant-v1'
const HISTORY = 6
const MAX_CHARS = 500
const UNAVAILABLE = 'The assistant is not available right now. Please try again later, or use the contact form on this page.'

// Kept in the browser only to show the visitor where they stand. The server keeps the real count.
function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '') as Saved
    if (Array.isArray(s.lines)) return { lines: s.lines.slice(-20), left: s.left ?? CHAT.maxMessages, retryAt: s.retryAt ?? 0 }
  } catch { /* nothing saved yet */ }
  return { lines: [], left: CHAT.maxMessages, retryAt: 0 }
}

export default function ChatWidget() {
  if (!CHAT.endpoint) return null
  return <Chat />
}

function Chat() {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<Saved>(load)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [now, setNow] = useState(Date.now())
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const limited = state.retryAt > now
  const minutes = Math.max(1, Math.ceil((state.retryAt - now) / 60_000))

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }) }, [state.lines, busy, open])
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  // When the wait ends, unlock the input again.
  useEffect(() => {
    if (!limited) return
    const t = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(t)
  }, [limited])
  useEffect(() => {
    if (state.retryAt && state.retryAt <= now) setState((s) => ({ ...s, retryAt: 0, left: CHAT.maxMessages }))
  }, [now, state.retryAt])

  async function send(text: string) {
    const message = text.trim().slice(0, MAX_CHARS)
    if (!message || busy || limited) return
    const history = state.lines.filter((l) => l.role === 'user' || l.kind === 'answer').slice(-HISTORY).map(({ role, content }) => ({ role, content }))
    setState((s) => ({ ...s, lines: [...s.lines, { role: 'user', content: message }] }))
    setInput('')
    setBusy(true)
    let line: Line
    let left = state.left
    let retryAt = 0
    try {
      const res = await fetch(CHAT.endpoint.replace(/\/+$/, '') + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      })
      const body = (await res.json()) as { reply?: string; kind?: Kind; remaining?: number; retryAfterSeconds?: number; sources?: Source[] }
      line = { role: 'assistant', content: body.reply || UNAVAILABLE, kind: body.kind ?? 'error', sources: body.sources }
      if (typeof body.remaining === 'number') left = body.remaining
      if (res.status === 429 && body.retryAfterSeconds) { retryAt = Date.now() + body.retryAfterSeconds * 1000; left = 0 }
    } catch {
      line = { role: 'assistant', content: UNAVAILABLE, kind: 'error' }
    }
    setNow(Date.now())
    setState((s) => ({ lines: [...s.lines, line].slice(-20), left, retryAt }))
    setBusy(false)
    inputRef.current?.focus()
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink shadow-lg transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
          aria-haspopup="dialog"
        >
          <ChatIcon /> Ask about Tarun
        </button>
      )}
      {open && (
        <section
          role="dialog"
          aria-label="Ask about Tarun"
          className="card rise fixed inset-x-3 bottom-3 z-50 flex max-h-[min(640px,calc(100vh-1.5rem))] flex-col overflow-hidden shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]"
        >
          <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
            <div>
              <h2 className="text-sm font-medium text-fg">Ask about Tarun</h2>
              <p className="mt-0.5 font-mono text-[11px] text-muted">Answers come from this portfolio only.</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md px-2 py-1 text-xs text-muted hover:bg-card-2 hover:text-fg">Esc ✕</button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {state.lines.length === 0 && (
              <div>
                <p className="text-sm leading-relaxed text-fg-2">Hi! Ask me about Tarun's experience, projects, skills or services. You can send {CHAT.maxMessages} messages each hour.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHAT.suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} disabled={busy || limited} className="rounded-full border border-line-2 bg-card-2 px-3 py-1.5 text-xs text-fg-2 transition-colors hover:border-accent hover:text-fg disabled:opacity-50">{s}</button>
                  ))}
                </div>
              </div>
            )}
            {state.lines.map((l, i) => (
              <div key={i} className={l.role === 'user' ? 'flex justify-end' : ''}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm leading-relaxed ${
                  l.role === 'user' ? 'bg-accent text-accent-ink' : l.kind === 'answer' ? 'border border-line bg-card-2 text-fg' : 'border border-line bg-card-2 text-fg-2'
                }`}>
                  {l.content}
                  {l.sources && l.sources.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-2 font-mono text-[11px] text-muted">
                      {l.sources.map((s) => (
                        <a key={s.url + s.title} href={s.url} className="underline decoration-line-2 underline-offset-2 hover:text-fg" onClick={() => setOpen(false)}>{s.title}</a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {busy && <p className="font-mono text-[11px] text-muted">Thinking…</p>}
          </div>

          <form
            className="border-t border-line p-3"
            onSubmit={(e) => { e.preventDefault(); send(input) }}
          >
            {limited ? (
              <p className="text-sm text-fg-2">You have used all {CHAT.maxMessages} messages. Please try again in about {minutes} minute{minutes === 1 ? '' : 's'}, or use the <a href="#contact" onClick={() => setOpen(false)} className="text-accent underline underline-offset-2">contact form</a>.</p>
            ) : (
              <>
                <div className="flex items-end gap-2">
                  <label htmlFor="chat-input" className="sr-only">Your question</label>
                  <textarea
                    id="chat-input"
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
                    rows={1}
                    maxLength={MAX_CHARS}
                    placeholder="Ask about his work or services"
                    className="max-h-28 min-h-[42px] flex-1 resize-none rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-fg outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                  />
                  <button type="submit" disabled={busy || !input.trim()} className="h-[42px] rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink transition-[filter] hover:brightness-110 disabled:opacity-50">Send</button>
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-muted">{state.left} of {CHAT.maxMessages} messages left</p>
              </>
            )}
          </form>
        </section>
      )}
    </>
  )
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
)
