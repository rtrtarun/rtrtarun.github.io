// Small BM25 search over the knowledge chunks. No embeddings, no extra service, so it costs nothing to run.
import type { Chunk } from './types.ts'

const STOP = new Set(('a an and are as at be but by can could did do does for from had has have he her him his how i if in into is it its ' +
  'me my of on or our she so than that the their them then there these they this to us was we were what when where which who whom why will ' +
  'with would you your tarun rongali about tell please know any some does did there').split(' '))

// Visitor words that the content says in other words.
const SYNONYMS: Record<string, string[]> = {
  study: ['education', 'degree', 'b.tech', 'iit'], studied: ['education', 'degree', 'iit'], college: ['education', 'iit'], university: ['education', 'iit'], degree: ['education'], graduate: ['education', 'graduated'],
  price: ['plan', 'month', 'pilot'], pricing: ['plan', 'month', 'pilot'], cost: ['plan', 'month', 'pilot'], charge: ['plan', 'month'], rate: ['plan', 'month'], fee: ['plan', 'month'], budget: ['plan', 'pilot'],
  hire: ['contact', 'opportun', 'freelanc', 'project'], hiring: ['contact', 'opportun'], job: ['opportun', 'open'], available: ['open', 'opportun'], freelance: ['freelanc', 'project', 'pilot'],
  contact: ['contact', 'form', 'email', 'linkedin'], reach: ['contact', 'form', 'email'], email: ['contact', 'email'], resume: ['resum', 'pdf'], cv: ['resum', 'pdf'],
  company: ['accentur', 'client', 'experi'], employer: ['accentur', 'experi'], work: ['experi', 'accentur'], worked: ['experi'], experience: ['experi', 'year'],
  certified: ['certif'], certificate: ['certif'], certification: ['certif'], badge: ['certif', 'badg'],
  service: ['servic', 'plan', 'assist'], services: ['servic', 'plan', 'assist'], offer: ['servic', 'plan'],
  code: ['github', 'sourc'], repo: ['github', 'sourc'], github: ['github'], language: ['languag', 'python', 'java'],
}

const stem = (w: string) => w.length > 5 ? w.replace(/(ations?|ings?|ers?|ies|es|ed|ly|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w

export function tokenize(text: string): string[] {
  return (text.toLowerCase().normalize('NFKD').match(/[a-z0-9][a-z0-9+#.]*[a-z0-9+#]|[a-z0-9]/g) ?? [])
    .filter((w) => !STOP.has(w))
    .map(stem)
}

export interface Index { chunks: Chunk[]; docs: Map<string, number>[]; lengths: number[]; avg: number; df: Map<string, number> }

export function buildIndex(chunks: Chunk[]): Index {
  const docs = chunks.map((c) => {
    const tf = new Map<string, number>()
    // The title counts twice, so a chunk about a topic beats one that only mentions it.
    for (const t of [...tokenize(c.title), ...tokenize(c.title), ...tokenize(c.text)]) tf.set(t, (tf.get(t) ?? 0) + 1)
    return tf
  })
  const lengths = docs.map((d) => [...d.values()].reduce((a, b) => a + b, 0))
  const df = new Map<string, number>()
  for (const d of docs) for (const t of d.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  return { chunks, docs, lengths, avg: lengths.reduce((a, b) => a + b, 0) / Math.max(1, lengths.length), df }
}

export interface Hit { chunk: Chunk; score: number }

export function search(index: Index, query: string, k = 4): Hit[] {
  const base = tokenize(query)
  const terms = new Set(base)
  for (const w of query.toLowerCase().match(/[a-z]+/g) ?? []) for (const s of SYNONYMS[w] ?? []) terms.add(stem(s))
  const N = index.chunks.length
  const k1 = 1.4, b = 0.75
  const hits: Hit[] = []
  index.docs.forEach((tf, i) => {
    let score = 0
    for (const t of terms) {
      // Prefix match lets "evaluat" find "evaluation" and "evaluating".
      let f = tf.get(t) ?? 0
      let n = index.df.get(t) ?? 0
      if (!f && t.length >= 5) for (const [term, c] of tf) if (term.startsWith(t)) { f += c; n = Math.max(n, index.df.get(term) ?? 0) }
      if (!f) continue
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5))
      const weight = base.includes(t) ? 1 : 0.6
      score += weight * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * index.lengths[i] / index.avg))
    }
    if (score > 0) hits.push({ chunk: index.chunks[i], score })
  })
  return hits.sort((a, b) => b.score - a.score).slice(0, k)
}

const ALWAYS = ['profile', 'overview']

/** The profile and overview chunks plus the best matches, cut to a character budget so each request stays cheap. */
export function contextFor(index: Index, query: string, k = 4, budget = 9000): Hit[] {
  const fixed = ALWAYS.map((id) => index.chunks.find((c) => c.id === id)).filter((c): c is Chunk => !!c)
  const hits = search(index, query, k + fixed.length).filter((h) => !ALWAYS.includes(h.chunk.id)).slice(0, k)
  const out: Hit[] = fixed.map((chunk) => ({ chunk, score: 0 }))
  let used = fixed.reduce((n, c) => n + c.text.length, 0)
  for (const h of hits) {
    const room = budget - used
    if (room < 400) break
    const text = h.chunk.text.length > room ? h.chunk.text.slice(0, room) + ' …' : h.chunk.text
    out.push({ chunk: { ...h.chunk, text }, score: h.score })
    used += text.length
  }
  return out
}
