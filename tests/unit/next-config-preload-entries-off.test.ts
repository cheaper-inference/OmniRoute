/**
 * Boot CPU: with `experimental.preloadEntriesOnStart` left at Next's default
 * (true), the production server requires every route entry (~850 API routes and
 * ~150 pages) on the main thread right after it starts listening. Profiling a
 * production start showed ~10 s of CPU in Next's `unstable_preloadEntries`
 * (module compile + instantiate) before the first /api/health answered, plus
 * ~280 MB of extra RSS. Routes now load on their first request instead.
 */
import assert from "node:assert/strict";
import test from "node:test";

async function loadNextConfig(): Promise<Record<string, unknown>> {
  const mod = await import("../../next.config.mjs");
  const exported = (mod as { default: unknown }).default;
  const resolved =
    typeof exported === "function"
      ? await (exported as (phase: string, ctx: { defaultConfig: object }) => unknown)(
          "phase-production-server",
          { defaultConfig: {} }
        )
      : exported;
  return resolved as Record<string, unknown>;
}

test("the production server does not preload every route entry at start", async () => {
  const config = await loadNextConfig();
  const experimental = (config.experimental ?? {}) as Record<string, unknown>;
  assert.equal(experimental.preloadEntriesOnStart, false);
});
