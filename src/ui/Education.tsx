import { useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { Hl, Modal, Rich, SectionHead, SubHead, tone, ToneTag } from './kit'

const ORG_HUE: Record<string, string> = { Anthropic: 'var(--amber)', 'Google Cloud': 'var(--sky)', Accenture: 'var(--violet)' }
const hueOf = (org: string) => ORG_HUE[org] ?? 'var(--accent)'

type Cert = (typeof P.certifications)[number]

export default function Education() {
  const [cert, setCert] = useState<Cert | null>(null)
  const byOrg = P.certifications.reduce<Record<string, number>>((m, c) => ({ ...m, [c.org]: (m[c.org] || 0) + 1 }), {})

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="05" title="Education" hue="sky" intro={<><Hl>IIT</Hl> foundations, and current credentials in <Hl>agentic AI</Hl>.</>} />

      {P.education.map((e) => (
        <article key={e.school} className="card edge tint relative overflow-hidden p-6 md:p-10" style={tone('var(--sky)', 'linear-gradient(90deg, var(--accent), var(--sky), var(--violet))')}>
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
            <div className="grid h-24 w-24 flex-none place-items-center rounded-2xl border border-line-2 bg-card-2 font-mono text-2xl font-semibold text-accent md:h-28 md:w-28">
              IIT
            </div>
            <div className="flex-1">
              <p className="eyebrow text-accent">{e.period}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl"><span className="grad">{e.degree}</span></h3>
              <p className="mt-1 text-xl font-medium text-sky">{e.field}</p>
              <p className="mt-4 text-lg font-medium text-fg">{e.school}</p>
              <p className="text-sm text-muted">{e.location}</p>
            </div>
            <dl className="grid flex-none grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-center md:w-64">
              <div className="bg-card p-4"><dt className="text-2xl font-semibold text-accent">B.Tech</dt><dd className="mt-1 text-xs text-muted">Degree</dd></div>
              <div className="bg-card p-4"><dt className="text-2xl font-semibold text-sky">2021</dt><dd className="mt-1 text-xs text-muted">Graduated</dd></div>
              <div className="col-span-2 bg-card p-4"><dt className="text-2xl font-semibold text-violet">{P.certifications.length}</dt><dd className="mt-1 text-xs text-muted">AI & cloud certifications</dd></div>
            </dl>
          </div>
        </article>
      ))}

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight text-fg"><Hl>Certifications</Hl></h3>
          <p className="mt-2 flex flex-wrap gap-2">{Object.entries(byOrg).map(([o, n]) => (
            <span key={o} className="rounded-full border px-2.5 py-0.5 text-xs font-medium" style={{ color: hueOf(o), borderColor: `color-mix(in srgb, ${hueOf(o)} 40%, transparent)` }}>{o} · {n}</span>
          ))}</p>
        </div>
        {P.links.credly && <a href={P.links.credly} target="_blank" rel="noopener" className="text-sm text-muted hover:text-fg">All badges on Credly ↗</a>}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {P.certifications.map((c) => (
          <li key={c.title}>
            <button onClick={() => setCert(c)} className="card card-hover edge tint flex h-full w-full flex-col p-4 text-left" style={tone(hueOf(c.org))}>
              <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: hueOf(c.org) }}>{c.org}</span>
              <span className="mt-1.5 text-sm font-semibold leading-snug text-fg">{c.title}</span>
              <span className="mt-auto pt-3 font-mono text-[11px] text-muted">{c.period}</span>
            </button>
          </li>
        ))}
      </ul>

      {cert && (
        <Modal color={hueOf(cert.org)} onClose={() => setCert(null)}>
          <p className="eyebrow pr-16" style={{ color: hueOf(cert.org) }}>Certification · {cert.org}</p>
          <h3 className="mt-2 pr-16 text-3xl font-semibold leading-tight tracking-tight"><span className="grad">{cert.title}</span></h3>
          <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
            {([[cert.org, 'Issuer', hueOf(cert.org)], [cert.period, 'Issued', 'var(--sky)'], [String(cert.skills.length), 'Skills', 'var(--violet)']] as const).map(([v, l, c]) => (
              <div key={l} className="card tint p-3" style={tone(c)}>
                <dt className="text-base font-semibold leading-tight md:text-lg" style={{ color: c }}>{v}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wider text-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <section className="mt-7">
            <SubHead color={hueOf(cert.org)}>What it covers</SubHead>
            <p className="mt-3 leading-relaxed text-fg-2"><Rich text={cert.about} color={hueOf(cert.org)} terms={cert.skills} /></p>
          </section>
          <section className="mt-7">
            <SubHead color="var(--violet)">Skills covered</SubHead>
            <div className="mt-3 flex flex-wrap gap-1.5">{cert.skills.map((k) => <ToneTag key={k} color={hueOf(cert.org)}>{k}</ToneTag>)}</div>
          </section>
          <a href={cert.url} target="_blank" rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-bg transition hover:brightness-110"
            style={{ background: hueOf(cert.org) }}>Verify on Credly ↗</a>
        </Modal>
      )}
    </section>
  )
}
