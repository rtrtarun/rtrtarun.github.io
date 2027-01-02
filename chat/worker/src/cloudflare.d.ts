// The few Cloudflare runtime types this worker uses, so it type-checks without extra packages.
// If you add @cloudflare/workers-types or run `wrangler types`, delete this file.
declare module 'cloudflare:workers' {
  export abstract class DurableObject<Env = unknown> {
    protected ctx: DurableObjectState
    protected env: Env
    constructor(ctx: DurableObjectState, env: Env)
  }
}

interface DurableObjectStorage {
  get<T>(key: string): Promise<T | undefined>
  put<T>(key: string, value: T): Promise<void>
  deleteAll(): Promise<void>
  setAlarm(when: number): Promise<void>
}
interface DurableObjectState { storage: DurableObjectStorage }
interface DurableObjectId {}
type DurableObjectStub<T> = { [K in keyof T]: T[K] extends (...args: infer A) => infer R ? (...args: A) => R : never }
interface DurableObjectNamespace<T = unknown> {
  idFromName(name: string): DurableObjectId
  get(id: DurableObjectId): DurableObjectStub<T>
}
