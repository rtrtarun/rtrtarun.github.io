import { useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { asset } from '../lib/asset'
import { useActiveSection, useTheme } from '../lib/theme'

export const NAV = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const active = useActiveSection(['top', ...NAV.map((n) => n.id)])
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm text-fg">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent font-semibold text-accent-ink">rt</span>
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
          <button onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-2 transition hover:border-line-2 hover:text-fg">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <a href={asset(P.resumeUrl)} target="_blank" rel="noopener"
            className="hidden rounded-lg border border-line px-3.5 py-2 text-sm text-fg-2 transition hover:border-line-2 hover:text-fg lg:inline-flex">
            Resume ↗
          </a>
          <a href="#contact"
            className="hidden rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-ink transition hover:brightness-110 sm:inline-flex">
            Work with me
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-2 md:hidden">☰</button>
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
