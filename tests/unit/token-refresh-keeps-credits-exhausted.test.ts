// A successful OAuth refresh proves the credential works, not that a spent balance came
// back. While the last provider-limits poll still shows every window spent and the reset
// still ahead, the refresh must not reset a credits_exhausted connection to active.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.NODE_ENV = "test";
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "token-refresh-credits-"));
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/providers.ts");
const { setProviderLimitsCache } = await import("../../src/lib/db/providerLimits.ts");
const { getRefreshRecoveryUpdate } = await import("../../src/lib/tokenHealthCheck.ts");
const { quotaStillExhausted } = await import("../../src/lib/tokenHealthQuotaGuard.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(process.env.DATA_DIR!, { recursive: true, force: true });
});

const HOUR = 3600_000;
const future = () => new Date(Date.now() + 24 * HOUR).toISOString();
const past = () => new Date(Date.now() - HOUR).toISOString();

async function kiroConnection(testStatus: string, credit?: Record<string, unknown>) {
  const conn = await db.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    accessToken: "access",
    refreshToken: "refresh",
    isActive: true,
    testStatus,
    lastError: "You have reached the limit.",
    lastErrorType: "quota_exhausted",
    errorCode: 402,
  });
  const id = (conn as { id: string }).id;
  if (credit) {
    setProviderLimitsCache(id, {
      quotas: { credit },
      plan: "KIRO PRO",
      message: null,
      fetchedAt: new Date().toISOString(),
      source: "scheduled",
    });
  }
  return id;
}

test("a refresh keeps an account parked while its balance is still reported spent", async () => {
  const id = await kiroConnection("credits_exhausted", {
    used: 500,
    total: 500,
    remaining: 0,
    resetAt: future(),
    unlimited: false,
  });
  assert.deepEqual(await getRefreshRecoveryUpdate(id), {});
});

test("a refresh clears the mark once the poll shows balance again", async () => {
  const id = await kiroConnection("credits_exhausted", {
    used: 0,
    total: 500,
    remaining: 500,
    resetAt: future(),
    unlimited: false,
  });
  const update = await getRefreshRecoveryUpdate(id);
  assert.equal(update.testStatus, "active");
  assert.equal(update.errorCode, null);
});

test("a refresh clears the mark once the reported reset has passed", async () => {
  const id = await kiroConnection("credits_exhausted", {
    used: 500,
    total: 500,
    remaining: 0,
    resetAt: past(),
    unlimited: false,
  });
  assert.equal((await getRefreshRecoveryUpdate(id)).testStatus, "active");
});

test("a refresh clears the mark when no quota poll exists", async () => {
  const id = await kiroConnection("credits_exhausted");
  assert.equal((await getRefreshRecoveryUpdate(id)).testStatus, "active");
});

test("a spent poll does not hold back accounts in other states", async () => {
  const id = await kiroConnection("unavailable", {
    used: 500,
    total: 500,
    remaining: 0,
    resetAt: future(),
    unlimited: false,
  });
  assert.equal((await getRefreshRecoveryUpdate(id)).testStatus, "active");
});

test("quotaStillExhausted needs every window spent with a reset ahead", () => {
  const now = Date.now();
  const ahead = new Date(now + HOUR).toISOString();
  const behind = new Date(now - HOUR).toISOString();
  const entry = (quotas: Record<string, unknown> | null) => ({
    quotas,
    plan: null,
    message: null,
    fetchedAt: new Date(now).toISOString(),
  });

  assert.equal(quotaStillExhausted(null, now), false);
  assert.equal(quotaStillExhausted(entry(null), now), false);
  assert.equal(quotaStillExhausted(entry({}), now), false);
  assert.equal(quotaStillExhausted(entry({ credit: { remaining: 0, resetAt: ahead } }), now), true);
  assert.equal(
    quotaStillExhausted(entry({ credit: { remaining: -40, resetAt: ahead } }), now),
    true,
    "an overage balance below zero is still spent"
  );
  assert.equal(
    quotaStillExhausted(entry({ credit: { remaining: 0, resetAt: behind } }), now),
    false
  );
  assert.equal(quotaStillExhausted(entry({ credit: { remaining: 0 } }), now), false);
  assert.equal(
    quotaStillExhausted(entry({ credit: { remaining: 0, resetAt: ahead, unlimited: true } }), now),
    false
  );
  assert.equal(
    quotaStillExhausted(
      entry({
        session: { remainingPercentage: 0, resetAt: ahead },
        weekly: { remainingPercentage: 40, resetAt: ahead },
      }),
      now
    ),
    false,
    "one window with balance is enough to fail open"
  );
  assert.equal(
    quotaStillExhausted(
      entry({
        session: { remainingPercentage: 0, resetAt: ahead },
        weekly: { remainingPercentage: 0, resetAt: ahead },
      }),
      now
    ),
    true
  );
});

test("quotaStillExhausted ignores display-only windows", () => {
  const now = Date.now();
  const ahead = new Date(now + HOUR).toISOString();
  const entry = (quotas: Record<string, unknown> | null) => ({
    quotas,
    plan: null,
    message: null,
    fetchedAt: new Date(now).toISOString(),
  });

  // A spent display-only window alone must not count as exhaustion evidence.
  assert.equal(
    quotaStillExhausted(
      entry({
        codingPlan_byteplus_sub_a_monthly: {
          remaining: 0,
          resetAt: ahead,
          displayOnly: true,
        },
      }),
      now
    ),
    false
  );

  // A real spent window alongside a display-only one still counts.
  assert.equal(
    quotaStillExhausted(
      entry({
        credit: { remaining: 0, resetAt: ahead },
        codingPlan_byteplus_sub_a_monthly: {
          remaining: 0,
          resetAt: ahead,
          displayOnly: true,
        },
      }),
      now
    ),
    true
  );
});
