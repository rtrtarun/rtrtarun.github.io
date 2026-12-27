import { useEffect } from 'react'
import { useScrollLock } from '../lib/theme'
import { Reveal } from '../lib/motion'

export const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-md border border-line bg-card-2 px-2 py-0.5 font-mono text-[11px] text-fg-2">{children}</span>
)

export function ButtonLink({ href, children, primary, newTab = true, label }: { href: string; children: React.ReactNode; primary?: boolean; newTab?: boolean; label?: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}
      className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,filter,transform] active:scale-[0.98] ${
        primary
          ? 'bg-accent text-accent-ink hover:brightness-110'
          : 'border border-line-2 bg-card text-fg hover:bg-card-2'
      }`}
    >
      {children}
    </a>
  )
}

/** Kept for existing callers. The extra hues resolve to neutral text in index.css, so lime is the only accent. */
export type Hue = 'accent' | 'violet' | 'sky' | 'amber' | 'pink' | 'teal'
export const HUE: Record<Hue, string> = {
  accent: 'var(--accent)', violet: 'var(--violet)', sky: 'var(--sky)', amber: 'var(--amber)', pink: 'var(--pink)', teal: 'var(--teal)',
}

/** Cards used to carry a colour wash and edge. They are plain now; this stays so callers don't change. */
export const tone = (_color: string, _edge?: string) => ({}) as React.CSSProperties

/** A tag. The colour argument is ignored: tags are neutral. */
export const ToneTag = ({ children }: { children: React.ReactNode; color?: string }) => <Tag>{children}</Tag>

/** The phrase that matters in a heading. Plain text now, no gradient. */
export const Hl = ({ children }: { children: React.ReactNode }) => <>{children}</>

export function SectionHead({ title, intro }: { index?: string; title: string; intro?: React.ReactNode; hue?: Hue }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="text-sm font-medium text-accent">{title}</p>
      {intro && <h2 className="mt-3 text-3xl font-medium tracking-tight text-fg md:text-5xl md:leading-[1.1]">{intro}</h2>}
    </Reveal>
  )
}

/** "Lead: rest of the point" with the lead in bold; numbers in the rest are bold too. */
export function Lead({ text, color = 'var(--fg)', terms }: { text: string; color?: string; terms?: string[] }) {
  const i = text.indexOf(': ')
  if (i < 0 || i > 70) return <Rich text={text} color={color} terms={terms} />
  return <><strong className="font-medium text-fg">{text.slice(0, i)}</strong><Rich text={text.slice(i)} color={color} terms={terms} /></>
}

// Figures worth seeing at a glance: "1.8 million", "20 hours", "100%", "24 endpoints", "8+ tools".
const FIGURE = String.raw`\b\d[\d.,]*(?:\+|%)?(?:\s?(?:%|x|million|billion|hours?|minutes?|seconds?|days?|weeks?|months?|years?|endpoints?|tools?|features?|tests?|conflicts?|domains?|milestones?|services?|records?|teams?|states?|threads?|seats?|cases?|times))|\b\d[\d.,]*%`

/** Text with key figures and any given terms in bold primary text. */
export function Rich({ text, color = 'var(--fg)', terms = [] }: { text: string; color?: string; terms?: string[] }) {
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${[...esc, FIGURE].join('|')})`, 'g')
  // Callers may pass a section colour; emphasis stays in primary text so nothing competes with the accent.
  void color
  return <>{text.split(re).map((part, i) => (i % 2 === 1 && part ? <strong key={i} className="font-medium text-fg tabular">{part}</strong> : part))}</>
}

/** A sub-heading inside a page or popup. */
export const SubHead = ({ children, small, color }: { children: React.ReactNode; color?: string; small?: boolean }) => (
  <h4 className={`flex items-center gap-2.5 font-medium tracking-tight text-fg ${small ? 'text-[15px]' : 'text-lg'}`}>
    {color && <i aria-hidden className={`w-1 flex-none rounded-full ${small ? 'h-3.5' : 'h-4'}`} style={{ background: color }} />}
    {children}
  </h4>
)

/** Colour the given key terms wherever they appear in a sentence. */
export function Emph({ text, terms }: { text: string; terms: string[]; color?: string }) {
  if (!terms.length) return <>{text}</>
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
  return <>{text.split(re).map((part, i) => (terms.includes(part) ? <strong key={i} className="font-medium text-fg">{part}</strong> : part))}</>
}

export function Modal({ onClose, children, wide }: { onClose: () => void; children: React.ReactNode; wide?: boolean; color?: string }) {
  useScrollLock()
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true">
      <div className={`card sheet rise relative max-h-[88vh] w-full overflow-y-auto p-6 md:p-8 ${wide ? 'max-w-5xl' : 'max-w-2xl'}`} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-md px-2 py-1 text-xs text-muted hover:bg-card-2 hover:text-fg">Esc ✕</button>
        {children}
      </div>
    </div>
  )
}

export const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
)

export const LinkedInIcon = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden><path d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15zm4.94 12.24V6.17H2.53v7.22h2.4zM3.73 5.18c.84 0 1.36-.55 1.36-1.25-.01-.71-.52-1.25-1.34-1.25-.83 0-1.37.54-1.37 1.25 0 .7.52 1.25 1.33 1.25h.02zm2.46 8.2h2.4V9.35c0-.21.02-.43.08-.58.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.86h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.19v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22z" /></svg>
)

/** A credential badge, for Credly. */
export const BadgeIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="9" r="6" /><path d="m9 14.5-1.5 7.5 4.5-2.5 4.5 2.5-1.5-7.5" /><path d="m10 9 1.5 1.5L14.5 7.5" /></svg>
)

/** Line icons at one size and stroke, for the nav controls. */
const line = { viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
export const SunIcon = () => (
  <svg {...line}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
)
export const MoonIcon = () => (
  <svg {...line}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" /></svg>
)
export const MenuIcon = () => (
  <svg {...line}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
)

/** A small muted dot that marks list items. */
export const Bullet = ({ color }: { color?: string }) => (
  <i aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-muted" style={color ? { background: color } : undefined} />
)

/** A document, for the résumé. */
export const DocumentIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8M8 17h5" /></svg>
)
