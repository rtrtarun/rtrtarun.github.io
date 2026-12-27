import { Reveal } from '../lib/motion'
import { Bullet, ButtonLink, Hl, SectionHead } from './kit'

const PLANS = [
  {
    name: 'Starter',
    title: 'Docs Assistant',
    color: 'var(--accent)',
    price: 'from ₹8,000 or $300 a month',
    points: ['One assistant that answers from your documents', 'Monitoring and error alerts', '2 content updates a month', 'Monthly quality report'],
  },
  {
    name: 'Growth',
    title: 'Workflow Agent',
    color: 'var(--sky)',
    price: 'from ₹20,000 or $750 a month',
    points: ['Everything in Starter', 'One automated workflow, with your approval on risky steps', 'Tests run before every change', 'Monthly review call'],
  },
  {
    name: 'Partner',
    title: 'Agent Ops',
    color: 'var(--violet)',
    price: 'from ₹45,000 or $1,500 a month',
    points: ['Several agents and integrations, with MCP servers', 'Tracing dashboard', 'Priority response in one business day', 'Quarterly roadmap'],
  },
]

const WHY = [
  ['Tested before every change', 'each assistant has its own test suite, and you get a monthly quality report.'],
  ['You can see what it did', 'we trace each answer, so we can see why it said what it said.'],
  ['A person approves anything risky', 'refunds, emails to customers or data changes wait for your OK.'],
]

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="05" title="Services" hue="amber" intro={<>AI assistants for small businesses that you <Hl>can trust</Hl>.</>} />
      <p className="max-w-3xl text-lg leading-relaxed text-fg-2">
        I build AI assistants that answer questions from your customers and your team with your own documents. An assistant can also do a
        repetitive task for you, for example sort support tickets or write draft replies. Then I operate the assistants for you each month, so they stay accurate.
      </p>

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
