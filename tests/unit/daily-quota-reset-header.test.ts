/**
 * DAILY_QUOTA_SHORT_FALLBACK_ENABLED promises that an upstream reset header still sets the
 * cooldown. The chat error response is rebuilt with Retry-After only, so X-RateLimit-Reset has
 * to reach the cooldown decision separately.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("daily-quota-reset-header");
const { withDailyQuotaReset } = await import("../../open-sse/services/dailyQuotaResetHeader.ts");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { clearAllModelLockouts, getAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");

const FLAG = "DAILY_QUOTA_SHORT_FALLBACK_ENABLED";
const HOUR_MS = 60 * 60 * 1000;
const DAILY_TEXT = "You have exceeded your daily quota. Please try again tomorrow.";
const TPD_TEXT = "TPD rate limit reached for this model";
const originalFlag = process.env[FLAG];

const epochSeconds = (inMs: number) => String(Math.round((Date.now() + inMs) / 1000));

test.beforeEach(async () => {
  await harness.resetStorage();
  clearAllModelLockouts();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  process.env[FLAG] = "true";
});

test.after(async () => {
  if (originalFlag === undefined) delete process.env[FLAG];
  else process.env[FLAG] = originalFlag;
  await harness.cleanup();
});

/** One chat request against a provider that always answers 429; returns the cooldown it set. */
async function chatWith429(
  message: string,
  headers: Record<string, string>,
  stream: boolean,
  [provider, model] = ["openai", "openai/gpt-4o-mini"]
) {
  const connection = await harness.seedConnection(provider);
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ error: { message } }), {
      status: 429,
      headers: { "Content-Type": "application/json", ...headers },
    })) as typeof fetch;
  const startedAt = Date.now();
  const response = await harness.handleChat(
    harness.buildRequest({
      body: { model, stream, messages: [{ role: "user", content: "hi" }] },
    })
  );
  await response.text();
  const stored = await getProviderConnectionById(connection.id);
  const until = stored?.rateLimitedUntil;
  return {
    response,
    cooldownMs: until ? new Date(String(until)).getTime() - startedAt : 0,
  };
}

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`${mode} chat: a daily-quota 429 waits until X-RateLimit-Reset`, async () => {
    const { response, cooldownMs } = await chatWith429(
      DAILY_TEXT,
      { "retry-after": "0", "x-ratelimit-reset": epochSeconds(2 * HOUR_MS) },
      stream
    );
    assert.equal(response.status, 429);
    assert.ok(
      Math.abs(cooldownMs - 2 * HOUR_MS) < 60_000,
      `cooldown ${cooldownMs} ms, expected the 2 h reset`
    );
    assert.equal(response.headers.get("x-ratelimit-reset"), null);
  });

  test(`${mode} chat: an ordinary 429 does not read X-RateLimit-Reset`, async () => {
    const { cooldownMs } = await chatWith429(
      "Too many requests",
      { "x-ratelimit-reset": epochSeconds(2 * HOUR_MS) },
      stream
    );
    assert.ok(
      cooldownMs > 0 && cooldownMs < 10 * 60_000,
      `cooldown ${cooldownMs} ms, expected the short one`
    );
  });
}

test("chat: a provider that locks one model at a time waits for a reset in 5 minutes", async () => {
  await chatWith429(DAILY_TEXT, { "x-ratelimit-reset": epochSeconds(5 * 60_000) }, false, [
    "openrouter",
    "openrouter/openai/gpt-4o-mini",
  ]);
  const locks = getAllModelLockouts();
  assert.equal(locks.length, 1);
  assert.ok(
    Math.abs(locks[0].remainingMs - 5 * 60_000) < 60_000,
    `model locked for ${locks[0].remainingMs} ms, expected the 5 min reset`
  );
});

test("chat: a daily-quota 429 without a usable reset keeps the short cooldown", async () => {
  const { cooldownMs } = await chatWith429(
    DAILY_TEXT,
    { "x-ratelimit-reset": epochSeconds(-HOUR_MS) },
    false
  );
  assert.ok(
    cooldownMs > 0 && cooldownMs < 10 * 60_000,
    `cooldown ${cooldownMs} ms, expected the short one`
  );
});

test("withDailyQuotaReset accepts seconds, milliseconds and dates, and caps the wait at 24 h", () => {
  const now = Date.UTC(2026, 11, 30, 12, 0, 0);
  const inTwoHours = now + 2 * HOUR_MS;
  const read = (value: string) => {
    const headers = withDailyQuotaReset(
      { "content-type": "application/json" },
      new Headers({ "x-ratelimit-reset": value }),
      { status: 429, errorText: DAILY_TEXT, nowMs: now }
    );
    const reset = new Headers(headers ?? undefined).get("x-ratelimit-reset");
    return reset === null ? null : Number(reset) - now;
  };
  for (const value of [
    String(inTwoHours / 1000),
    String(inTwoHours),
    new Date(inTwoHours).toISOString(),
    new Date(inTwoHours).toUTCString(),
  ]) {
    assert.equal(read(value), 2 * HOUR_MS, value);
  }
  for (const value of [String((now + 90 * 24 * HOUR_MS) / 1000), "9".repeat(30)]) {
    assert.equal(read(value), 24 * HOUR_MS, value);
  }
  for (const value of [
    "soon",
    "0",
    "-5",
    "NaN",
    "Infinity",
    "1e309",
    String((now - HOUR_MS) / 1000),
  ]) {
    assert.equal(read(value), null, value);
  }
});

test("withDailyQuotaReset leaves every other failure as it is", () => {
  const headers = new Headers({ "retry-after": "30" });
  const upstream = new Headers({ "x-ratelimit-reset": epochSeconds(2 * HOUR_MS) });
  const same = (status: number, errorText: string, raw: Headers | null) =>
    assert.equal(withDailyQuotaReset(headers, raw, { status, errorText }), headers);
  same(429, "Too many requests", upstream);
  same(429, TPD_TEXT, upstream);
  same(503, DAILY_TEXT, upstream);
  same(429, DAILY_TEXT, new Headers());
  same(429, DAILY_TEXT, null);

  const merged = withDailyQuotaReset(headers, upstream, { status: 429, errorText: DAILY_TEXT });
  assert.equal(new Headers(merged ?? undefined).get("retry-after"), "30");
  assert.equal(headers.get("x-ratelimit-reset"), null, "the response headers are not changed");

  delete process.env[FLAG];
  same(429, DAILY_TEXT, upstream);
});
