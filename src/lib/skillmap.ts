import { PORTFOLIO as P } from '../content'
import { PROJECTS, type Project } from '../projects'

/**
 * Links the skills list to the projects that use each skill, read from every project's `stack`.
 * A stack entry counts after its version is dropped ("Go 1.26" is Go) and, for the few spelled
 * differently, after the aliases below. Stack entries that are not on the skills list are ignored.
 */
const ALIAS: Record<string, string> = {
  'Apache Kafka': 'Kafka',
  'Docker Compose': 'Docker',
  jqwik: 'Property-based testing (jqwik)',
  'OIDC / Auth0': 'OAuth2 / OIDC, JWT and RBAC',
  'nimbus-jose-jwt': 'OAuth2 / OIDC, JWT and RBAC',
  'Azure Key Vault': 'Azure',
  Bicep: 'Azure',
  'Python SDK': 'Python',
}

const KNOWN = new Set(Object.values(P.skills as Record<string, string[]>).flat())

/** The skill a stack entry stands for, or null when it is not on the skills list. */
export function skillOf(entry: string): string | null {
  const base = entry.replace(/\s+v?\d[\d.]*\+?$/, '')
  const name = ALIAS[base] ?? base
  return KNOWN.has(name) ? name : null
}

/** The skills each project uses. */
export const SKILLS_OF: Map<string, Set<string>> = new Map(
  PROJECTS.map((p) => [p.slug, new Set(p.stack.map(skillOf).filter((s): s is string => s !== null))]),
)

/** The projects that use each skill, in the order the projects are listed. */
export const PROJECTS_FOR: Map<string, Project[]> = new Map()
PROJECTS.forEach((p) => SKILLS_OF.get(p.slug)!.forEach((s) => PROJECTS_FOR.set(s, [...(PROJECTS_FOR.get(s) ?? []), p])))
