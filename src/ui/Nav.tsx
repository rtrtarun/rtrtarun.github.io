import { useEffect, useRef, useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { asset } from '../lib/asset'
import { ACCENTS, useAccent, useActiveSection, useTheme } from '../lib/theme'
import { MenuIcon, MoonIcon, SunIcon } from './kit'

export const NAV = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

/** Accent colour picker: a swatch button that opens a small menu, next to the day and night toggle. */
function AccentPicker({ theme }: { theme: 'dark' | 'light' }) {
  const [accent, setAccent] = useAccent()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', out)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [open])
  const current = ACCENTS.find((a) => a.id === accent) ?? ACCENTS[0]
  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true" aria-label={`Accent colour: ${current.label}`}
        className="grid h-9 w-9 place-items-center rounded-lg border border-line transition-colors hover:border-line-2">
        <i className="h-3.5 w-3.5 rounded-full bg-accent" />
      </button>
      {open && (
        <div role="radiogroup" aria-label="Accent colour"
          className="rise absolute right-0 top-11 z-10 w-44 rounded-xl border border-line bg-card p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <p className="px-2 pb-1.5 pt-1 text-xs text-muted">Accent colour</p>
          {ACCENTS.map((a) => (
            <button key={a.id} role="radio" aria-checked={a.id === accent} onClick={() => { setAccent(a.id); setOpen(false) }}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors ${a.id === accent ? 'bg-card-2 text-fg' : 'text-fg-2 hover:bg-card-2 hover:text-fg'}`}>
              <i className="h-3.5 w-3.5 rounded-full" style={{ background: theme === 'dark' ? a.dark : a.light }} />
              {a.label}
              {a.id === accent && <span className="ml-auto text-xs text-muted">Selected</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Nav() {
  const active = useActiveSection(['top', ...NAV.map((n) => n.id)])
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm text-fg">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent font-medium text-accent-ink">rt</span>
          <span className="hidden sm:inline">tarun<span className="text-muted">.agent</span></span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${active === n.id ? 'bg-card-2 text-fg' : 'text-muted hover:text-fg'}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <AccentPicker theme={theme} />
          <button onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-2 transition-colors hover:border-line-2 hover:text-fg">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href={asset(P.resumeUrl)} target="_blank" rel="noopener"
            className="hidden rounded-lg border border-line px-3.5 py-2 text-sm text-fg-2 transition-colors hover:border-line-2 hover:text-fg lg:inline-flex">
            Resume ↗
          </a>
          <a href="#contact"
            className="hidden rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-ink transition-colors hover:brightness-110 sm:inline-flex">
            Work with me
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-2 md:hidden"><MenuIcon /></button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-5 py-3 md:hidden">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-fg-2 hover:bg-card-2">{n.label}</a>
          ))}
          <a href={asset(P.resumeUrl)} target="_blank" rel="noopener" className="block rounded-md px-2 py-2 text-fg-2 hover:bg-card-2">Resume ↗</a>
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-accent px-3 py-2.5 text-center font-medium text-accent-ink">Work with me</a>
        </nav>
      )}
    </header>
  )
}
