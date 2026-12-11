// open-sse/utils/registeredDataDir.ts — the server's resolved data directory,
// published to the engine without an import from `src/`.
//
// `src/lib/db/core.ts` resolves DATA_DIR (DATA_DIR env, platform directory,
// legacy-folder migration, unwritable-path fallback). The engine needs the very
// same directory — the agy account homes live under it — and re-deriving it
// would duplicate a data-safety rule that has already changed once (legacy
// `.omniroute` preservation). The boundary ratchet forbids open-sse from
// importing `src/`, so the value comes through a process-wide symbol instead:
// src registers, the engine reads.
//
// Registration is best-effort by design: a process that never loaded the
// database (a CLI probe, a unit test) simply falls back to `DATA_DIR` and then
// to `~/.omniroute`, which is what those contexts use anyway.

const DATA_DIR_KEY = Symbol.for("omniroute.dataDir");

/** Publish the directory the server resolved. Called by src/lib/db/core.ts. */
export function registerDataDir(dir: unknown): void {
  if (typeof dir !== "string" || !dir.trim()) return;
  (globalThis as Record<symbol, unknown>)[DATA_DIR_KEY] = dir;
}

/** The registered data directory, or null when nothing registered one. */
export function getRegisteredDataDir(): string | null {
  const dir = (globalThis as Record<symbol, unknown>)[DATA_DIR_KEY];
  return typeof dir === "string" && dir.trim() ? dir : null;
}

/** Test seam: forget the registration so a later assertion sees no bridge. */
export function clearRegisteredDataDir(): void {
  delete (globalThis as Record<symbol, unknown>)[DATA_DIR_KEY];
}
