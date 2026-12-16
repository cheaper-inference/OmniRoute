/**
 * A 404 model lockout locks the bare model, not the quota family.
 *
 * The combo path records a 404 with classifyLockoutReason(404) = "unknown" and the
 * default scope (quota_family). recordModelLockoutFailure keyed its failure state on
 * the bare model (getModelLockKey narrows status 404), but lockModel rebuilt the key
 * without the status, so the lock itself landed on the family key: one missing
 * codex model parked every gpt-5* model of the connection.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { ComboLogger } from "../../open-sse/services/combo/types.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-lockout-404-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-lockout-404-secret"; // pragma: allowlist secret

const core = await import("../../src/lib/db/core.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");

const {
  recordModelLockoutFailure,
  isModelLocked,
  getModelLockoutInfo,
  getAllModelLockouts,
  clearAllModelLockouts,
  classifyLockoutReason,
} = await import("../../open-sse/services/accountFallback.ts");

const CONN = "conn-404-1";

test.beforeEach(() => clearAllModelLockouts());
test.after(() => {
  clearAllModelLockouts();
  try {
    core.resetDbInstance();
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {}
});

test("codex 404 (combo reason) locks only the missing model", () => {
  const reason = classifyLockoutReason(404, '{"error":{"message":"model not found"}}');
  const lock = recordModelLockoutFailure("codex", CONN, "gpt-5.6-luna", reason, 404, 120_000);
  assert.ok(lock.cooldownMs > 0);
  assert.equal(isModelLocked("codex", CONN, "gpt-5.6-luna"), true, "the 404 model is locked");
  assert.equal(isModelLocked("codex", CONN, "gpt-5.6-sol"), false, "sibling codex model stays");
  assert.equal(isModelLocked("codex", CONN, "gpt-5.6-terra"), false);
});

test("antigravity 404 locks only the missing model, not its quota family", () => {
  recordModelLockoutFailure("antigravity", CONN, "gemini-3-pro-high", "unknown", 404, 120_000);
  assert.equal(isModelLocked("antigravity", CONN, "gemini-3-pro-high"), true);
  assert.equal(isModelLocked("antigravity", CONN, "gemini-3-pro-low"), false);
});

test("repeated 404s escalate on the same key the lock lives on", () => {
  const originalNow = Date.now;
  try {
    let fakeNow = originalNow();
    Date.now = () => fakeNow;
    recordModelLockoutFailure("codex", CONN, "gpt-5.6-luna", "unknown", 404, 1000, null, {
      maxCooldownMs: 60_000,
    });
    fakeNow += 1100;
    const second = recordModelLockoutFailure(
      "codex",
      CONN,
      "gpt-5.6-luna",
      "unknown",
      404,
      1000,
      null,
      { maxCooldownMs: 60_000 }
    );
    assert.equal(second.failureCount, 2);
    assert.equal(getModelLockoutInfo("codex", CONN, "gpt-5.6-luna")?.failureCount, 2);
    const keys = getAllModelLockouts().map((l: { model: string }) => l.model);
    assert.deepEqual(keys, ["gpt-5.6-luna"], "one lock, on the bare model");
  } finally {
    Date.now = originalNow;
  }
});

test("codex 429 still locks the whole quota scope (unchanged)", () => {
  recordModelLockoutFailure("codex", CONN, "gpt-5.6-luna", "rate_limit", 429, 120_000);
  assert.equal(isModelLocked("codex", CONN, "gpt-5.6-sol"), true);
});

test("handleComboChat: a 404 on one codex model leaves a sibling combo dispatchable", async () => {
  const settings = {
    modelLockout: {
      enabled: true,
      errorCodes: [404],
      baseCooldownMs: 120_000,
      maxCooldownMs: 1_800_000,
      maxBackoffSteps: 10,
      useExponentialBackoff: true,
    },
  };
  const log = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };
  const run = (model: string, status: number) =>
    handleComboChat({
      body: {},
      combo: {
        name: `scope-404-${model}`,
        strategy: "priority",
        models: [`codex/${model}`],
        config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
      },
      handleSingleModel: async () =>
        new Response(
          JSON.stringify(
            status === 200
              ? { ok: true }
              : { error: { message: `The model '${model}' does not exist` } }
          ),
          { status, headers: { "content-type": "application/json" } }
        ),
      isModelAvailable: async () => true,
      log: log as unknown as ComboLogger,
      settings,
      allCombos: null,
    });

  const failed = await run("gpt-5.6-luna", 404);
  assert.notEqual(failed.status, 200);
  assert.equal(isModelLocked("codex", "", "gpt-5.6-luna"), true, "the missing model is locked");
  assert.equal(isModelLocked("codex", "", "gpt-5.6-sol"), false, "its sibling is not");

  const ok = await run("gpt-5.6-sol", 200);
  assert.equal(ok.status, 200, "the sibling model still dispatches");
});
