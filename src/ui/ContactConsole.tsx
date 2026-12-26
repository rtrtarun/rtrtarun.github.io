import { useState } from 'react'
import { PORTFOLIO as P } from '../content'
import { asset } from '../lib/asset'
import { BadgeIcon, DocumentIcon, GitHubIcon, Hl, LinkedInIcon, SectionHead, tone } from './kit'

const field = 'w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-fg outline-none transition placeholder:text-muted/60 focus:border-accent'
const label = 'mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted'

/**
 * Contact form: honeypot field, posts to the Google Apps Script web app in contact.formUrl,
 * which stores the message in a Google Sheet and emails it (integrations/google-apps-script/Code.gs).
 * With no URL set it falls back to the visitor's mail app.
 */
export default function Contact() {
  const [status, setStatus] = useState<{ msg: string; bad?: boolean }>({ msg: '' })
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (f.get('website')) return // honeypot
    if (!form.checkValidity()) { setStatus({ msg: 'Fill every required field with valid details.', bad: true }); form.reportValidity(); return }

    if (!P.contact.formUrl) {
      const body = `Name: ${f.get('firstName')} ${f.get('lastName')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nReason: ${f.get('reason')}\n\n${f.get('message')}`
      location.href = `mailto:${P.links.email}?subject=${encodeURIComponent('Portfolio enquiry: ' + f.get('reason'))}&body=${encodeURIComponent(body)}`
      return
    }
    setBusy(true); setStatus({ msg: 'Sending…' })
    try {
      // A form-encoded POST is a "simple" request (no preflight); Apps Script's reply allows any origin, so it can be read.
      const res = await fetch(P.contact.formUrl, { method: 'POST', body: new URLSearchParams(f as unknown as Record<string, string>) })
      const reply = (await res.text()).trim()
      if (reply === 'ok') { form.reset(); setStatus({ msg: 'Message sent. Thank you, I will get back to you soon.' }) }
      else if (reply === 'limited') setStatus({ msg: `Too many messages in the last hour. Please try later or email ${P.links.email}.`, bad: true })
      else if (reply === 'invalid') setStatus({ msg: 'Some details look wrong. Check your email and phone number.', bad: true })
      else throw new Error(reply)
    } catch {
      setStatus({ msg: `Sending failed. Please email me at ${P.links.email}.`, bad: true })
    }
    setBusy(false)
  }

  const links: [string, string, React.ReactNode, string][] = [
    ['GitHub', P.links.github, <GitHubIcon />, 'var(--fg)'],
    ['LinkedIn', P.links.linkedin, <LinkedInIcon />, '#0a66c2'],
    ['Credly', P.links.credly, <BadgeIcon />, '#ff6b00'],
    ['Resume', asset(P.resumeUrl), <DocumentIcon />, 'var(--accent)'],
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHead index="05" title="Contact" hue="pink" intro={<>Building agents that need to be <Hl>trusted</Hl>? Let's talk.</>} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="card edge tint flex flex-col p-6" style={tone('var(--pink)')}>
          <p className="text-fg-2">Hiring, a project, or just want to compare notes on agents, evals and MCP. My inbox is open.</p>
          <a href={`mailto:${P.links.email}`} className="mt-5 break-all text-lg font-semibold text-pink hover:underline">{P.links.email}</a>
          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex justify-between border-b border-line pb-3"><dt className="text-muted">Role</dt><dd className="font-semibold text-violet">{P.contact.role}</dd></div>
            <div className="flex justify-between border-b border-line pb-3"><dt className="text-muted">Location</dt><dd className="font-semibold text-sky">{P.contact.location}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Open to opportunities</dt><dd className={`font-semibold ${P.contact.openToWork ? 'text-accent' : 'text-fg'}`}>{P.contact.openToWork ? 'Yes' : 'No'}</dd></div>
          </dl>
          <div className="mt-auto grid grid-cols-2 gap-2 pt-8">
            {links.filter(([, u]) => u).map(([l, u, icon, c]) => (
              <a key={l} href={u} target="_blank" rel="noopener" aria-label={`${l} (opens in a new tab)`}
                className="group inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-fg-2 transition hover:border-line-2 hover:text-fg">
                <span className="flex" style={{ color: c }}>{icon}</span>{l}<span className="ml-auto text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            ))}
            {P.bookCallUrl && <a href={P.bookCallUrl} target="_blank" rel="noopener" className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-accent-ink">Book a call</a>}
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="card edge tint space-y-4 p-6" style={tone('var(--violet)')}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className={label} htmlFor="fn">First name</label><input id="fn" name="firstName" required maxLength={60} className={field} /></div>
            <div><label className={label} htmlFor="ln">Last name</label><input id="ln" name="lastName" required maxLength={60} className={field} /></div>
            <div><label className={label} htmlFor="em">Email</label><input id="em" name="email" type="email" required maxLength={120} className={field} /></div>
            <div><label className={label} htmlFor="ph">Phone</label><input id="ph" name="phone" type="tel" required maxLength={30} pattern="[0-9+()\- ]{6,}" className={field} /></div>
          </div>
          <div>
            <label className={label} htmlFor="rs">Reason</label>
            <select id="rs" name="reason" required defaultValue="" className={field}>
              <option value="" disabled>Choose a reason…</option>
              {P.contact.reasons.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div><label className={label} htmlFor="ms">Message</label><textarea id="ms" name="message" required rows={5} maxLength={2000} className={field} /></div>
          {/* honeypot: hidden from humans, bots fill it */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
          <div className="flex flex-wrap items-center gap-4">
            <button disabled={busy} className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition hover:brightness-110 disabled:opacity-50">
              {busy ? 'Sending…' : 'Send message →'}
            </button>
            <p role="status" className={`text-sm ${status.bad ? 'text-red-400' : 'text-accent'}`}>{status.msg}</p>
          </div>
        </form>
      </div>
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} {P.name}</span>
        <span>Built with React, TypeScript and Tailwind CSS.</span>
      </footer>
    </section>
  )
}
