import { useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { Hl, Modal, Rich, SectionHead, SubHead, tone } from './kit'

const GROUP_HUES = ['var(--sky)', 'var(--violet)', 'var(--amber)', 'var(--pink)', 'var(--teal)', 'var(--sky)', 'var(--violet)', 'var(--amber)']

const INFO = P.skillInfo as Record<string, { what: string; like: string }>

// AI first: it is the focus of the page.
const ORDER = ['AI', ...Object.keys(P.skills).filter((k) => k !== 'AI')]

// The last card stretches over the columns left empty in its row (2 columns at md, 3 at lg).
const REST = ORDER.length - 1
const LAST_SPAN = [REST % 2 === 1 ? 'md:col-span-2' : '', ['', 'lg:col-span-3', 'lg:col-span-2'][REST % 3]].join(' ')

export default function Skills() {
  const [sel, setSel] = useState<{ name: string; hue: string; group: string } | null>(null)
  const info = sel ? INFO[sel.name] : null
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="04" title="Skills" hue="amber" intro={<>The stack, from <Hl>model</Hl> to <Hl>metal</Hl>.</>} />
      <p className="-mt-6 mb-10 max-w-2xl text-fg-2">Skills marked with a dot explain themselves in plain English. Click one.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ORDER.map((group, gi) => {
          const hue = group === 'AI' ? 'var(--accent)' : GROUP_HUES[(gi - 1) % GROUP_HUES.length]
          const list = (P.skills as Record<string, string[]>)[group]
          return (
            <div key={group} className={`card edge tint p-5 ${group === 'AI' ? 'md:col-span-2 lg:col-span-3' : gi === ORDER.length - 1 ? LAST_SPAN : ''}`} style={tone(hue)}>
              <h3 className="eyebrow flex items-center gap-2 font-semibold" style={{ color: hue }}><i className="h-2 w-2 rounded-full" style={{ background: hue }} />{group === 'AI' ? 'AI & agents' : group}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {list.map((s) => {
                  const has = s in INFO
                  return has ? (
                    <button key={s} onClick={() => setSel({ name: s, hue, group: group === 'AI' ? 'AI & agents' : group })}
                      className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[13px] font-medium transition hover:-translate-y-0.5"
                      style={{ color: hue, borderColor: `color-mix(in srgb, ${hue} 45%, transparent)`, background: `color-mix(in srgb, ${hue} 10%, transparent)` }}>
                      <i className="h-1.5 w-1.5 rounded-full" style={{ background: hue }} />{s}
                    </button>
                  ) : (
                    <span key={s} className="rounded-md border px-2.5 py-1 text-[13px] text-fg-2" style={{ borderColor: `color-mix(in srgb, ${hue} 20%, var(--line))` }}>{s}</span>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {sel && info && (
        <Modal color={sel.hue} onClose={() => setSel(null)}>
          <p className="eyebrow pr-16" style={{ color: sel.hue }}>Skill · {sel.group}</p>
          <h3 className="mt-2 pr-16 text-3xl font-semibold tracking-tight"><span className="grad">{sel.name}</span></h3>
          <div className="mt-6 grid gap-3">
            <div className="card edge tint p-5" style={tone(sel.hue)}>
              <SubHead color={sel.hue} small>What it is</SubHead>
              <p className="mt-2 leading-relaxed text-fg-2"><Rich text={info.what} color={sel.hue} /></p>
            </div>
            <div className="card edge tint p-5" style={tone(sel.hue === 'var(--violet)' ? 'var(--sky)' : 'var(--violet)')}>
              <SubHead color={sel.hue === 'var(--violet)' ? 'var(--sky)' : 'var(--violet)'} small>Think of it like this</SubHead>
              <p className="mt-2 leading-relaxed text-fg-2"><Rich text={info.like} color={sel.hue === 'var(--violet)' ? 'var(--sky)' : 'var(--violet)'} /></p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
