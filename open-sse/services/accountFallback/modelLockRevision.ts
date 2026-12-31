// A counter that moves on every deliberate write to the model-lock store (set, replace, clear).
// Expiry is time-driven and is not counted. Lets a caller cache a value derived from the lock set
// (see copilotModelRejections.ts) instead of re-walking every lock on each read.
//
// It lives on globalThis next to the lock Map itself (accountFallback.ts): duplicated Next.js
// standalone bundles share the locks, so a write made by one must be seen by a cache in another.
const REVISION_KEY = Symbol.for("omniroute.modelLockRevision");
const store = globalThis as unknown as Record<symbol, { value: number } | undefined>;
const revision = (store[REVISION_KEY] ??= { value: 0 });

export function getModelLockRevision(): number {
  return revision.value;
}

export function bumpModelLockRevision(): void {
  revision.value++;
}
