// Lets Node import the site's TypeScript files, which use extension-less imports ('./projects').
// Usage: node --import ./chat/knowledge/register.mjs chat/knowledge/build.ts
import { register } from 'node:module'

register(
  'data:text/javascript,' +
    encodeURIComponent(`
export async function resolve(specifier, context, next) {
  try {
    return await next(specifier, context)
  } catch (err) {
    if (specifier.startsWith('.') && !/\\.[cm]?[jt]sx?$/.test(specifier)) return next(specifier + '.ts', context)
    throw err
  }
}`),
)
