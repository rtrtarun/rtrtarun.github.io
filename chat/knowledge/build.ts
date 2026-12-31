// Builds the chat assistant's knowledge base from the site's own content.
// The assistant can only use what the portfolio already shows in public.
//
//   npm run chat:knowledge          writes chat/worker/src/knowledge.json
//   npm run chat:knowledge -- --check   fails if knowledge.json is out of date (used in CI)
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { PORTFOLIO as P } from '../../src/content.ts'
import { SERVICES } from '../../src/services.ts'

export interface Chunk { id: string; title: string; url: string; text: string }

const SITE = 'https://rtrtarun.github.io/'
const OUT = fileURLToPath(new URL('../worker/src/knowledge.json', import.meta.url))

const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join('\n')
const list = (items: string[] = []) => items.map((i) => `- ${i}`).join('\n')
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function buildChunks(): Chunk[] {
  const chunks: Chunk[] = []
  const add = (id: string, title: string, anchor: string, text: string) => chunks.push({ id, title, url: SITE + anchor, text: text.trim() })

  add('profile', `About ${P.name}`, '#top', join(
    `${P.name} is an ${P.role}. He is based in ${P.contact.location}.`,
    P.tagline,
    ...P.about,
    P.contact.openToWork ? `${P.name} is open to job opportunities and to project or freelance work.` : '',
    `Focus areas: ${P.keywords.join(', ')}.`,
  ))

  // A short map of everything, always sent with the profile, so broad or non-English questions still have facts.
  add('overview', `Overview of ${P.name}'s portfolio`, '#top', join(
    'Roles: ' + P.experience.map((j) => `${j.title} at ${j.org}${j.client ? ` (client: ${j.client})` : ''}, ${j.period}`).join('; ') + '.',
    'Personal projects: ' + P.projects.map((p) => `${p.title} (${p.kind})`).join('; ') + '.',
    'Services: ' + SERVICES.plans.map((p) => `${p.name} ${p.title}, ${p.price}`).join('; ') + '.',
    'Education: ' + P.education.map((e) => `${e.degree} in ${e.field}, ${e.short}`).join('; ') + '.',
  ))

  add('contact', 'How to contact Tarun', '#contact', join(
    'The best way to reach Tarun is the contact form at the end of the portfolio page. Choose one of these reasons:',
    list(P.contact.reasons),
    `Public links: GitHub ${P.links.github}, LinkedIn ${P.links.linkedin}, Credly ${P.links.credly}, email ${P.links.email}.`,
    `Resume (PDF): ${SITE}${P.resumeUrl}`,
    'For a project, start with the contact form and choose "Project or freelance work".',
  ))

  for (const job of P.experience) {
    const where = `${job.title} at ${job.org}${job.client ? ` (client: ${job.client})` : ''}, ${job.period}`
    const verb = /present/i.test(job.period) ? 'works' : 'worked'
    add(`experience-${slug(job.client || job.org)}-${slug(job.period)}`, `Experience: ${where}`, '#experience', join(
      `${P.name} ${verb} as ${where}.`,
      job.team && `Team: ${job.team}.`,
      job.summary,
      `Work items: ${job.items.map((i) => i.title).join(', ')}.`,
    ))
    for (const item of job.items) {
      add(`experience-item-${slug(item.title)}`, `${item.title} (${job.org}, ${job.client || ''})`, '#experience', join(
        `${item.title}: work by ${P.name} as ${where}.`,
        item.summary,
        item.details?.length ? item.details.join(' ') : '',
        item.highlights?.length ? 'Highlights:\n' + list(item.highlights) : '',
        ...(item.story ?? []).map((s) => `${s.h}: ${s.t}`),
        item.tags?.length ? `Technologies: ${item.tags.join(', ')}.` : '',
      ))
    }
  }

  for (const p of P.projects) {
    add(`project-${p.slug}`, `Project: ${p.title}`, `#/projects/${p.slug}`, join(
      `${p.title}${p.tagline ? ` (${p.tagline})` : ''} is a personal project by ${P.name}: ${p.kind}.`,
      p.gist,
      `Status: ${p.status}.`,
      `Source code: ${p.github}.`,
      p.demo && `Live demo: ${p.demo}.`,
      `Key numbers: ${p.metrics.map(([n, l]) => `${n} ${l}`).join(', ')}.`,
      `Problem: ${p.problem}`,
      `What it does: ${p.whatItDoes}`,
    ))
    add(`project-${p.slug}-details`, `Project details: ${p.title}`, `#/projects/${p.slug}`, join(
      `Details of ${p.title}, a project by ${P.name}.`,
      'Features:\n' + list(p.features.map((f) => `${f.title}: ${f.text}`)),
      'Guardrails:\n' + list(p.guardrails),
      `Tech stack: ${p.stack.join(', ')}.`,
      `Current state: ${p.verified}`,
      `Why it matters: ${p.why}`,
    ))
  }

  add('education', 'Education', '#education', P.education.map((e) =>
    `${P.name} has a ${e.degree} in ${e.field} from ${e.school} (${e.short}), ${e.period.toLowerCase()}, ${e.location}.`).join('\n'))

  add('certifications', 'Certifications', '#skills', join(
    `Certifications held by ${P.name}:`,
    list(P.certifications.map((c) => `${c.title} (${c.org}, ${c.period}): ${c.about}`)),
  ))

  for (const [group, items] of Object.entries(P.skills)) {
    add(`skills-${slug(group)}`, `Skills: ${group}`, '#skills', `${P.name}'s ${group} skills: ${(items as string[]).join(', ')}.`)
  }

  add('highlight-software', P.devHighlight.title, '#experience', join(P.devHighlight.intro, list(P.devHighlight.points)))
  add('highlight-ai', P.aiHighlight.title, '#experience', join(P.aiHighlight.intro, list(P.aiHighlight.points)))

  add('services', 'Services and pricing', '#services', join(
    `${P.name} offers AI assistants for small businesses. ${SERVICES.intro}`,
    'Plans (prices are starting prices):',
    list(SERVICES.plans.map((p) => `${p.name}, ${p.title}, ${p.price}: ${p.points.join('; ')}`)),
    'Why work with him:',
    list(SERVICES.why.map(([a, b]) => `${a}: ${b}`)),
    SERVICES.pilot.replace('Write to me below', 'Use the contact form'),
    `Live demo of a support assistant: ${SITE}${SERVICES.demo}`,
  ))

  return chunks
}

/** Hosts that answers may link to: the site, and the public links that the site shows. */
export function allowedHosts(): string[] {
  const urls = [SITE, P.links.github, P.links.linkedin, P.links.credly, ...P.projects.flatMap((p) => [p.github, p.demo ?? ''])]
  return [...new Set(urls.filter(Boolean).map((u) => new URL(u).hostname))].sort()
}

export function buildKnowledge() {
  return {
    name: P.name,
    email: P.links.email,
    allowedHosts: allowedHosts(),
    chunks: buildChunks(),
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const json = JSON.stringify(buildKnowledge(), null, 1) + '\n'
  if (process.argv.includes('--check')) {
    const current = (() => { try { return readFileSync(OUT, 'utf8') } catch { return '' } })()
    if (current !== json) {
      console.error('chat/worker/src/knowledge.json is out of date. Run: npm run chat:knowledge')
      process.exit(1)
    }
    console.log('knowledge.json is up to date')
  } else {
    writeFileSync(OUT, json)
    const k = buildKnowledge()
    console.log(`Wrote ${k.chunks.length} chunks (${json.length} bytes) to ${OUT}`)
  }
}
