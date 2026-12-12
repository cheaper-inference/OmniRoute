import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

// Opt-in spacing (BG_REFRESH_GOOGLE_DELAY_MS) between background refreshes of
// Google OAuth accounts. The sweep checks connections in concurrent batches, so
// without it every expiring Google account hits the token endpoint at once.

process.env.NODE_ENV = "test";
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-google-gap-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { OAUTH_ENDPOINTS } = await import("../../open-sse/config/constants.ts");
const tokenHealthCheck = await import("../../src/lib/tokenHealthCheck.ts");
const { waitForGoogleRefreshSlot, __resetGoogleRefreshSlotsForTests } =
  await import("../../src/lib/tokenHealthGoogleGap.ts");

const GAP_MS = 300;
const COUNT = 3;

test.after(() => {
  tokenHealthCheck.stopTokenHealthCheck();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

/**
 * Fake `Date` and `setTimeout`, which the refresh code reads too (the slot grant is `Date.now()`
 * and its wait is `setTimeout`). Only the test moves this clock, so a gap is measured exactly; the
 * old real-clock reading at the token endpoint added each request's own latency, which a loaded
 * runner skewed below the gap (b112: 276 ms). Returns the step that removes the clearTimeout guard.
 *
 * node:test clears a fake timer by its index in the queue that made it. A request that an earlier
 * test left in flight, clearing that test's fake timer under this clock, would drop an unrelated
 * timer of this test (it dropped the slot wait in the full-file run), so the guard clears only
 * timers this clock made.
 */
function useFakeClock(t: TestContext, now = Date.now()): () => void {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now });
  const fakeSetTimeout = globalThis.setTimeout;
  const fakeClearTimeout = globalThis.clearTimeout;
  const own = new WeakSet<object>();
  globalThis.setTimeout = ((...args: unknown[]) => {
    const timer = (fakeSetTimeout as unknown as (...a: unknown[]) => object)(...args);
    own.add(timer);
    return timer;
  }) as unknown as typeof setTimeout;
  globalThis.clearTimeout = ((timer?: unknown) => {
    if (typeof timer === "object" && timer !== null && own.has(timer)) {
      fakeClearTimeout(timer as Parameters<typeof clearTimeout>[0]);
    }
  }) as typeof clearTimeout;
  return () => {
    globalThis.setTimeout = fakeSetTimeout;
    globalThis.clearTimeout = fakeClearTimeout;
  };
}

/**
 * One real event-loop turn (setImmediate is not faked) with the fake clock held still. `tick(0)`
 * runs the timers already due: the HTTP client schedules zero-delay timers of its own.
 */
async function turn(t: TestContext): Promise<void> {
  t.mock.timers.tick(0);
  await new Promise((resolve) => setImmediate(resolve));
}

/** Run real I/O, with the fake clock held still, until `isDone` holds. */
async function pumpUntil(t: TestContext, isDone: () => boolean, what: string): Promise<void> {
  const deadline = performance.now() + 15_000;
  while (!isDone()) {
    if (performance.now() > deadline) throw new Error(`timed out waiting for ${what}`);
    await turn(t);
  }
}

/** Pump real I/O until `done` settles, then hand it back. */
async function pumpUntilSettled(t: TestContext, done: Promise<unknown>): Promise<unknown> {
  let finished = false;
  const settled = done.finally(() => {
    finished = true;
  });
  await pumpUntil(t, () => finished, "the refreshes to finish");
  return settled;
}

/**
 * Start COUNT expired antigravity refreshes at once; return the fake-clock time at which the token
 * endpoint saw each one, in arrival order. `drive` moves the clock while they are in flight and
 * must settle `done`.
 */
async function refreshStartTimes(
  drive: (starts: number[], done: Promise<unknown>) => Promise<unknown>
): Promise<number[]> {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });

  const starts: number[] = [];
  const server = http.createServer((_req, res) => {
    starts.push(Date.now());
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ access_token: "new-access", expires_in: 3600 }));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as { port: number }).port;
  const originalUrl = OAUTH_ENDPOINTS.google.token;
  OAUTH_ENDPOINTS.google.token = `http://127.0.0.1:${port}/token`;
  try {
    const connections = [];
    for (let i = 0; i < COUNT; i++) {
      connections.push(
        await providersDb.createProviderConnection({
          provider: "antigravity",
          authType: "oauth",
          name: `Gap ${i}`,
          email: `gap${i}@example.com`,
          accessToken: "old-access",
          refreshToken: `rt-${i}`,
          expiresAt: new Date(Date.now() - 60_000).toISOString(),
          isActive: true,
        })
      );
    }
    const done = Promise.all(connections.map((c) => tokenHealthCheck.checkConnection(c)));
    await drive(starts, done);
    await done;
  } finally {
    OAUTH_ENDPOINTS.google.token = originalUrl;
    await new Promise((resolve) => server.close(resolve));
  }
  return starts;
}

test("flag unset: expiring Google accounts refresh back to back (no spacing)", async (t) => {
  delete process.env.BG_REFRESH_GOOGLE_DELAY_MS;
  // The clock never moves here: every refresh must reach the endpoint without waiting on a timer.
  const restoreClock = useFakeClock(t);
  try {
    const starts = await refreshStartTimes((_seen, done) => pumpUntilSettled(t, done));
    assert.equal(starts.length, COUNT);
    assert.ok(starts[COUNT - 1] - starts[0] < GAP_MS, `unexpected spacing: ${starts}`);
  } finally {
    restoreClock();
  }
});

test("flag on: Google refreshes start at least BG_REFRESH_GOOGLE_DELAY_MS apart", async (t) => {
  process.env.BG_REFRESH_GOOGLE_DELAY_MS = String(GAP_MS);
  t.mock.method(Math, "random", () => 0); // no jitter: each gap is exactly the base
  const restoreClock = useFakeClock(t);
  __resetGoogleRefreshSlotsForTests();
  try {
    const starts = await refreshStartTimes(async (seen, done) => {
      const saw = (n: number) => pumpUntil(t, () => seen.length >= n, `refresh ${n}: ${seen}`);
      await saw(1);
      for (let i = 1; i < COUNT; i++) {
        t.mock.timers.tick(GAP_MS - 1);
        // Real I/O time for a refresh that ignored the gap to reach the endpoint.
        for (let turns = 0; turns < 50; turns++) await turn(t);
        assert.equal(seen.length, i, `refresh ${i + 1} started before the gap elapsed: ${seen}`);
        t.mock.timers.tick(1);
        await saw(i + 1);
      }
      return pumpUntilSettled(t, done);
    });
    assert.equal(starts.length, COUNT);
    for (let i = 1; i < COUNT; i++) {
      assert.equal(starts[i] - starts[i - 1], GAP_MS, `gap ${i} is off: ${starts}`);
    }
  } finally {
    restoreClock();
    delete process.env.BG_REFRESH_GOOGLE_DELAY_MS;
    __resetGoogleRefreshSlotsForTests();
  }
});

test("flag on: a host sleep past several pending slots still starts them a gap apart", async (t) => {
  const BASE = 12_000;
  process.env.BG_REFRESH_GOOGLE_DELAY_MS = String(BASE);
  t.mock.method(Math, "random", () => 0); // no jitter: the gap is exactly the base
  const restoreClock = useFakeClock(t, 1_000_000);
  __resetGoogleRefreshSlotsForTests();
  const flush = async () => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
  };
  try {
    const starts: number[] = [];
    // agy and gemini are Google OAuth accounts too, so they share the spacing.
    const pending = ["antigravity", "agy", "gemini"].map((provider) =>
      waitForGoogleRefreshSlot(provider).then(() => starts.push(Date.now()))
    );
    await flush();
    assert.deepEqual(starts, [1_000_000], "the first refresh starts at once");

    // The host sleeps 30 s: the clock jumps, and every pending wait is overdue on resume.
    t.mock.timers.setTime(1_030_000);
    t.mock.timers.tick(0);
    await flush();
    assert.deepEqual(starts, [1_000_000, 1_030_000], "only one overdue refresh starts on resume");

    t.mock.timers.tick(BASE);
    await Promise.all(pending);
    assert.deepEqual(starts, [1_000_000, 1_030_000, 1_042_000]);
  } finally {
    restoreClock();
    delete process.env.BG_REFRESH_GOOGLE_DELAY_MS;
    __resetGoogleRefreshSlotsForTests();
  }
});
