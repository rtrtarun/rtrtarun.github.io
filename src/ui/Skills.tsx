import { useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { PROJECTS, type Project } from '../projects'
import { Reveal } from '../lib/motion'
import { PROJECTS_FOR, SKILLS_OF } from '../lib/skillmap'
import { Hl, Modal, Rich, SectionHead, SubHead } from './kit'

/** Category dots: one colour per skill group, so a group is easy to find again. AI keeps the accent. */
const GROUP_HUES = ['var(--dot-1)', 'var(--dot-2)', 'var(--dot-3)', 'var(--dot-4)', 'var(--dot-5)']

const INFO = P.skillInfo as Record<string, { what: string; like: string }>

// AI first: it is the focus of the page.
const ORDER = ['AI', ...Object.keys(P.skills).filter((k) => k !== 'AI')]

// The last card stretches over the columns left empty in its row (2 columns at md, 3 at lg).
const REST = ORDER.length - 1
const LAST_SPAN = [REST % 2 === 1 ? 'md:col-span-2' : '', ['', 'lg:col-span-3', 'lg:col-span-2'][REST % 3]].join(' ')

const groupName = (g: string) => (g === 'AI' ? 'AI & agents' : g)
const openProject = (slug: string) => { window.location.hash = `#/projects/${slug}` }

/** Pick a project to see which of the skills below it uses. */
function ProjectPicker({ picked, onPick }: { picked: Project | null; onPick: (p: Project | null) => void }) {
  const chip = 'inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors'
  return (
    <div className="mb-8">
      <p className="mb-3 text-sm text-muted">Show the skills behind a project</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by project">
        <button onClick={() => onPick(null)} aria-pressed={!picked}
          className={`${chip} ${!picked ? 'border-line-2 bg-card-2 text-fg' : 'border-line text-muted hover:text-fg'}`}>
          All skills
        </button>
        {PROJECTS.map((p) => {
          const on = picked?.slug === p.slug
          return (
            <button key={p.slug} onClick={() => onPick(on ? null : p)} aria-pressed={on}
              className={`${chip} ${on ? 'text-fg' : 'border-line text-fg-2 hover:border-line-2 hover:text-fg'}`}
              style={on ? { borderColor: `color-mix(in srgb, ${p.accent} 55%, var(--line))`, background: `color-mix(in srgb, ${p.accent} 12%, var(--card))` } : undefined}>
              <i className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />{p.title}
            </button>
          )
        })}
      </div>
      {picked && (
        <p className="rise mt-4 text-sm text-fg-2">
          The skills {picked.title} uses are highlighted in its colour.{' '}
          <button onClick={() => openProject(picked.slug)} className="font-medium hover:underline" style={{ color: 'var(--pa-ink)' }}>Open the case study →</button>
        </p>
      )}
    </div>
  )
}

export default function Skills() {
  const [sel, setSel] = useState<{ name: string; hue: string; group: string } | null>(null)
  const [picked, setPicked] = useState<Project | null>(null)
  const info = sel ? INFO[sel.name] : null
  const used = sel ? PROJECTS_FOR.get(sel.name) ?? [] : []
  const inPicked = picked ? SKILLS_OF.get(picked.slug)! : null
  return (
    <section id="skills" className="proj mx-auto max-w-6xl px-5 py-24 md:px-8"
      style={picked ? ({ ['--pa' as string]: picked.accent }) as React.CSSProperties : undefined}>
      <SectionHead index="04" title="Skills" hue="amber" intro={<>The stack, from <Hl>model</Hl> to <Hl>metal</Hl>.</>} />
      <p className="-mt-6 mb-8 max-w-2xl text-fg-2">
        Click a skill for what it is, in plain English, and which projects use it.
      </p>
      <ProjectPicker picked={picked} onPick={setPicked} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ORDER.map((group, gi) => {
          const hue = group === 'AI' ? 'var(--accent)' : GROUP_HUES[(gi - 1) % GROUP_HUES.length]
          const list = (P.skills as Record<string, string[]>)[group]
          return (
            <Reveal key={group} i={gi} className={`card p-5 ${group === 'AI' ? 'md:col-span-2 lg:col-span-3' : gi === ORDER.length - 1 ? LAST_SPAN : ''}`}>
              <h3 className="eyebrow flex items-center gap-2 text-fg-2"><i className="h-2 w-2 rounded-full" style={{ background: hue }} />{groupName(group)}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {list.map((s) => {
                  const n = PROJECTS_FOR.get(s)?.length ?? 0
                  const lit = inPicked?.has(s)
                  const dim = inPicked && !lit
                  const base = `inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[13px] transition-[color,background-color,border-color,opacity] duration-200 ${dim ? 'opacity-25' : ''}`
                  const litStyle = lit ? { borderColor: 'color-mix(in srgb, var(--pa) 80%, transparent)', background: 'color-mix(in srgb, var(--pa) 24%, var(--card))', color: 'var(--fg)' } : undefined
                  const mark = lit && <i aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pa)' }} />
                  return s in INFO || n > 0 ? (
                    <button key={s} onClick={() => setSel({ name: s, hue, group: groupName(group) })} style={litStyle}
                      className={`${base} border-line-2 bg-card-2 font-medium text-fg hover:border-fg/30`}>
                      {mark}{s}
                    </button>
                  ) : (
                    <span key={s} style={litStyle} className={`${base} border-line text-fg-2`}>{mark}{s}</span>
                  )
                })}
              </div>
            </Reveal>
          )
        })}
      </div>

      {sel && (
        <Modal onClose={() => setSel(null)}>
          <p className="eyebrow flex items-center gap-2 pr-16"><i className="h-2 w-2 rounded-full" style={{ background: sel.hue }} />Skill · {sel.group}</p>
          <h3 className="mt-2 pr-16 text-3xl font-medium tracking-tight text-fg">{sel.name}</h3>
          <div className="mt-6 grid gap-3">
            {info && (
              <>
                <div className="card p-5">
                  <SubHead small>What it is</SubHead>
                  <p className="mt-2 leading-relaxed text-fg-2"><Rich text={info.what} /></p>
                </div>
                <div className="card p-5">
                  <SubHead small>Think of it like this</SubHead>
                  <p className="mt-2 leading-relaxed text-fg-2"><Rich text={info.like} /></p>
                </div>
              </>
            )}
            <div className="card p-5">
              <SubHead small>Used in</SubHead>
              {used.length ? (
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {used.map((p) => (
                    <li key={p.slug}>
                      <button onClick={() => { setSel(null); openProject(p.slug) }}
                        className="group flex w-full items-start gap-3 rounded-lg border border-line bg-card-2 p-3 text-left transition-colors hover:border-line-2">
                        <i className="mt-1.5 h-2 w-2 flex-none rounded-full" style={{ background: p.accent }} />
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 text-sm font-medium text-fg">{p.title}<span className="text-muted transition-transform group-hover:translate-x-0.5">→</span></span>
                          <span className="mt-0.5 block truncate text-xs text-muted">{p.kind}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted">Not in one of my public projects yet.</p>
              )}
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
