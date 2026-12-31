import { Reveal } from '../lib/motion'
import { Bullet, ButtonLink, Hl, SectionHead } from './kit'
import { SERVICES } from '../services'

const PLANS = SERVICES.plans
const WHY = SERVICES.why

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="05" title="Services" hue="amber" intro={<>AI assistants for small businesses that you <Hl>can trust</Hl>.</>} />
      <p className="max-w-3xl text-lg leading-relaxed text-fg-2">{SERVICES.intro}</p>

      <ul className="mt-10 grid gap-3 md:grid-cols-3">
        {WHY.map(([lead, rest], i) => (
          <Reveal as="li" key={lead} i={i} className="card p-5">
            <strong className="font-medium text-fg">{lead}</strong>
            <span className="text-fg-2">: {rest}</span>
          </Reveal>
        ))}
      </ul>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} i={i}>
          <article className="card flex h-full flex-col p-6">
            <p className="font-mono text-[11px] text-muted">{p.name}</p>
            <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-fg">{p.title}</h3>
            <p className="mt-1 text-sm text-muted">{p.price}</p>
            <ul className="mt-5 space-y-2 text-sm text-fg-2">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2"><Bullet /><span>{pt}</span></li>
              ))}
            </ul>
          </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-card p-6 md:flex-row md:items-center">
        <p className="max-w-2xl text-fg-2">
          <strong className="font-medium text-fg">Every plan starts with a 2-week pilot at a fixed price.</strong>{' '}
          Write to me below and choose "Project or freelance work".
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="./support-demo/" newTab={false}>Try the live demo assistant</ButtonLink>
          <ButtonLink href="#contact" primary newTab={false}>Start with a pilot →</ButtonLink>
        </div>
      </div>
    </section>
  )
}
