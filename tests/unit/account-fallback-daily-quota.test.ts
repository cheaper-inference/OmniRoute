/**
 * DAILY_QUOTA_SHORT_FALLBACK_ENABLED (default off).
 *
 * A 429 whose body says daily-quota exhaustion, on a provider node with no
 * usable reset time (no daily-reset clock, no upstream Reset header), locks the
 * connection until host-local midnight today. The flag keeps that default
 * exactly; with it on, such a 429 takes the existing short 429 cooldown path
 * instead — the same decision the TPD branch already makes ("no clock, no
 * header — short 429, do not guess midnight"). Real reset signals, configured
 * provider clocks, TPD behaviour and non-429 classifications stay untouched.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

process.env.TZ = "UTC";
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "daily-quota-short-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { checkFallbackError, getMsUntilTomorrow, recordModelLockoutFailure } =
  await import("../../open-sse/services/accountFallback.ts");

test.after(() => {
  resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const FLAG = "DAILY_QUOTA_SHORT_FALLBACK_ENABLED";
const NOW = Date.parse("2026-01-15T12:00:00Z"); // 12 h before UTC midnight
const HOUR_MS = 3_600_000;
const DAILY_TEXT = "You have exceeded your daily quota. Please try again tomorrow.";
const TPD_TEXT = "TPD rate limit exceeded (limit: 200)";

function setFlag(value: string | undefined): void {
  if (value === undefined) delete process.env[FLAG];
  else process.env[FLAG] = value;
}

let connectionSeq = 0;
async function createConnection(): Promise<string> {
  // Unique name per connection: createProviderConnection upserts apikey
  // connections by (provider, name), and a reused name would return the row
  // an earlier test already locked.
  connectionSeq += 1;
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `Daily quota flag test ${connectionSeq}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  return String(connection.id);
}

async function lockHours(id: string): Promise<number> {
  const saved = await getProviderConnectionById(id);
  return (Date.parse(String(saved?.rateLimitedUntil)) - NOW) / HOUR_MS;
}

test("flag off (default): unconfigured daily-quota 429 keeps the host-midnight connection lock", async (t) => {
  t.mock.method(Date, "now", () => NOW);
  setFlag(undefined);
  const id = await createConnection();
  await markAccountUnavailable(id, 429, DAILY_TEXT, "openai", "gpt-4o");
  const hours = await lockHours(id);
  const expected = getMsUntilTomorrow() / HOUR_MS;
  assert.ok(
    Math.abs(hours - expected) < 0.02,
    `locked ${hours.toFixed(2)} h, expected host midnight ${expected.toFixed(2)} h`
  );
});

test("flag on: unconfigured daily-quota 429 takes the short 429 cooldown, not host midnight", async (t) => {
  t.mock.method(Date, "now", () => NOW);
  setFlag("true");
  t.after(() => setFlag(undefined));
  const id = await createConnection();
  await markAccountUnavailable(id, 429, DAILY_TEXT, "openai", "gpt-4o");
  const hours = await lockHours(id);
  assert.ok(hours > 0 && hours <= 0.5, `locked ${hours.toFixed(3)} h, expected at most 0.5 h`);
});

test("flag on: a configured provider reset clock still wins (both flag states)", () => {
  for (const value of [undefined, "true"] as const) {
    setFlag(value);
    const result = checkFallbackError(
      429,
      DAILY_TEXT,
      0,
      "gpt-4o",
      "openai",
      null,
      null,
      null,
      null,
      {
        timezone: "UTC",
        hour: 18,
        nowMs: NOW,
      }
    );
    assert.ok(
      Math.abs(result.cooldownMs - 6 * HOUR_MS) < 60_000,
      `flag=${String(value)}: cooldown ${result.cooldownMs} ms, expected ~6 h to the 18:00 UTC reset`
    );
    assert.equal(result.dailyQuotaExhausted, true);
  }
  setFlag(undefined);
});

test("flag on: an upstream Retry-After header is the reset time; flag off ignores it (legacy)", () => {
  setFlag("true");
  const on = checkFallbackError(
    429,
    DAILY_TEXT,
    0,
    "gpt-4o",
    "openai",
    { "retry-after": "3600" },
    null,
    null,
    null,
    {
      nowMs: NOW,
    }
  );
  assert.ok(
    Math.abs(on.cooldownMs - HOUR_MS) < 60_000,
    `flag on: cooldown ${on.cooldownMs} ms, expected the 1 h Retry-After reset`
  );
  setFlag(undefined);
  const off = checkFallbackError(
    429,
    DAILY_TEXT,
    0,
    "gpt-4o",
    "openai",
    { "retry-after": "3600" },
    null,
    null,
    null,
    {
      nowMs: NOW,
    }
  );
  assert.ok(
    Math.abs(off.cooldownMs - getMsUntilTomorrow()) < 60_000,
    `flag off: cooldown ${off.cooldownMs} ms, expected the legacy host-midnight estimate`
  );
});

for (const retryAfter of ["0", "Thu, 15 Jan 2026 11:00:00 GMT"]) {
  test(`flag on: Retry-After "${retryAfter}" gives no wait, so X-RateLimit-Reset sets it`, () => {
    setFlag("true");
    const cooldown = (headers: Record<string, string>) =>
      checkFallbackError(429, DAILY_TEXT, 0, "gpt-4o", "openai", headers, null, null, null, {
        nowMs: NOW,
      }).cooldownMs;
    const reset = String((NOW + 2 * HOUR_MS) / 1000);
    const withReset = cooldown({ "retry-after": retryAfter, "x-ratelimit-reset": reset });
    assert.ok(
      Math.abs(withReset - 2 * HOUR_MS) < 60_000,
      `cooldown ${withReset} ms, expected the 2 h X-RateLimit-Reset`
    );
    // Without another reset time the 429 keeps the short cooldown.
    const alone = cooldown({ "retry-after": retryAfter });
    assert.ok(alone > 0 && alone <= 0.5 * HOUR_MS, `cooldown ${alone} ms, expected the short one`);
    setFlag(undefined);
  });
}

test("flag on: a non-429 daily-quota error keeps the host-midnight fallback", () => {
  setFlag("true");
  const result = checkFallbackError(
    403,
    DAILY_TEXT,
    0,
    null,
    "tz-thread-prov",
    null,
    null,
    null,
    null,
    undefined
  );
  assert.ok(
    Math.abs(result.cooldownMs - getMsUntilTomorrow()) < 60_000,
    `403 daily text: cooldown ${result.cooldownMs} ms, expected the legacy host-midnight estimate`
  );
  setFlag(undefined);
});

test("flag on: TPD 429 behaviour is unchanged (no clock → short, header → header)", () => {
  setFlag("true");
  const noClock = checkFallbackError(
    429,
    TPD_TEXT,
    0,
    "gpt-4o",
    "openai",
    null,
    null,
    null,
    null,
    undefined
  );
  assert.ok(
    noClock.cooldownMs > 0 && noClock.cooldownMs <= 0.5 * HOUR_MS,
    `TPD without clock: cooldown ${noClock.cooldownMs} ms, expected the short 429 path`
  );
  const header = checkFallbackError(
    429,
    TPD_TEXT,
    0,
    "gpt-4o",
    "openai",
    { "retry-after": "1800" },
    null,
    null,
    null,
    {}
  );
  assert.ok(
    Math.abs(header.cooldownMs - 0.5 * HOUR_MS) < 60_000,
    `TPD with Retry-After: cooldown ${header.cooldownMs} ms, expected the 30 min header reset`
  );
  setFlag(undefined);
});

test("flag on: the model-lock midnight fallback stays capped by the operator maxCooldownMs", (t) => {
  t.mock.method(Date, "now", () => NOW);
  setFlag("true");
  t.after(() => setFlag(undefined));
  const lockout = recordModelLockoutFailure(
    "openai",
    "daily-quota-flag-model-lock",
    "gpt-4o",
    "quota_exhausted",
    429,
    120_000,
    null,
    { maxCooldownMs: 1_800_000 }
  );
  assert.ok(
    lockout.cooldownMs <= 1_800_000,
    `model lock ${lockout.cooldownMs} ms exceeds the 30 min operator cap`
  );
});
