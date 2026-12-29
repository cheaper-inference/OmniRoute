import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Restart persistence for in-memory model lockouts.
 *
 * `modelLockouts` / `modelFailureState` are module-level Maps — every restart
 * (deploy, crash, container recycle) wiped them, so the first request after
 * boot re-entered each still-cooling target once and re-learned the cooldown
 * from scratch. These tests pin the snapshot/restore contract that fixes it.
 */
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-lockout-persist-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-lockout-persist-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
// Persistence is opt-in (off unless =1); the suites below run with it on.
process.env.OMNIROUTE_PERSIST_MODEL_LOCKOUTS = "1";

const {
  lockModel,
  isModelLocked,
  getModelLockoutInfo,
  clearAllModelLockouts,
  recordModelLockoutFailure,
  exportModelLockoutStateForPersistence,
  restoreModelLockoutStateForPersistence,
} = await import("../../open-sse/services/accountFallback.ts");
const { serializeModelLockoutState, parsePersistedModelLockoutState } =
  await import("../../open-sse/services/accountFallback/lockoutPersistence.ts");
const {
  saveModelLockoutSnapshotToDb,
  restoreModelLockoutsFromDb,
  startModelLockoutSnapshotInterval,
} = await import("../../src/sse/services/modelLockoutPersistence.ts");
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { POST: resetResilience } = await import("../../src/app/api/resilience/reset/route.ts");
import type {
  ModelFailureState,
  ModelLockoutEntry,
} from "../../open-sse/services/accountFallback.ts";

const REASON = "rate_limited";
// Far from expiring — entry.until is well in the future.
const ACTIVE_COOLDOWN_MS = 240_000;
// Negative cooldown backdates `until` into the past, deterministically
// producing an already-expired entry without a real sleep.
const EXPIRED_COOLDOWN_MS = -60_000;
const SNAPSHOT_SQL =
  "SELECT value FROM key_value WHERE namespace = 'resilience' AND key = 'modelLockoutState'";

test.after(async () => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("serialize/parse roundtrip preserves lockout and failure entries", () => {
  const now = Date.now();
  const state = serializeModelLockoutState({
    lockouts: [
      [
        "openai::conn-1::gpt-x",
        {
          reason: REASON,
          until: now + 60_000,
          lockedAt: now,
          failureCount: 2,
          lastFailureAt: now,
          resetAfterMs: 300_000,
        },
      ],
    ],
    failures: [
      [
        "openai::conn-1::gpt-x",
        { failureCount: 2, lastFailureAt: now, resetAfterMs: 300_000, lastCooldownMs: 10_000 },
      ],
    ],
  });
  const parsed = parsePersistedModelLockoutState(JSON.parse(JSON.stringify(state)));
  assert.ok(parsed, "roundtrip through JSON must parse");
  assert.equal(parsed.lockouts.length, 1);
  assert.equal(parsed.lockouts[0][0], "openai::conn-1::gpt-x");
  assert.equal(parsed.lockouts[0][1].failureCount, 2);
  assert.equal(parsed.lockouts[0][1].reason, REASON, "the lockout reason must survive a restart");
  assert.equal(parsed.failures.length, 1);
  assert.equal(parsed.failures[0][1].lastCooldownMs, 10_000);
});

test("roundtrip keeps the optional upstream error text and code, and adds none when absent", () => {
  const now = Date.now();
  const base: ModelLockoutEntry = {
    reason: REASON,
    until: now + 60_000,
    lockedAt: now,
    failureCount: 1,
    lastFailureAt: now,
    resetAfterMs: 300_000,
  };
  const parsed = parsePersistedModelLockoutState(
    JSON.parse(
      JSON.stringify(
        serializeModelLockoutState({
          lockouts: [
            ["k-err", { ...base, lastError: "credit balance too low", errorCode: 400 }],
            ["k-plain", base],
          ],
          failures: [],
        })
      )
    )
  );
  assert.ok(parsed);
  assert.equal(parsed.lockouts.length, 2);
  const withErr = parsed.lockouts.find(([key]) => key === "k-err")?.[1];
  const plain = parsed.lockouts.find(([key]) => key === "k-plain")?.[1];
  assert.equal(withErr?.lastError, "credit balance too low");
  assert.equal(withErr?.errorCode, 400);
  assert.equal(plain && "lastError" in plain, false, "no phantom lastError key");
  assert.equal(plain && "errorCode" in plain, false, "no phantom errorCode key");
});

test("parse rejects malformed payloads without throwing", () => {
  assert.equal(parsePersistedModelLockoutState(null), null);
  assert.equal(parsePersistedModelLockoutState("nope"), null);
  assert.equal(parsePersistedModelLockoutState(42), null);
  // Wrong version — future formats must not be half-applied.
  assert.equal(
    parsePersistedModelLockoutState({ version: 99, savedAt: 1, lockouts: [], failures: [] }),
    null
  );
  // Entries with wrong shapes are dropped individually, valid siblings survive.
  const partial = parsePersistedModelLockoutState({
    version: 1,
    savedAt: 1,
    lockouts: [
      [
        "bad",
        {
          reason: REASON,
          until: "soon",
          lockedAt: 1,
          failureCount: 1,
          lastFailureAt: 1,
          resetAfterMs: 1,
        },
      ],
      // No reason: ModelLockoutEntry requires one, so the entry is malformed.
      [
        "no-reason",
        {
          until: Date.now() + 60_000,
          lockedAt: 1,
          failureCount: 1,
          lastFailureAt: 1,
          resetAfterMs: 1,
        },
      ],
      // A wrong-typed optional field is dropped from the entry, not with it.
      [
        "bad-optional",
        {
          reason: REASON,
          until: Date.now() + 60_000,
          lockedAt: 1,
          failureCount: 1,
          lastFailureAt: 1,
          resetAfterMs: 1,
          lastError: 42,
          errorCode: "400",
        },
      ],
      [
        "good",
        {
          reason: REASON,
          until: Date.now() + 60_000,
          lockedAt: 1,
          failureCount: 1,
          lastFailureAt: 1,
          resetAfterMs: 1,
        },
      ],
    ],
    failures: [["bad", { failureCount: "two", lastFailureAt: 1, resetAfterMs: 1 }]],
  });
  assert.ok(partial);
  assert.equal(partial.lockouts.length, 2);
  assert.deepEqual(
    partial.lockouts.map(([key]) => key),
    ["bad-optional", "good"]
  );
  const badOptional = partial.lockouts[0][1];
  assert.equal(badOptional && "lastError" in badOptional, false);
  assert.equal(badOptional && "errorCode" in badOptional, false);
  assert.equal(partial.failures.length, 0);
});

test("a restart wipe then restore keeps the still-active model locked", () => {
  clearAllModelLockouts();

  lockModel("openai", "conn-restart", "gpt-restart", REASON, ACTIVE_COOLDOWN_MS);
  assert.equal(isModelLocked("openai", "conn-restart", "gpt-restart"), true);

  const snap = exportModelLockoutStateForPersistence();
  clearAllModelLockouts(); // simulated restart: both maps are empty again
  assert.equal(isModelLocked("openai", "conn-restart", "gpt-restart"), false);

  const restored = restoreModelLockoutStateForPersistence(snap.lockouts, snap.failures);
  assert.equal(restored, 1);
  assert.equal(isModelLocked("openai", "conn-restart", "gpt-restart"), true);
});

test("a restored lockout keeps its upstream error text and code for the all-cooling-down answer", () => {
  clearAllModelLockouts();

  lockModel("openai", "conn-err", "gpt-err", REASON, ACTIVE_COOLDOWN_MS, {
    lastError: "credit balance too low",
    errorCode: 400,
  });
  const snap = exportModelLockoutStateForPersistence();
  clearAllModelLockouts(); // simulated restart
  restoreModelLockoutStateForPersistence(snap.lockouts, snap.failures);

  const info = getModelLockoutInfo("openai", "conn-err", "gpt-err");
  assert.equal(info?.reason, REASON);
  assert.equal(info?.lastError, "credit balance too low");
  assert.equal(info?.errorCode, 400);
});

test("restore drops already-expired lockouts and out-of-window failure state", () => {
  clearAllModelLockouts();
  const now = Date.now();

  lockModel("openai", "conn-live", "gpt-live", REASON, ACTIVE_COOLDOWN_MS);
  lockModel("openai", "conn-dead", "gpt-dead", REASON, EXPIRED_COOLDOWN_MS);
  const snap = exportModelLockoutStateForPersistence();
  clearAllModelLockouts();

  const restored = restoreModelLockoutStateForPersistence(
    snap.lockouts,
    [
      // Still inside the escalation window — kept.
      [
        "k-live",
        {
          failureCount: 3,
          lastFailureAt: now - 1_000,
          resetAfterMs: 300_000,
          lastCooldownMs: 10_000,
        },
      ],
      // Escalation window long over — restoring it would wrongly keep counts alive.
      [
        "k-dead",
        {
          failureCount: 9,
          lastFailureAt: now - 10 * 60_000,
          resetAfterMs: 300_000,
          lastCooldownMs: 10_000,
        },
      ],
    ],
    now
  );
  assert.equal(restored, 1, "only the still-active lockout re-arms");
  assert.equal(isModelLocked("openai", "conn-live", "gpt-live"), true);
  assert.equal(isModelLocked("openai", "conn-dead", "gpt-dead"), false, "expired stays cleared");
  assert.deepEqual(
    exportModelLockoutStateForPersistence().failures.map(([key]) => key),
    ["k-live"],
    "in-window failure state is kept, the closed-window one is not resurrected"
  );

  // The same window rule on a real key: backdate the live failure state past
  // its own window, restore, and nothing of it comes back (recordModelLockoutFailure
  // would re-derive the window anyway; the contract is that dead weight is not
  // re-armed for the cleanup timer to delete).
  clearAllModelLockouts();
  const live = recordModelLockoutFailure("openai", "conn-esc", "gpt-esc", REASON, 429, 1_000);
  assert.equal(live.failureCount, 1);
  const escSnap = exportModelLockoutStateForPersistence();
  assert.equal(escSnap.failures.length, 1);
  const backdated = escSnap.failures.map(([key, state]) => {
    const stale: ModelFailureState = {
      ...state,
      lastFailureAt: now - state.resetAfterMs - (state.lastCooldownMs ?? 0) - 1_000,
    };
    return [key, stale] as [string, ModelFailureState];
  });
  clearAllModelLockouts();
  restoreModelLockoutStateForPersistence([], backdated, now);
  assert.deepEqual(
    exportModelLockoutStateForPersistence().failures,
    [],
    "a closed escalation window must not be resurrected"
  );
  const after = recordModelLockoutFailure("openai", "conn-esc", "gpt-esc", REASON, 429, 1_000);
  assert.equal(after.failureCount, 1, "and the next failure restarts the count at 1");
});

test("restored failure state keeps escalation across a restart", () => {
  clearAllModelLockouts();

  const first = recordModelLockoutFailure("openai", "conn-esc", "gpt-esc", REASON, 429, 1_000);
  assert.equal(first.failureCount, 1);

  const snap = exportModelLockoutStateForPersistence();
  clearAllModelLockouts(); // simulated restart
  restoreModelLockoutStateForPersistence(snap.lockouts, snap.failures);

  const second = recordModelLockoutFailure("openai", "conn-esc", "gpt-esc", REASON, 429, 1_000);
  assert.equal(
    second.failureCount,
    2,
    "failureCount must continue escalating instead of restarting at 1 after a restart"
  );
});

test("DB snapshot roundtrip survives a simulated restart and drops expired entries", () => {
  clearAllModelLockouts();

  lockModel("openai", "conn-db", "gpt-db", REASON, ACTIVE_COOLDOWN_MS);
  lockModel("openai", "conn-db-old", "gpt-db", REASON, EXPIRED_COOLDOWN_MS);
  assert.equal(saveModelLockoutSnapshotToDb(), true);

  const row = getDbInstance().prepare(SNAPSHOT_SQL).get() as { value: string } | undefined;
  assert.ok(row, "snapshot must be persisted in key_value");
  const stored = JSON.parse(row.value) as { version: number; lockouts: unknown[] };
  assert.equal(stored.version, 1, "the stored payload carries the format version");
  assert.equal(stored.lockouts.length, 2, "a full dump — expired entries are dropped at restore");

  clearAllModelLockouts(); // simulated restart
  assert.equal(isModelLocked("openai", "conn-db", "gpt-db"), false);

  assert.equal(restoreModelLockoutsFromDb(), 1, "only the still-active lockout restores");
  assert.equal(isModelLocked("openai", "conn-db", "gpt-db"), true);
  assert.equal(
    getModelLockoutInfo("openai", "conn-db", "gpt-db")?.reason,
    REASON,
    "a lockout restored from the DB keeps its reason"
  );
  assert.equal(isModelLocked("openai", "conn-db-old", "gpt-db"), false);
});

test("manual reset clears persisted lockouts and failures before a restart", async () => {
  clearAllModelLockouts();
  await updateSettings({ requireLogin: false });

  recordModelLockoutFailure("openai", "conn-reset", "gpt-reset", REASON, 429, ACTIVE_COOLDOWN_MS);
  assert.equal(isModelLocked("openai", "conn-reset", "gpt-reset"), true);
  assert.equal(saveModelLockoutSnapshotToDb(), true);

  const response = await resetResilience(
    new Request("http://localhost/api/resilience/reset", { method: "POST" })
  );
  assert.equal(response.status, 200);
  assert.equal(isModelLocked("openai", "conn-reset", "gpt-reset"), false);

  clearAllModelLockouts(); // simulated restart: empty memory and a fresh DB handle
  resetDbInstance();
  assert.equal(restoreModelLockoutsFromDb(), 0, "the reset must replace the stale DB snapshot");
  assert.deepEqual(exportModelLockoutStateForPersistence(), { lockouts: [], failures: [] });
});

test("restore with no persisted snapshot is a no-op returning 0", () => {
  getDbInstance()
    .prepare("DELETE FROM key_value WHERE namespace = 'resilience' AND key = 'modelLockoutState'")
    .run();
  assert.equal(restoreModelLockoutsFromDb(), 0);
});

test("restore ignores a corrupt or future-version stored payload instead of half-applying it", () => {
  clearAllModelLockouts();
  const db = getDbInstance();
  const write = (value: string) =>
    db
      .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
      .run("resilience", "modelLockoutState", value);

  write("{not json");
  assert.equal(restoreModelLockoutsFromDb(), 0, "corrupt JSON is ignored");

  const now = Date.now();
  write(
    JSON.stringify({
      version: 99,
      savedAt: now,
      lockouts: [
        [
          "k",
          {
            reason: REASON,
            until: now + ACTIVE_COOLDOWN_MS,
            lockedAt: now,
            failureCount: 1,
            lastFailureAt: now,
            resetAfterMs: 1,
          },
        ],
      ],
      failures: [],
    })
  );
  assert.equal(restoreModelLockoutsFromDb(), 0, "a future format is never half-applied");

  db.prepare("DELETE FROM key_value WHERE namespace = 'resilience'").run();
});

test("persistence stays off unless OMNIROUTE_PERSIST_MODEL_LOCKOUTS=1", () => {
  clearAllModelLockouts();
  lockModel("openai", "conn-on", "gpt-on", REASON, ACTIVE_COOLDOWN_MS);
  assert.equal(saveModelLockoutSnapshotToDb(), true, "precondition: a snapshot exists");
  clearAllModelLockouts();

  // Unset is the default: a restart clears every model lockout, as before persistence.
  for (const value of [undefined, "", "0"]) {
    const label = value === undefined ? "unset" : JSON.stringify(value);
    if (value === undefined) delete process.env.OMNIROUTE_PERSIST_MODEL_LOCKOUTS;
    else process.env.OMNIROUTE_PERSIST_MODEL_LOCKOUTS = value;
    try {
      lockModel("openai", "conn-off", "gpt-off", REASON, ACTIVE_COOLDOWN_MS);
      assert.equal(saveModelLockoutSnapshotToDb(), false, `no snapshot is written (${label})`);
      assert.equal(restoreModelLockoutsFromDb(), 0, `nothing is restored (${label})`);
      assert.equal(isModelLocked("openai", "conn-on", "gpt-on"), false);
      assert.equal(startModelLockoutSnapshotInterval(), false, `no snapshot timer (${label})`);
    } finally {
      process.env.OMNIROUTE_PERSIST_MODEL_LOCKOUTS = "1";
    }
  }
  assert.equal(restoreModelLockoutsFromDb(), 1, "with =1 the stored snapshot restores again");
});

test("snapshot interval starts at most once", () => {
  assert.equal(startModelLockoutSnapshotInterval(), true);
  assert.equal(startModelLockoutSnapshotInterval(), false, "second start must be a no-op");
});
