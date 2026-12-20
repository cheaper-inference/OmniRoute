import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-shared-lockouts-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-shared-lockouts-secret";

const ACCOUNT_FALLBACK_PATH = "../../open-sse/services/accountFallback.ts";
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const { shutdownDbInstance } = await import("../../src/lib/db/core.ts");

after(async () => {
  await shutdownDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("accountFallback shares modelLockouts and modelFailureState across duplicated module copies via Symbol.for", async (t) => {
  const copyA = await import(`${ACCOUNT_FALLBACK_PATH}?copy=a`);
  const copyB = await import(`${ACCOUNT_FALLBACK_PATH}?copy=b`);

  t.after(() => {
    copyA.clearAllModelLockouts();
    copyB.clearAllModelLockouts();
  });

  const store = globalThis as unknown as Record<symbol, unknown>;
  const lockoutsMap = store[Symbol.for("omniroute.modelLockouts")];
  const failureMap = store[Symbol.for("omniroute.modelFailureState")];
  assert.ok(lockoutsMap instanceof Map);
  assert.ok(failureMap instanceof Map);

  copyA.clearAllModelLockouts();
  copyA.lockModel(
    "antigravity",
    "conn-shared-1",
    "gemini-3-flash",
    RateLimitReason.QUOTA_EXHAUSTED,
    60_000
  );

  assert.equal(copyB.isModelLocked("antigravity", "conn-shared-1", "gemini-3-flash"), true);
  assert.ok(
    copyB
      .getAllModelLockouts()
      .some((entry) => entry.connectionId === "conn-shared-1" && entry.provider === "antigravity")
  );

  // Failure escalation state must also be shared across module copies.
  const first = copyA.recordModelLockoutFailure(
    "openai",
    "conn-shared-2",
    "gpt-4o",
    RateLimitReason.RATE_LIMIT_EXCEEDED,
    429,
    1_000
  );
  const second = copyB.recordModelLockoutFailure(
    "openai",
    "conn-shared-2",
    "gpt-4o",
    RateLimitReason.RATE_LIMIT_EXCEEDED,
    429,
    1_000
  );
  assert.equal(first.failureCount, 1);
  assert.equal(second.failureCount, 2);

  assert.equal(copyB.clearModelLock("antigravity", "conn-shared-1", "gemini-3-flash"), true);
  assert.equal(copyA.isModelLocked("antigravity", "conn-shared-1", "gemini-3-flash"), false);
});

test("accountFallback preserves #20622 exact model_not_found lock isolation and getRuntimeProviderProfile fallback", async (t) => {
  const mod = await import(`${ACCOUNT_FALLBACK_PATH}?copy=guard`);
  t.after(() => {
    mod.clearAllModelLockouts();
  });

  mod.clearAllModelLockouts();
  mod.lockModel("codex", "conn-codex-1", "codex", "model_not_found", 60_000);

  assert.equal(mod.isModelLocked("codex", "conn-codex-1", "codex"), true);
  assert.equal(mod.isModelLocked("codex", "conn-codex-1", "gpt-5"), false);

  const profile = await mod.getRuntimeProviderProfile("antigravity");
  assert.equal(typeof profile.baseCooldownMs, "number");
  assert.equal(typeof profile.maxCooldownMs, "number");
});
