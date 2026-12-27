import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-resilience-reset-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const { connectionCircuitBreakerName } =
  await import("../../open-sse/services/connectionCircuitBreaker.ts");
const { clearAllModelLockouts, isModelLocked, lockModel, recordModelLockoutFailure } =
  await import("../../open-sse/services/accountFallback.ts");
const { recordCrossKeyModelFailure } =
  await import("../../open-sse/services/accountFallback/crossKeyModelCooldown.ts");
const { POST } = await import("../../src/app/api/resilience/reset/route.ts");

const BREAKERS = {
  openai: "openai",
  "openai conn-1": connectionCircuitBreakerName("openai", "conn-1"),
  "openai conn-2": connectionCircuitBreakerName("openai", "conn-2"),
  anthropic: "anthropic",
};
const LOCKS = [
  ["openai", "conn-1", "gpt-4o"],
  ["openai", "conn-1", "o3"],
  ["openai", "conn-2", "gpt-4o"],
  ["anthropic", "conn-3", "claude-sonnet-4"],
] as const;

test.before(() => updateSettings({ requireLogin: false }));
test.beforeEach(async () => {
  for (const name of Object.values(BREAKERS)) {
    const breaker = getCircuitBreaker(name, { failureThreshold: 1, resetTimeout: 60_000 });
    breaker.reset();
    await breaker.execute(() => Promise.reject(new Error("down"))).catch(() => {});
  }
  clearAllModelLockouts();
  for (const lock of LOCKS) lockModel(...lock, "rate_limit", 60_000);
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const reset = (body?: string) =>
  POST(new Request("http://localhost/api/resilience/reset", { method: "POST", body }));

/** What is still open or locked. */
const left = () => [
  ...Object.entries(BREAKERS)
    .filter(([, name]) => getCircuitBreaker(name).getStatus().state === "OPEN")
    .map(([label]) => label),
  ...LOCKS.filter((lock) => isModelLocked(...lock)).map((lock) => lock.join("/")),
];

test("a reset without a body clears everything", async () => {
  assert.equal(left().length, 8);
  assert.equal((await reset()).status, 200);
  assert.deepEqual(left(), []);
});

test("a reset of one provider leaves the others alone", async () => {
  const response = await reset(JSON.stringify({ provider: "openai", allCooldowns: false }));
  assert.equal(((await response.json()) as { resetCount: number }).resetCount, 3);
  assert.deepEqual(left(), ["anthropic", "anthropic/conn-3/claude-sonnet-4"]);
});

test("a reset of one connection leaves the provider and its other connections alone", async () => {
  await reset(JSON.stringify({ provider: "openai", connectionId: "conn-1" }));
  assert.deepEqual(left(), [
    "openai",
    "openai conn-2",
    "anthropic",
    "openai/conn-2/gpt-4o",
    "anthropic/conn-3/claude-sonnet-4",
  ]);
});

test("a reset of one model only clears its lockouts", async () => {
  await reset(JSON.stringify({ provider: "openai", model: "gpt-4o" }));
  assert.deepEqual(left(), [
    ...Object.keys(BREAKERS),
    "openai/conn-1/o3",
    "anthropic/conn-3/claude-sonnet-4",
  ]);
});

test("a reset of one model clears the lockout of its quota family", async () => {
  lockModel("codex", "conn-4", "gpt-5.1-codex", "quota_exhausted", 60_000);
  await reset(JSON.stringify({ provider: "codex", model: "gpt-5.1-codex" }));
  assert.equal(isModelLocked("codex", "conn-4", "gpt-5.1-codex"), false);
  assert.equal(left().length, 8);
});

test("the cooldown that all connections share goes with its provider or model only", async () => {
  process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED = "true";
  try {
    // no connection has a lockout of its own for this model
    const block = () => {
      for (const connectionId of ["conn-1", "conn-2"]) {
        recordCrossKeyModelFailure({ provider: "openai", connectionId, model: "o4", status: 503 });
      }
    };
    const blocked = () => isModelLocked("openai", "conn-3", "o4");

    for (const scope of [{ model: "o4" }, {}]) {
      block();
      assert.equal(blocked(), true);
      await reset(JSON.stringify({ provider: "openai", ...scope }));
      assert.equal(blocked(), false);
    }

    block();
    lockModel("openai", "conn-1", "o4", "server_error", 60_000);
    await reset(JSON.stringify({ provider: "anthropic" }));
    await reset(JSON.stringify({ provider: "openai", model: "o3" }));
    await reset(JSON.stringify({ provider: "openai", connectionId: "conn-1" }));
    assert.equal(blocked(), true);
  } finally {
    delete process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED;
  }
});

test("a reset forgets the failures of a lockout that has ended", async () => {
  const fail = () =>
    recordModelLockoutFailure("openai", "conn-5", "o4", "server_error", 503, 1, null, {
      exactCooldownMs: 1,
    }).failureCount;
  fail();
  assert.equal(fail(), 2);
  await new Promise((resolve) => setTimeout(resolve, 20));
  await reset(JSON.stringify({ provider: "openai" }));
  assert.equal(fail(), 1);
});

test("a body that names no provider or is not JSON resets nothing", async () => {
  for (const body of [JSON.stringify({ model: "gpt-4o" }), "{"]) {
    assert.equal((await reset(body)).status, 400);
    assert.equal(left().length, 8);
  }
});
