import { useEffect, useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { asset } from '../lib/asset'
import { CountUp, Reveal } from '../lib/motion'
import { ButtonLink, Emph, GitHubIcon, LinkedInIcon } from './kit'

type Kind = 'plan' | 'tool' | 'obs' | 'guard' | 'done'
const STEPS: { k: Kind; text: string }[] = [
  { k: 'plan', text: 'find an engineer who ships production-grade agents' },
  { k: 'tool', text: 'github.search(owner="rtrtarun", topic="agents")' },
  { k: 'obs', text: `${P.projects.length} projects · AgentPulse · Taskify · Jeevora …` },
  { k: 'tool', text: 'evals.run(suite="production-readiness")' },
  { k: 'obs', text: 'tool registry ✓  human approval ✓  traces ✓  evals ✓' },
  { k: 'guard', text: 'critical path is deterministic · model never writes state' },
  { k: 'done', text: 'recommendation: talk to Tarun' },
]
/** The trace opens with its first steps already on screen, so the box never looks empty. */
const FIRST = 3
/** Each step type has one colour, and it means the same thing wherever a trace or flow appears. */
const STYLE: Record<Kind, [string, string]> = {
  plan: ['PLAN', 'var(--sig-plan)'],
  tool: ['TOOL', 'var(--accent)'],
  obs: ['OBS', 'var(--muted)'],
  guard: ['GUARD', 'var(--sig-guard)'],
  done: ['DONE', 'var(--accent)'],
}

function AgentRun() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? STEPS.length : FIRST)
  useEffect(() => {
    // Plays once and holds on the result; a looping trace would read as decoration.
    if (reduce || n >= STEPS.length) return
    const t = setTimeout(() => setN((x) => x + 1), 850)
    return () => clearTimeout(t)
  }, [n, reduce])
  const shown = Math.min(n, STEPS.length)
  const running = shown < STEPS.length
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-card-2 px-4 py-2.5">
        <span className="font-mono text-[11px] text-muted">agent.run · trace_7f3a</span>
        <span className={`flex items-center gap-1.5 font-mono text-[11px] ${running ? 'text-fg-2' : 'text-accent'}`}>
          {/* The only pulsing thing on the page, and only while the run is actually live. */}
          <i className={`h-1.5 w-1.5 rounded-full ${running ? 'animate-pulse bg-[var(--sig-guard)]' : 'bg-accent'}`} />
          {running ? 'running' : 'complete'}
        </span>
      </div>
      <ol className="min-h-[290px] space-y-2.5 p-5 font-mono text-xs leading-relaxed">
        {STEPS.slice(0, shown).map((s, i) => (
          <li key={i} className="rise flex gap-3">
            <span className="tabular w-6 flex-none text-right text-muted/60">{i + 1}</span>
            <span className="w-12 flex-none font-medium" style={{ color: STYLE[s.k][1] }}>{STYLE[s.k][0]}</span>
            <span className={s.k === 'done' ? 'text-fg' : 'text-fg-2'}>{s.text}</span>
          </li>
        ))}
        {running && (
          <li className="flex gap-3">
            <span className="tabular w-6 flex-none text-right text-muted/60">{shown + 1}</span>
            <span className="caret text-muted">thinking</span>
          </li>
        )}
      </ol>
      <div className="h-px bg-line">
        <i className="block h-px origin-left bg-accent transition-transform duration-700 ease-[var(--ease)]" style={{ transform: `scaleX(${shown / STEPS.length})` }} />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3 font-mono text-[11px] text-muted">
        <span className="tabular">steps {shown}/{STEPS.length}</span><span>retries 0</span><span>human-in-the-loop on</span>
        {!running && !reduce && (
          <button onClick={() => setN(FIRST)} className="ml-auto rounded-md px-2 py-1 text-fg-2 transition-colors hover:bg-card-2 hover:text-fg">Run again</button>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const clients = new Set(P.experience.map((r) => r.client)).size
  const stats: [string, string][] = [
    ['5+ yrs', 'in backend and AI systems'],
    [String(P.projects.length), 'public builds on GitHub'],
    [String(P.certifications.length), 'AI & cloud certifications'],
    [String(clients), 'enterprise client engagements'],
  ]
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {P.contact.openToWork && (
            <Reveal><p className="mb-6 flex items-center gap-2 text-sm text-muted"><i className="h-1.5 w-1.5 rounded-full bg-accent" />Open to opportunities · {P.contact.location}</p></Reveal>
          )}
          <Reveal i={1} className="flex items-center gap-4">
            <img src={asset(P.photo)} alt={`Portrait of ${P.name}`} className="h-16 w-16 rounded-full object-cover object-top border border-line" />
            <div>
              <p className="text-lg font-medium text-fg">{P.name}</p>
              <p className="font-mono text-xs text-muted">IIT Bhubaneswar · Accenture</p>
            </div>
            <span className="ml-auto flex gap-1 self-start text-muted sm:ml-4">
              <a href={P.links.github} target="_blank" rel="noopener" aria-label="GitHub (opens in a new tab)" className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-card-2 hover:text-fg"><GitHubIcon /></a>
              <a href={P.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn (opens in a new tab)" className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-card-2 hover:text-fg"><LinkedInIcon /></a>
            </span>
          </Reveal>
          <Reveal i={2}>
          <h1 className="mt-7 text-5xl font-medium leading-[1.04] tracking-tight text-fg sm:text-6xl md:text-7xl">
            Agentic AI<br />
            Engineer
          </h1>
          </Reveal>
          <Reveal i={3}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2"><Emph text={P.tagline} terms={['safe to use in production', 'deterministic cores', 'narrow tool surfaces', 'evals', 'observability', 'a person in the loop']} /></p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" primary newTab={false}>See the projects →</ButtonLink>
            <ButtonLink href="#services" newTab={false}>Services &amp; pricing</ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted">
            {P.keywords.slice(0, 8).map((k) => <span key={k}>{k}</span>)}
          </div>
          </Reveal>
        </div>
        <Reveal i={2}><AgentRun /></Reveal>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-line md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <div key={l} className={`bg-card p-5 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <dt className="tabular text-4xl font-medium tracking-tight text-fg"><CountUp value={v} /></dt>
              <dd className="mt-1 text-sm text-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
