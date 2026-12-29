/**
 * #23943: setting the global credential health check interval to 0 caused
 * continuous sweeps instead of disabling them.
 *
 * The sweep resolved the operator's 0 ("disabled"), handed that 0 to every
 * connection without its own healthCheckInterval override, treated those
 * connections as always due, and re-armed the next timer with setTimeout(..., 0).
 *
 * Regression coverage:
 * 1. Global 0 leaves connections without an override untested and re-arms the
 *    timer at the env/default cadence (not 0).
 * 2. Per-connection positive overrides still get tested under global 0.
 * 3. A later operator settings change (0 -> 30 min) resumes sweeps and applies
 *    the new cadence on the next cycle.
 * 4. Turning the global setting off after a positive cadence was observed still
 *    re-arms at the env/default cadence rather than the stale observed one.
 *
 * Real isolated SQLite DB; connection validation is stubbed to skip as
 * unsupported (no network), so a tested connection is observable through the
 * scheduler's per-connection pacing without calling an upstream provider.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sweep-zero-23943-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "sweep-zero-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK = "true";
const ENV_FALLBACK_MS = 900_000;
process.env.CREDENTIAL_HEALTH_CHECK_INTERVAL = String(ENV_FALLBACK_MS);

const originalFetch = globalThis.fetch;
let fetchCalls = 0;

const core = await import("../../src/lib/db/core.ts");
const scheduler = await import("../../src/lib/credentialHealth/scheduler.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const readCache = await import("../../src/lib/db/readCache.ts");

// Install after route imports so no proxy-fetch interceptor replaces the stub.
const probeFetch = (async (input: string | URL | Request) => {
  fetchCalls += 1;
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (url.includes("/models")) return new Response("not found", { status: 404 });
  return new Response("method not allowed", { status: 405 });
}) as typeof fetch;
globalThis.fetch = probeFetch;

function insertActiveConnection(id: string, healthCheckInterval: number | null): void {
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections
       (id, provider, auth_type, name, api_key, is_active, test_status,
        health_check_interval, created_at, updated_at)
       VALUES (?, 'openai', 'apikey', ?, ?, 1, 'active', ?, ?, ?)`
    )
    .run(id, id, `sk-${id}`, healthCheckInterval, now, now);
  readCache.invalidateDbCache("connections");
}

function clearSchedulerState(): void {
  scheduler.stopCredentialHealthCheck();
  scheduler.__test_resetCredentialHealthScheduler();
  const state = globalThis.__omnirouteCredentialHC;
  if (state) {
    state.perConnTiming.clear();
    state.failureCounts.clear();
  }
  fetchCalls = 0;
}

/**
 * Run one forced sweep and return the delay of the last setTimeout scheduled
 * (the scheduler's next-cycle re-arm). Delegates to the real timer so unrelated
 * timeouts inside validation keep working; the scheduler's timer is cleared in
 * afterEach before a buggy 0ms timer could fire.
 */
async function forcedSweepTimerDelays(): Promise<number[]> {
  const delays: number[] = [];
  const realSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = ((
    fn: (...args: unknown[]) => void,
    delay?: number,
    ...args: unknown[]
  ) => {
    delays.push(Number(delay ?? 0));
    return realSetTimeout(fn, delay as number, ...args);
  }) as typeof setTimeout;
  try {
    await scheduler.forceSweep();
  } finally {
    globalThis.setTimeout = realSetTimeout;
  }
  return delays;
}

function timingFor(
  connectionId: string
): { lastAttemptAt: number; nextAttemptAt: number } | undefined {
  return globalThis.__omnirouteCredentialHC?.perConnTiming.get(connectionId);
}

async function setGlobalIntervalMinutes(intervalMinutes: number): Promise<void> {
  await settingsDb.updateSettings({
    resilienceSettings: { credentialHealthCheck: { intervalMinutes } },
  });
}

test.beforeEach(async () => {
  core.getDbInstance().prepare("DELETE FROM provider_connections").run();
  readCache.invalidateDbCache("connections");
  clearSchedulerState();
  globalThis.fetch = probeFetch;
});

test.afterEach(() => {
  scheduler.stopCredentialHealthCheck();
  globalThis.fetch = probeFetch;
});

test.after(() => {
  scheduler.stopCredentialHealthCheck();
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("global interval 0 skips connections without an override and re-arms at the env cadence", async () => {
  await setGlobalIntervalMinutes(0);
  insertActiveConnection("zero-default", null);

  const delays = await forcedSweepTimerDelays();

  assert.equal(
    timingFor("zero-default"),
    undefined,
    "a disabled sweep must not probe the connection"
  );
  assert.equal(fetchCalls, 0, "no upstream validation call may fire while disabled");
  assert.equal(
    delays.at(-1),
    ENV_FALLBACK_MS,
    "the next sweep must re-arm at the env/default cadence, never 0ms"
  );
});

test("global interval 0 still honors a connection's positive override", async () => {
  await setGlobalIntervalMinutes(0);
  // 7 minutes is distinct from the 5-minute first-failure backoff, so the
  // pacing assertion proves the override was passed through, not a retry timer.
  insertActiveConnection("zero-override", 7);

  const delays = await forcedSweepTimerDelays();

  const timing = timingFor("zero-override");
  assert.ok(timing, "a connection with its own interval must still be swept");
  assert.equal(timing.nextAttemptAt - timing.lastAttemptAt, 7 * 60_000);
  assert.ok(fetchCalls > 0, "the overridden connection was actually tested");
  assert.equal(
    delays.at(-1),
    ENV_FALLBACK_MS,
    "the wake-up timer still uses the env/default cadence under global 0"
  );
});

test("changing the global interval from 0 to 30 minutes resumes sweeps at the new cadence", async () => {
  await setGlobalIntervalMinutes(0);
  insertActiveConnection("zero-then-30", null);

  const disabledDelays = await forcedSweepTimerDelays();
  assert.equal(timingFor("zero-then-30"), undefined);
  assert.equal(disabledDelays.at(-1), ENV_FALLBACK_MS);

  await setGlobalIntervalMinutes(30);
  const enabledDelays = await forcedSweepTimerDelays();

  const timing = timingFor("zero-then-30");
  assert.ok(timing, "the next sweep after re-enabling must test the connection");
  assert.equal(timing.nextAttemptAt - timing.lastAttemptAt, 30 * 60_000);
  assert.equal(
    enabledDelays.at(-1),
    30 * 60_000,
    "the next timer follows the new 30-minute cadence"
  );
});

test("an explicit per-connection 0 override stays opted out under an enabled global cadence", async () => {
  await setGlobalIntervalMinutes(30);
  insertActiveConnection("explicit-zero-override", 0);

  const delays = await forcedSweepTimerDelays();

  assert.equal(timingFor("explicit-zero-override"), undefined);
  assert.equal(fetchCalls, 0, "an explicit per-connection opt-out must never be probed");
  assert.equal(delays.at(-1), 30 * 60_000);
});

test("an env fallback above the Node timer maximum is clamped instead of overflowing", async () => {
  const previousEnv = process.env.CREDENTIAL_HEALTH_CHECK_INTERVAL;
  process.env.CREDENTIAL_HEALTH_CHECK_INTERVAL = String(2_147_483_647 + 100_000);
  try {
    await setGlobalIntervalMinutes(0);
    insertActiveConnection("clamped-env", null);

    const delays = await forcedSweepTimerDelays();

    assert.equal(timingFor("clamped-env"), undefined);
    assert.equal(
      delays.at(-1),
      2_147_483_647,
      "delays above Node's max overflow to 1ms; the scheduler must clamp them"
    );
  } finally {
    if (previousEnv === undefined) delete process.env.CREDENTIAL_HEALTH_CHECK_INTERVAL;
    else process.env.CREDENTIAL_HEALTH_CHECK_INTERVAL = previousEnv;
  }
});

test("turning the global interval off after a positive cadence still re-arms at the env fallback", async () => {
  await setGlobalIntervalMinutes(45);
  insertActiveConnection("positive-then-zero-1", null);
  const firstDelays = await forcedSweepTimerDelays();
  assert.ok(timingFor("positive-then-zero-1"), "the enabled sweep tests the connection");
  assert.equal(firstDelays.at(-1), 45 * 60_000);

  await setGlobalIntervalMinutes(0);
  insertActiveConnection("positive-then-zero-2", null);
  const disabledDelays = await forcedSweepTimerDelays();

  assert.equal(
    timingFor("positive-then-zero-2"),
    undefined,
    "the newly inserted connection is not probed once global is 0"
  );
  assert.equal(
    disabledDelays.at(-1),
    ENV_FALLBACK_MS,
    "the disabled cycle must not keep the stale 45-minute cadence nor arm 0ms"
  );
});
