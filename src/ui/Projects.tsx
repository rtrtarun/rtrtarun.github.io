import { useEffect, useState } from 'react'
import { PROJECTS, type Exchange, type Lane, type Project } from '../projects'
import { asset } from '../lib/asset'
import { ALL_PROJECTS, useProjectRoute, useScrollLock } from '../lib/theme'
import { CountUp, Reveal, useInView } from '../lib/motion'
import { ButtonLink, Emph, GitHubIcon, Hl, Lead, Modal, SectionHead, ToneTag } from './kit'

const open = (slug: string) => { window.location.hash = `#/projects/${slug}` }
const openAll = () => { window.location.hash = '#/projects' }

/** How many projects are shown on the page; the rest are in the all-projects popup. */
const MAIN = 4
/** A project's colour as text (see .proj in index.css). It appears only inside that project's card or case study. */
const INK = 'var(--pa-ink)'
/** Sets a project's colour on the element that holds its card or case study. */
const paint = (p: Project) => ({ ['--pa' as string]: p.accent }) as React.CSSProperties
function close() {
  history.pushState(null, '', window.location.pathname + window.location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/* ---------- pieces shared by the cards and the case study ---------- */

function Terminal({ lines, compact }: { lines: Exchange[]; compact?: boolean }) {
  return (
    <div className={`overflow-hidden bg-[#0a0c10] font-mono leading-relaxed text-[#c9d1d9] ${compact ? 'text-[11px]' : 'p-5 text-xs'}`}>
      {lines.map((l, i) => (
        <div key={i} className="mb-2.5">
          <div className="truncate"><span className="text-[#7ee787]">$</span> {l.cmd}</div>
          <div className={`truncate ${l.out.startsWith('2') ? 'text-[#79c0ff]' : 'text-[#ffa657]'}`}>{l.out}</div>
        </div>
      ))}
    </div>
  )
}

/** The architecture, one lane per stage. When it scrolls into view the stages light up in order, so the flow reads as a flow. */
function Flow({ lanes, compact }: { lanes: Lane[]; compact?: boolean; color?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`${compact ? 'space-y-3.5' : 'space-y-3'} ${seen ? 'lit' : ''}`}>
      {lanes.map((lane, i) => (
        <div key={lane.name} className={`grid items-center gap-3 ${compact ? 'grid-cols-[96px_1fr]' : 'md:grid-cols-[170px_1fr]'}`}>
          <p className={`font-mono text-muted ${compact ? 'truncate text-[11px]' : 'text-[11px]'}`}><span className="tabular" style={{ color: INK }}>{i + 1}</span> {lane.name}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {lane.nodes.map((n, j) => (
              <span key={n} className="flex items-center gap-1.5">
                {j > 0 && <span className="text-muted">→</span>}
                <span className={`node rounded-md border border-line-2 bg-card-2 text-fg-2 ${compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'}`}
                  style={{ transitionDelay: `${i * 140 + j * 50}ms` }}>{n}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Card preview: the screenshot, or for services with no UI a real API exchange or the architecture. */
function Cover({ p, fill }: { p: Project; fill?: boolean }) {
  // `fill` (featured cards): absolutely positioned so the image never dictates the column width.
  const box = fill
    ? 'relative min-h-[260px] overflow-hidden border-b border-line lg:h-full lg:border-b-0 lg:border-l'
    : 'relative aspect-[16/9] overflow-hidden border-b border-line'
  if (p.cover) {
    return (
      <div className={`${box} bg-card-2`}>
        <img src={asset(p.cover)} alt={`${p.title} screenshot`} loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-left-top" />
      </div>
    )
  }
  return (
    <div className={`${box} ${p.terminal ? 'bg-[#0a0c10]' : 'bg-card-2'}`}>
      <p className={`absolute left-4 top-3 font-mono text-[11px] ${p.terminal ? 'text-[#8b949e]' : 'text-muted'}`}>
        {p.terminal ? 'api · real responses' : 'architecture'}
      </p>
      <div className="absolute inset-0 flex items-center px-4 pt-6">
        <div className="w-full">{p.terminal ? <Terminal lines={p.terminal} compact /> : <Flow lanes={p.flow} compact color={INK} />}</div>
      </div>
    </div>
  )
}

const Status = ({ p }: { p: Project }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-fg-2">
    <i className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pa)' }} />{p.status}
  </span>
)

/* ---------- cards ---------- */

function Card({ p, featured }: { p: Project; featured?: boolean }) {
  return (
    <article
      onClick={() => open(p.slug)}
      onKeyDown={(e) => { if (e.key === 'Enter') open(p.slug) }}
      tabIndex={0} role="link" aria-label={`Open the ${p.title} case study`}
      style={paint(p)}
      className={`proj card card-hover group flex h-full cursor-pointer flex-col overflow-hidden outline-none focus-visible:border-accent ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]' : ''}`}
    >
      <div className={featured ? 'lg:order-2' : ''}><Cover p={p} fill={featured} /></div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px]" style={{ color: INK }}>{p.kind}</p>
        </div>
        <h3 className={`mt-2 font-medium tracking-tight text-fg ${featured ? 'text-3xl' : 'text-2xl'}`}>{p.title}</h3>
        {p.tagline && <p className="mt-1 text-sm font-medium" style={{ color: INK }}>{p.tagline}</p>}
        <div className="mt-2"><Status p={p} /></div>
        <p className="mt-4 text-[15px] leading-relaxed text-fg-2"><Emph text={p.gist} terms={p.highlight} color={INK} /></p>
        <dl className="mt-5 grid grid-cols-3 gap-2">
          {p.metrics.slice(0, 3).map(([v, l], i) => (
            <div key={l} className="rounded-lg border border-line bg-card-2 p-2.5"><dt className="tabular text-xl font-medium" style={{ color: i === 0 ? INK : 'var(--fg)' }}><CountUp value={v} /></dt><dd className="text-xs leading-snug text-muted">{l}</dd></div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-1.5">{p.stack.slice(0, featured ? 7 : 5).map((s) => <ToneTag key={s} color={INK}>{s}</ToneTag>)}</div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-sm font-medium text-accent">Read the case study →</span>
          <span className="flex items-center gap-3 text-sm" onClick={(e) => e.stopPropagation()}>
            {p.demo && <a href={p.demo} target="_blank" rel="noopener" className="text-muted hover:text-fg">Live demo ↗</a>}
            <a href={p.github} target="_blank" rel="noopener" aria-label={`${p.title} on GitHub`} className="flex items-center gap-1.5 text-muted hover:text-fg"><GitHubIcon /> Code</a>
          </span>
        </div>
      </div>
    </article>
  )
}

/* ---------- case study ---------- */

function Lightbox({ p, start, onClose }: { p: Project; start: number; onClose: () => void }) {
  const [i, setI] = useState(start)
  const n = p.shots.length
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n)
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [n])
  const s = p.shots[i]
  return (
    <Modal wide color={INK} onClose={onClose}>
      <p className="eyebrow pr-16" style={{ color: INK }}>{p.title} <span className="text-muted">·</span> screenshot <span className="font-medium">{i + 1}</span><span className="text-muted"> / {n}</span></p>
      <img src={asset(s.src)} alt={s.caption} className="mt-4 w-full rounded-lg border" style={{ borderColor: `color-mix(in srgb, ${INK} 35%, var(--line))` }} />
      <div className="mt-4 flex items-start justify-between gap-4">
        <p className="text-sm leading-relaxed text-fg-2"><Lead text={s.caption} terms={p.highlight} color={INK} /></p>
        <div className="flex flex-none gap-2">
          {([['←', -1, 'Previous screenshot'], ['→', 1, 'Next screenshot']] as const).map(([g, d, l]) => (
            <button key={g} onClick={() => setI((i + d + n) % n)} aria-label={l}
              className="rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:brightness-125"
              style={{ color: INK, borderColor: `color-mix(in srgb, ${INK} 45%, transparent)`, background: `color-mix(in srgb, ${INK} 12%, transparent)` }}>{g}</button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-1.5">
        {p.shots.map((_, j) => <button key={j} onClick={() => setI(j)} aria-label={`Screenshot ${j + 1}`} className="h-1.5 flex-1 rounded-full transition-colors" style={{ background: j === i ? INK : `color-mix(in srgb, ${INK} 20%, transparent)` }} />)}
      </div>
    </Modal>
  )
}

const H = ({ children }: { children: React.ReactNode; color?: string }) => (
  <h3 className="mb-5 text-2xl font-medium tracking-tight text-fg">{children}</h3>
)

function CaseStudy({ p }: { p: Project }) {
  useScrollLock()
  const [shot, setShot] = useState<number | null>(null)
  const idx = PROJECTS.indexOf(p)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  useEffect(() => {
    document.getElementById('case-sheet')?.scrollTo({ top: 0 })
    document.title = `${p.title} · Rongali Tarun`
    return () => { document.title = 'Rongali Tarun | Agentic AI Engineer' }
  }, [p])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && shot === null) close() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [shot])

  return (
    <div className="proj fixed inset-0 z-[60] bg-bg" style={paint(p)} role="dialog" aria-modal="true" aria-label={`${p.title} case study`}>
      <div id="case-sheet" className="sheet h-full overflow-y-auto">
        <div className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 md:px-8">
            <button onClick={openAll} className="text-sm text-muted hover:text-fg">← All projects</button>
            <p className="hidden truncate font-mono text-xs text-muted sm:block">projects / {p.slug}</p>
            <div className="flex gap-1">
              <button onClick={() => open(prev.slug)} className="rounded-md px-2.5 py-1 text-sm text-muted hover:bg-card-2 hover:text-fg" aria-label={`Previous: ${prev.title}`}>←</button>
              <button onClick={() => open(next.slug)} className="rounded-md px-2.5 py-1 text-sm text-muted hover:bg-card-2 hover:text-fg" aria-label={`Next: ${next.title}`}>→</button>
              <button onClick={close} className="rounded-md px-2.5 py-1 font-mono text-xs text-muted hover:bg-card-2 hover:text-fg" aria-label="Close">ESC ✕</button>
            </div>
          </div>
        </div>

        <article className="rise mx-auto max-w-5xl px-5 pb-24 pt-12 md:px-8">
          <p className="font-mono text-xs" style={{ color: INK }}>{p.kind}</p>
          <h2 className="mt-3 text-4xl font-medium tracking-tight text-fg md:text-6xl">{p.title}</h2>
          {p.tagline && <p className="mt-2 text-xl font-medium md:text-2xl" style={{ color: INK }}>{p.tagline}</p>}
          <div className="mt-4"><Status p={p} /></div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-2"><Emph text={p.gist} terms={p.highlight} color={INK} /></p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.demo && <ButtonLink href={p.demo} primary>Open the live demo ↗</ButtonLink>}
            <ButtonLink href={p.github} primary={!p.demo}><GitHubIcon /> View the code on GitHub</ButtonLink>
          </div>

          <div className="card mt-10 overflow-hidden">
            {p.shots.length > 0 ? (
              <button onClick={() => setShot(0)} className="group block w-full text-left">
                <img src={asset(p.shots[0].src)} alt={p.shots[0].caption} className="w-full" />
                <p className="border-t border-line px-5 py-3 text-sm text-muted group-hover:text-fg-2">{p.shots[0].caption} <span className="text-accent">· enlarge</span></p>
              </button>
            ) : p.terminal ? (
              <><Terminal lines={p.terminal} /><p className="border-t border-line px-5 py-3 text-sm text-muted">A real exchange with the API, from the project's README. The service has no UI by design.</p></>
            ) : (
              <div className="p-6"><Flow lanes={p.flow} color={INK} /></div>
            )}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-4">
            {p.metrics.map(([v, l], i) => (
              <div key={l} className="bg-card p-5"><dt className="tabular text-3xl font-medium tracking-tight" style={{ color: i === 0 ? INK : 'var(--fg)' }}><CountUp value={v} /></dt><dd className="mt-1 text-sm text-muted">{l}</dd></div>
            ))}
          </dl>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <section><H color={INK}>The problem</H><p className="leading-relaxed text-fg-2"><Emph text={p.problem} terms={p.highlight} color={INK} /></p></section>
            <section><H color={INK}>What it does</H><p className="leading-relaxed text-fg-2"><Emph text={p.whatItDoes} terms={p.highlight} color={INK} /></p></section>
          </div>

          <section className="mt-16">
            <H color={INK}>How it works</H>
            <div className="card p-6"><Flow lanes={p.flow} color={INK} /></div>
          </section>

          <section className="mt-16">
            <H color={INK}>Key features</H>
            <div className="grid gap-4 md:grid-cols-2">
              {p.features.map((f, i) => (
                <Reveal key={f.title} i={i % 2} className="card p-5">
                  <h4 className="font-medium" style={{ color: INK }}>{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-fg-2">{f.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {p.guardrails.length > 0 && (
            <section className="mt-16">
              <H color={INK}>Guardrails</H>
              <ul className="grid gap-3 md:grid-cols-2">
                {p.guardrails.map((g) => (
                  <li key={g} className="flex gap-3 rounded-lg border border-line bg-card p-4 text-sm text-fg-2">
                    {/* Guard colour: the same one the hero trace uses for GUARD steps. */}
                    <i aria-hidden className="mt-1.5 h-2 w-2 flex-none rounded-sm bg-[var(--sig-guard)]" />{g}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.shots.length > 1 && (
            <section className="mt-16">
              <H color={INK}>Screens · click to enlarge</H>
              <div className="grid gap-4 sm:grid-cols-2">
                {p.shots.map((s, i) => (
                  <button key={s.src} onClick={() => setShot(i)} className="proj card card-hover group overflow-hidden text-left">
                    <div className="aspect-[16/10] overflow-hidden border-b border-line">
                      <img src={asset(s.src)} alt={s.caption} loading="lazy" className="h-full w-full object-cover object-left-top" />
                    </div>
                    <p className="p-4 text-sm leading-relaxed text-fg-2">{s.caption}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="mt-16">
            <H color={INK}>Stack</H>
            <div className="flex flex-wrap gap-2">{p.stack.map((s) => <ToneTag key={s} color={INK}>{s}</ToneTag>)}</div>
          </section>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            <section className="card p-6"><H color={INK}>Where it stands</H><p className="text-sm leading-relaxed text-fg-2">{p.verified}</p></section>
            <section className="card p-6"><H color={INK}>Why it matters</H><p className="text-sm leading-relaxed text-fg-2">{p.why}</p></section>
          </div>

          <button onClick={() => open(next.slug)} className="proj card card-hover mt-16 flex w-full items-center justify-between p-6 text-left" style={paint(next)}>
            <span><span className="eyebrow">Next project</span><span className="mt-1 block text-2xl font-medium text-fg">{next.title}</span><span className="text-sm text-muted">{next.kind}</span></span>
            <span className="text-2xl" style={{ color: next.accent }}>→</span>
          </button>
        </article>
      </div>
      {shot !== null && <Lightbox p={p} start={shot} onClose={() => setShot(null)} />}
    </div>
  )
}

/* ---------- all projects popup ---------- */

/** Smaller preview for the popup: the screenshot, or the architecture as one line per stage. */
function MiniCover({ p }: { p: Project }) {
  if (p.cover || p.terminal) return <Cover p={p} />
  return (
    <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-card-2">
      <p className="absolute left-4 top-3 font-mono text-[11px] text-muted">architecture</p>
      <ol className="absolute inset-x-4 bottom-4 top-9 flex flex-col justify-center gap-2.5">
        {p.flow.slice(0, 3).map((lane, i) => (
          <li key={lane.name} className="min-w-0">
            <p className="font-mono text-[11px] text-muted"><span className="tabular" style={{ color: INK }}>{i + 1}</span> {lane.name}</p>
            <p className="truncate text-xs text-fg-2">{lane.nodes.join('  →  ')}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function MiniCard({ p }: { p: Project }) {
  return (
    <article
      onClick={() => open(p.slug)}
      onKeyDown={(e) => { if (e.key === 'Enter') open(p.slug) }}
      tabIndex={0} role="link" aria-label={`Open the ${p.title} case study`}
      style={paint(p)}
      className="proj card card-hover group flex cursor-pointer flex-col overflow-hidden outline-none focus-visible:border-accent"
    >
      <MiniCover p={p} />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px]" style={{ color: INK }}>{p.kind}</p>
        <h4 className="mt-1.5 text-xl font-medium tracking-tight text-fg">{p.title}</h4>
        {p.tagline && <p className="mt-0.5 text-[13px] font-medium" style={{ color: INK }}>{p.tagline}</p>}
        <div className="mt-2"><Status p={p} /></div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-2">{p.gist}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.slice(0, 4).map((s) => <ToneTag key={s} color={INK}>{s}</ToneTag>)}</div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="whitespace-nowrap text-sm font-medium text-accent">Explore →</span>
          <span className="flex items-center gap-3 whitespace-nowrap text-sm" onClick={(e) => e.stopPropagation()}>
            {p.demo && <a href={p.demo} target="_blank" rel="noopener" className="text-muted hover:text-fg">Demo ↗</a>}
            <a href={p.github} target="_blank" rel="noopener" aria-label={`${p.title} on GitHub`} className="flex items-center gap-1.5 text-muted hover:text-fg"><GitHubIcon /> Code</a>
          </span>
        </div>
      </div>
    </article>
  )
}

function AllProjects() {
  return (
    <Modal wide color="var(--violet)" onClose={close}>
      <p className="eyebrow pr-16" style={{ color: 'var(--violet)' }}>All projects · {PROJECTS.length}</p>
      <h3 className="mt-2 pr-16 text-3xl font-medium tracking-tight text-fg">All the projects that I <Hl>built</Hl></h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-2">Open any project for the full case study: the problem, the architecture, the guardrails and where it stands.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => <Reveal key={p.slug} i={i}><MiniCard p={p} /></Reveal>)}
      </div>
    </Modal>
  )
}

function MoreCard() {
  const rest = PROJECTS.slice(MAIN)
  return (
    <button onClick={openAll}
      className="card card-hover group flex flex-col items-start gap-5 p-6 text-left lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
      <span>
        <span className="eyebrow" style={{ color: 'var(--violet)' }}>More projects</span>
        <span className="mt-1 block text-2xl font-medium tracking-tight text-fg">See all {PROJECTS.length} projects</span>
        <span className="mt-1 block text-sm text-muted">Including {rest.map((p) => p.title).join(', ')}.</span>
      </span>
      <span className="flex items-center gap-4">
        <span className="rounded-lg border border-line-2 bg-card px-4 py-2 text-sm font-medium text-fg transition-colors group-hover:bg-card-2">View all →</span>
      </span>
    </button>
  )
}

/* ---------- section ---------- */

export default function Projects() {
  const route = useProjectRoute()
  const current = PROJECTS.find((p) => p.slug === route)
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="02" title="Projects" hue="violet" intro={<><Hl>Agents that I built</Hl>, and the systems that keep them honest.</>} />
      <p className="-mt-6 mb-10 max-w-2xl text-fg-2">Each card gives the gist. Open a card for the full case study. It shows the problem, the architecture, the guardrails, screenshots of the product and an honest note on its status.</p>
      <div className="grid gap-5 lg:grid-cols-2">
        {PROJECTS.slice(0, MAIN).map((p, i) => (
          <Reveal key={p.slug} i={i % 2} className={i < 2 ? 'lg:col-span-2' : ''}><Card p={p} featured={i < 2} /></Reveal>
        ))}
        {PROJECTS.length > MAIN && <Reveal className="lg:col-span-2"><MoreCard /></Reveal>}
      </div>
      {route === ALL_PROJECTS && <AllProjects />}
      {current && <CaseStudy p={current} />}
    </section>
  )
}
