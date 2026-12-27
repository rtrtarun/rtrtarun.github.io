import { useEffect, useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { asset } from '../lib/asset'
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
const STYLE: Record<Kind, [string, string]> = {
  plan: ['PLAN', 'text-violet'],
  tool: ['TOOL', 'text-accent'],
  obs: ['OBS ', 'text-muted'],
  guard: ['GUARD', 'text-fg-2'],
  done: ['DONE', 'text-accent'],
}

function AgentRun() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? STEPS.length : FIRST)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setN((x) => (x > STEPS.length + 4 ? FIRST : x + 1)), 850)
    return () => clearTimeout(t)
  }, [n, reduce])
  const shown = Math.min(n, STEPS.length)
  const running = shown < STEPS.length
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-card-2 px-4 py-2.5">
        <span className="font-mono text-[11px] text-muted">agent.run · trace_7f3a</span>
        <span className={`font-mono text-[11px] ${running ? 'text-muted' : 'text-accent'}`}>{running ? 'running' : 'complete'}</span>
      </div>
      <ol className="min-h-[290px] space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed">
        {STEPS.slice(0, shown).map((s, i) => (
          <li key={i} className="rise flex gap-3">
            <span className="tabular w-6 flex-none text-right text-muted/60">{i + 1}</span>
            <span className={`w-12 flex-none font-medium ${STYLE[s.k][1]}`}>{STYLE[s.k][0]}</span>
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
      <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line px-5 py-3 font-mono text-[11px] text-muted">
        <span>steps {shown}/{STEPS.length}</span><span>retries 0</span><span>human-in-the-loop on</span>
      </div>
    </div>
  )
}

export default function Hero() {
  const clients = new Set(P.experience.map((r) => r.client)).size
  const stats: [string, string][] = [
    ['5+ yrs', 'building backends & AI systems'],
    [String(P.projects.length), 'public builds on GitHub'],
    [String(P.certifications.length), 'AI & cloud certifications'],
    [String(clients), 'enterprise client engagements'],
  ]
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {P.contact.openToWork && (
            <p className="mb-6 text-sm text-muted">Open to opportunities · {P.contact.location}</p>
          )}
          <div className="flex items-center gap-4">
            <img src={asset(P.photo)} alt={`Portrait of ${P.name}`} className="h-16 w-16 rounded-full object-cover object-top border border-line" />
            <div>
              <p className="text-lg font-medium text-fg">{P.name}</p>
              <p className="font-mono text-xs text-muted">IIT Bhubaneswar · Accenture</p>
            </div>
          </div>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-tight text-fg sm:text-6xl md:text-7xl">
            Agentic AI<br />
            Engineer
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2"><Emph text={P.tagline} terms={['safe to put in production', 'deterministic cores', 'narrow tool surfaces', 'evals', 'observability', 'people in the loop']} /></p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" primary newTab={false}>See the projects →</ButtonLink>
            <ButtonLink href="#services" newTab={false}>Services &amp; pricing</ButtonLink>
            <span className="flex gap-2">
              <ButtonLink href={P.links.github} label="GitHub (opens in a new tab)"><GitHubIcon /></ButtonLink>
              <ButtonLink href={P.links.linkedin} label="LinkedIn (opens in a new tab)"><LinkedInIcon /></ButtonLink>
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted">
            {P.keywords.slice(0, 8).map((k) => <span key={k}>{k}</span>)}
          </div>
        </div>
        <AgentRun />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-line md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <div key={l} className={`bg-card p-5 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <dt className="tabular text-4xl font-semibold tracking-tight text-fg">{v}</dt>
              <dd className="mt-1 text-sm text-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
