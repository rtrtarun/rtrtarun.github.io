import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

function read(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

/** Dark/light theme, remembered in localStorage (index.html applies it before first paint). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

/** Accent colours the visitor can pick. Values live in index.css under html[data-accent]. */
export const ACCENTS = [
  { id: 'lime', label: 'Lime', dark: '#b4f461', light: '#3f7d0a' },
  { id: 'teal', label: 'Teal', dark: '#5fd4bd', light: '#0d7a68' },
  { id: 'coral', label: 'Coral', dark: '#f0957a', light: '#bf4a1d' },
  { id: 'rose', label: 'Rose', dark: '#f28cb4', light: '#b3245f' },
  { id: 'iris', label: 'Iris', dark: '#a9a2ff', light: '#5546d6' },
] as const
export type Accent = (typeof ACCENTS)[number]['id']

/** The accent colour, remembered in localStorage (index.html applies it before first paint). */
export function useAccent() {
  const [accent, setAccent] = useState<Accent>(() => (document.documentElement.dataset.accent as Accent) || 'lime')
  useEffect(() => {
    if (accent === 'lime') delete document.documentElement.dataset.accent
    else document.documentElement.dataset.accent = accent
    try { localStorage.setItem('accent', accent) } catch { /* private mode */ }
  }, [accent])
  return [accent, setAccent] as const
}

/** Stop the page behind an overlay from scrolling while it is open. */
export function useScrollLock(active = true) {
  useEffect(() => {
    if (!active) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [active])
}

/** Which section is on screen, for the nav highlight. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const seen = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0))
        let best = active, score = 0
        seen.forEach((v, k) => { if (v > score) { score = v; best = k } })
        if (score > 0) setActive(best)
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.1, 0.5, 1] },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join()])
  return active
}

/** Hash route value for the all-projects popup (#/projects). */
export const ALL_PROJECTS = 'all'

/** Tiny hash route: #/projects/<slug> for a case study, #/projects for the all-projects popup. */
export function useProjectRoute() {
  const get = () => {
    const m = window.location.hash.match(/^#\/projects(?:\/([\w-]+))?\/?$/)
    return m ? (m[1] ?? ALL_PROJECTS) : null
  }
  const [slug, setSlug] = useState<string | null>(get)
  useEffect(() => {
    const on = () => setSlug(get())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return slug
}
