import { useMemo, useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { Emph, Hl, Lead, Modal, Rich, SectionHead, SubHead, tone, ToneTag } from './kit'

// Terms worth catching the eye in the About text.
const ROLE_HUES = ['var(--accent)', 'var(--sky)', 'var(--violet)']
const KEY = ['5+ years', 'agentic systems', 'RAG', 'LLM platforms', 'agent evaluation platform', 'internal agents platform', 'DB-Agent', 'own end to end', 'reliability, evaluation and developer efficiency', 'IIT Bhubaneswar']

type Role = (typeof P.experience)[number]
type Item = Role['items'][number]
const STORY_HUES = ['var(--sky)', 'var(--violet)', 'var(--amber)', 'var(--pink)', 'var(--teal)', 'var(--accent)']

function WorkDetail({ item, role, color }: { item: Item; role: Role; color: string }) {
  const story = item.story as unknown as { h: string; t: string }[] | undefined
  const details = item.details as unknown as string[]
  const arch = (item as { architecture?: { steps: string[]; note?: string } }).architecture
  return (
    <>
      <p className="eyebrow pr-16" style={{ color }}>{[role.org, role.client, role.period].filter(Boolean).join(' · ')}</p>
      <h3 className="mt-2 pr-16 text-3xl font-semibold tracking-tight"><span className="grad">{item.title}</span></h3>
      <p className="mt-3 text-[15px] leading-relaxed"><strong className="font-semibold text-fg"><Rich text={item.summary} color={color} /></strong></p>
      <div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((t) => <ToneTag key={t} color={color}>{t}</ToneTag>)}</div>

      {item.highlights.length > 0 && (
        <section className="mt-7">
          <SubHead color={color}>Key contributions</SubHead>
          <ul className="mt-3 space-y-2.5 rounded-xl border p-4 text-sm leading-relaxed text-fg-2"
            style={{ borderColor: `color-mix(in srgb, ${color} 30%, transparent)`, background: `color-mix(in srgb, ${color} 6%, transparent)` }}>
            {item.highlights.map((h) => <li key={h} className="flex gap-2.5"><span className="flex-none" style={{ color }}>▸</span><span><Lead text={h} color={color} terms={item.tags} /></span></li>)}
          </ul>
        </section>
      )}

      {arch && (
        <section className="mt-7">
          <SubHead color="var(--sky)">How it fits together</SubHead>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {arch.steps.map((st, i) => (
              <span key={st} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-sky">→</span>}
                <span className="rounded-md border px-2.5 py-1 text-xs text-fg-2" style={{ borderColor: 'color-mix(in srgb, var(--sky) 35%, transparent)', background: 'color-mix(in srgb, var(--sky) 8%, transparent)' }}>{st}</span>
              </span>
            ))}
          </div>
          {arch.note && <p className="mt-2 text-sm italic text-muted">{arch.note}</p>}
        </section>
      )}

      {story && story.length > 0 && (
        <section className="mt-7">
          <SubHead color="var(--violet)">The story</SubHead>
          <div className="mt-3 grid gap-3">
            {story.map((st, i) => {
              const c = STORY_HUES[i % STORY_HUES.length]
              return (
                <div key={st.h} className="card edge tint p-4" style={tone(c)}>
                  <SubHead color={c} small>{st.h}</SubHead>
                  <p className="mt-2 text-sm leading-relaxed text-fg-2"><Rich text={st.t} color={c} /></p>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {details.length > 0 && (
        <section className="mt-7">
          <SubHead color="var(--amber)">Details</SubHead>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg-2">
            {details.map((d) => <li key={d} className="flex gap-2.5"><span className="flex-none text-amber">◆</span><span><Rich text={d} color="var(--amber)" /></span></li>)}
          </ul>
        </section>
      )}
    </>
  )
}

function Focus({ title, intro, points, color, label }: { title: string; intro: string; points: string[]; color: string; label: string }) {
  return (
    <div className="card edge tint p-6" style={tone(color)}>
      <p className="eyebrow" style={{ color }}>{label}</p>
      <h3 className="mt-1 text-xl font-semibold text-fg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-2">{intro}</p>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
        {points.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-0.5" style={{ color }}>◆</span><span><Lead text={p} color={color} /></span></li>)}
      </ul>
    </div>
  )
}

export default function Experience() {
  const [open, setOpen] = useState<{ item: Item; role: Role; color: string } | null>(null)
  const [tag, setTag] = useState<string | null>(null)
  const [more, setMore] = useState(false)
  const topTags = useMemo(() => {
    const counts: Record<string, number> = {}
    P.experience.forEach((r) => r.items.forEach((i) => i.tags.forEach((t) => { counts[t] = (counts[t] || 0) + 1 })))
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 10)
  }, [])

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="03" title="Experience" hue="accent" intro={<>Building <Hl>production AI agents</Hl> today: platforms, evals, MCP and RAG.</>} />
      <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-fg-2">
        {P.about.slice(0, more ? undefined : 1).map((a) => <p key={a}><Emph text={a} terms={KEY} /></p>)}
        {P.about.length > 1 && (
          <button onClick={() => setMore((m) => !m)} aria-expanded={more} className="text-sm font-medium text-accent hover:underline">
            {more ? 'Show less' : 'Read more about me'}
          </button>
        )}
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Focus {...P.aiHighlight} color="var(--accent)" label="Now" />
        <Focus {...P.devHighlight} color="var(--sky)" label="Foundation" />
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-3xl font-semibold tracking-tight text-fg">Work <Hl>history</Hl></h3>
        <p className="text-sm text-muted">Open any piece of work for the full story.</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {[null, ...topTags].map((t) => (
          <button key={t ?? 'all'} onClick={() => setTag(t === tag ? null : t)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${(t ?? null) === tag ? 'border-accent bg-accent text-accent-ink' : 'border-line text-muted hover:border-line-2 hover:text-fg'}`}>
            {t ?? 'All'}
          </button>
        ))}
      </div>

      <ol className="relative mt-8 pl-6 md:pl-8">
        <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px" style={{ background: 'linear-gradient(var(--accent), var(--sky), var(--violet))' }} />
        {P.experience.map((role, ri) => {
          const color = ROLE_HUES[ri % ROLE_HUES.length]
          const items = role.items.filter((it) => !tag || it.tags.includes(tag))
          if (!items.length) return null
          return (
            <li key={role.title + role.period} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[30px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-bg md:-left-[38px]" style={{ background: color, boxShadow: `0 0 0 4px color-mix(in srgb, ${color} 25%, transparent)` }} />
              <p className="font-mono text-xs font-medium" style={{ color }}>{role.period}</p>
              <h4 className="mt-1 text-2xl font-semibold text-fg">{role.title} <span className="font-normal text-muted">· {role.org}</span></h4>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-violet">{[role.client, role.team].filter(Boolean).join(' · ')}</p>
              <p className="mt-2 max-w-3xl text-sm text-fg-2">{role.summary}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((it) => (
                  <button key={it.title} onClick={() => setOpen({ item: it, role, color })}
                    className="card card-hover edge tint group p-4 text-left" style={tone(color)}>
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold text-fg">{it.title}<span className="text-muted transition group-hover:translate-x-0.5 " style={{ color }}>→</span></span>
                    <span className="mt-1.5 line-clamp-2 block text-xs leading-relaxed text-muted">{it.summary}</span>
                  </button>
                ))}
              </div>
            </li>
          )
        })}
      </ol>
      {open && <Modal color={open.color} onClose={() => setOpen(null)}><WorkDetail {...open} /></Modal>}
    </section>
  )
}
