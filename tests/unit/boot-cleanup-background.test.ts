/**
 * #23792: the boot retention pass must not be awaited by registerNodejs().
 * A large expired usage_history backlog is archived and deleted one UTC day
 * per pass after the server starts answering, with a progress line per day;
 * the scheduled pass serializes behind it instead of overlapping.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-boot-cleanup-bg-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "boot-cleanup-bg-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_RETENTION_DAYS = "10";
process.env.CALL_LOG_RETENTION_DAYS = "5";

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { runRetentionPassExclusive } = await import("../../src/lib/db/cleanup/retentionPassGate.ts");

type CleanupResult = Awaited<ReturnType<typeof compliance.cleanupExpiredLogs>>;

const EMPTY_RESULT: CleanupResult = {
  deletedUsage: 0,
  deletedCallLogs: 0,
  deletedProxyLogs: 0,
  deletedRequestDetailLogs: 0,
  deletedAuditLogs: 0,
  deletedMcpAuditLogs: 0,
  trimmedCallLogs: 0,
  trimmedProxyLogs: 0,
  appRetentionDays: 10,
  callRetentionDays: 5,
  callLogsMaxRows: 0,
  proxyLogsMaxRows: 0,
};

const DAY_MS = 86_400_000;

function daysAgo(n: number): string {
  return new Date(Date.now() - n * DAY_MS).toISOString().slice(0, 10);
}

async function waitForBootCleanup(done: Promise<void>): Promise<void> {
  // The unref'd production timer does not keep the test process alive.
  const timeoutController = new AbortController();
  const timeout = delay(15_000, undefined, { signal: timeoutController.signal }).then(() => {
    assert.fail("boot cleanup did not settle");
  });
  try {
    await Promise.race([done, timeout]);
  } finally {
    timeoutController.abort();
  }
}

function resetDb() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  compliance.initAuditLog();
}

test.beforeEach(() => {
  resetDb();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("scheduleBootLogCleanup defers the pass and returns control to boot", async () => {
  const order: string[] = [];
  const handle = compliance.scheduleBootLogCleanup({
    delayMs: 0,
    cleanup: async () => {
      order.push("cleanup");
      return { ...EMPTY_RESULT };
    },
    log: () => {},
    warn: () => {},
  });
  order.push("after-schedule");
  assert.deepEqual(order, ["after-schedule"], "cleanup must not run before boot gets control");

  await waitForBootCleanup(handle.done);
  assert.deepEqual(order, ["after-schedule", "cleanup"]);
});

test("the event loop keeps turning while the background cleanup waits", async () => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let cleanupStarted = false;
  const handle = compliance.scheduleBootLogCleanup({
    delayMs: 0,
    cleanup: async () => {
      cleanupStarted = true;
      await gate;
      return { ...EMPTY_RESULT };
    },
    log: () => {},
    warn: () => {},
  });

  await new Promise<void>((resolve) => {
    const check = () => (cleanupStarted ? resolve() : setTimeout(check, 0));
    check();
  });
  let ticked = false;
  setTimeout(() => {
    ticked = true;
  }, 0);
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  assert.equal(ticked, true, "timers must run while the cleanup is in flight");

  release();
  await waitForBootCleanup(handle.done);
});

test("background cleanup failures are logged instead of becoming unhandled rejections", async () => {
  const warnings: string[] = [];
  const handle = compliance.scheduleBootLogCleanup({
    delayMs: 0,
    cleanup: async () => {
      throw new Error("disk full");
    },
    log: () => {},
    warn: (line) => warnings.push(line),
  });
  await waitForBootCleanup(handle.done);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /disk full/);
});

test("a throwing warn callback cannot escape a detached cleanup failure", async () => {
  const unhandled: unknown[] = [];
  const onUnhandled = (reason: unknown) => {
    unhandled.push(reason);
  };
  process.on("unhandledRejection", onUnhandled);
  try {
    const handle = compliance.scheduleBootLogCleanup({
      delayMs: 0,
      cleanup: async () => {
        throw new Error("disk full");
      },
      log: () => {},
      warn: () => {
        throw new Error("logger unavailable");
      },
    });
    await waitForBootCleanup(handle.done);
    await new Promise<void>((resolve) => setTimeout(resolve, 10));
    assert.deepEqual(unhandled, []);
  } finally {
    process.off("unhandledRejection", onUnhandled);
  }
});

test("cancelling before the timer fires prevents the pass from starting", async () => {
  let ran = false;
  const handle = compliance.scheduleBootLogCleanup({
    delayMs: 100_000,
    cleanup: async () => {
      ran = true;
      return { ...EMPTY_RESULT };
    },
    log: () => {},
    warn: () => {},
  });
  handle.cancel();
  await waitForBootCleanup(handle.done);
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  assert.equal(ran, false);
});

test("retention passes serialize instead of overlapping and recover from failures", async () => {
  const events: string[] = [];
  let releaseFirst!: () => void;
  const firstGate = new Promise<void>((resolve) => {
    releaseFirst = resolve;
  });
  const first = runRetentionPassExclusive(async () => {
    events.push("first:start");
    await firstGate;
    events.push("first:end");
    return 1;
  });
  const second = runRetentionPassExclusive(async () => {
    events.push("second:start");
    return 2;
  });

  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  assert.deepEqual(events, ["first:start"], "the second pass must wait for the first");
  releaseFirst();
  assert.deepEqual(await Promise.all([first, second]), [1, 2]);
  assert.deepEqual(events, ["first:start", "first:end", "second:start"]);

  await assert.rejects(
    runRetentionPassExclusive(async () => {
      throw new Error("boom");
    }),
    /boom/
  );
  assert.equal(await runRetentionPassExclusive(async () => "next"), "next");
});

test("scheduled post-startup pass still clears the backlog and logs progress per day", async () => {
  updateDatabaseSettings({ retention: { usageHistory: 5 } });
  const db = core.getDbInstance();
  const days = [daysAgo(8), daysAgo(7), daysAgo(6)];
  const insert = db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'm', ?, 1, ?)`
  );
  let seeded = 0;
  for (const day of days) {
    for (let n = 0; n < 4; n++) {
      insert.run(n + 1, `${day}T12:00:00.000Z`);
      seeded++;
    }
  }

  const logs: string[] = [];
  const originalLog = console.log;
  console.log = (...args: unknown[]) => {
    logs.push(args.map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg))).join(" "));
  };
  try {
    const handle = compliance.scheduleBootLogCleanup({ delayMs: 0 });
    assert.equal(
      (db.prepare("SELECT COUNT(*) AS n FROM usage_history").get() as { n: number }).n,
      seeded,
      "rows must still be present when the boot function returns"
    );
    await waitForBootCleanup(handle.done);
  } finally {
    console.log = originalLog;
  }

  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM usage_history").get() as { n: number }).n, 0);
  const summaries = db
    .prepare("SELECT date, total_requests AS requests FROM daily_usage_summary ORDER BY date")
    .all() as Array<{ date: string; requests: number }>;
  assert.deepEqual(
    summaries.map((row) => [row.date, row.requests]),
    days.map((day) => [day, 4])
  );
  for (const day of days) {
    assert.ok(
      logs.some((line) => line.includes(day) && line.includes("4 row(s)")),
      `expected a progress line for ${day}, got: ${logs.join(" | ")}`
    );
  }
});

test("registerNodejs schedules the retention pass after readiness instead of awaiting it", () => {
  const source = fs.readFileSync("src/instrumentation-node.ts", "utf8");
  const body = source.slice(source.indexOf("export async function registerNodejs"));
  assert.match(body, /initAuditLog\(\);/);
  assert.match(body, /scheduleBootLogCleanup\(\)/);
  assert.ok(
    body.indexOf("scheduleBootLogCleanup()") > body.lastIndexOf("markServerReady()"),
    "boot cleanup must be scheduled after startup reaches readiness"
  );
  assert.doesNotMatch(body, /await\s+cleanupExpiredLogs\s*\(/);
});
