/**
 * B12: per-provider internal cap on the upstream `Retry-After` header.
 *
 * The cap is an optional field on `providerQuotaOverrides[provider]`
 * (`retryAfterHeaderMaxSeconds`), resolved into the effective provider profile as
 * `retryAfterHeaderMaxMs`. It bounds ONLY a fresh internal wait taken from the
 * Retry-After header; explicit rules, quota-window paths and X-RateLimit-Reset keep
 * their own durations. Empty (no override) keeps the legacy behavior byte for byte.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-retry-after-cap-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { checkFallbackError, getProviderProfile, getRuntimeProviderProfile } =
  await import("../../open-sse/services/accountFallback.ts");
const { readCappedUpstreamRetryAfterMs, resolveRetryAfterHeaderMaxMs, resolveRetryAfterResetAtMs } =
  await import("../../open-sse/services/upstreamRetryAfter.ts");
const { parseUpstreamError } = await import("../../open-sse/utils/error.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

const NOW = Date.parse("2026-11-28T12:00:00Z");
const HOUR_MS = 3_600_000;
const CAP_MS = 1_800_000;

function cappedProfile(provider: string, retryAfterHeaderMaxMs: number = CAP_MS) {
  return { ...getProviderProfile(provider), useUpstreamRetryHints: true, retryAfterHeaderMaxMs };
}
function plainProfile(provider: string) {
  return { ...getProviderProfile(provider), useUpstreamRetryHints: true };
}

// --- readCappedUpstreamRetryAfterMs ---

test("readCappedUpstreamRetryAfterMs caps whole seconds and keeps smaller waits exact", () => {
  assert.equal(
    readCappedUpstreamRetryAfterMs(new Headers({ "Retry-After": "7200" }), CAP_MS, NOW),
    CAP_MS
  );
  assert.equal(readCappedUpstreamRetryAfterMs({ "retry-after": "7" }, CAP_MS, NOW), 7_000);
  assert.equal(readCappedUpstreamRetryAfterMs({ "Retry-After": " 90 " }, CAP_MS, NOW), 90_000);
});

test("readCappedUpstreamRetryAfterMs saturates absurd values instead of overflowing", () => {
  assert.equal(
    readCappedUpstreamRetryAfterMs({ "retry-after": "9".repeat(40) }, CAP_MS, NOW),
    CAP_MS
  );
});

test("readCappedUpstreamRetryAfterMs reads an HTTP date against ONE supplied instant", () => {
  const twoHoursAhead = new Date(NOW + 2 * HOUR_MS).toUTCString();
  assert.equal(
    readCappedUpstreamRetryAfterMs({ "retry-after": twoHoursAhead }, CAP_MS, NOW),
    CAP_MS
  );
  const tenSecondsAhead = new Date(NOW + 10_000).toUTCString();
  assert.equal(
    readCappedUpstreamRetryAfterMs({ "retry-after": tenSecondsAhead }, CAP_MS, NOW),
    10_000
  );
});

test("readCappedUpstreamRetryAfterMs discards invalid, zero, negative and expired values", () => {
  const expired = new Date(NOW - HOUR_MS).toUTCString();
  for (const value of ["60junk", "-1", "0", "1.5", "", "   ", "abc", "12 junk", expired]) {
    assert.equal(
      readCappedUpstreamRetryAfterMs({ "retry-after": value }, CAP_MS, NOW),
      null,
      `value ${JSON.stringify(value)} must be discarded`
    );
  }
  assert.equal(readCappedUpstreamRetryAfterMs({}, CAP_MS, NOW), null);
  assert.equal(readCappedUpstreamRetryAfterMs(null, CAP_MS, NOW), null);
  assert.equal(readCappedUpstreamRetryAfterMs(undefined, CAP_MS, NOW), null);
});

// --- resolveRetryAfterResetAtMs ---

test("resolveRetryAfterResetAtMs keeps the legacy reading when no ceiling is given", () => {
  assert.equal(resolveRetryAfterResetAtMs({ "retry-after": "7200" }, NOW), NOW + 7_200_000);
  assert.equal(resolveRetryAfterResetAtMs({ "Retry-After": "-1" }, NOW), NOW - 1_000);
  const date = new Date(NOW - HOUR_MS).toUTCString();
  assert.equal(resolveRetryAfterResetAtMs({ "retry-after": date }, NOW), NOW - HOUR_MS);
  assert.equal(resolveRetryAfterResetAtMs({}, NOW), null);
  assert.equal(resolveRetryAfterResetAtMs({ "retry-after": "abc" }, NOW), null);
});

test("resolveRetryAfterResetAtMs applies the ceiling and discards invalid values when given", () => {
  assert.equal(resolveRetryAfterResetAtMs({ "retry-after": "7200" }, NOW, CAP_MS), NOW + CAP_MS);
  assert.equal(resolveRetryAfterResetAtMs({ "retry-after": "-1" }, NOW, CAP_MS), null);
});

// --- resolveRetryAfterHeaderMaxMs ---

test("resolveRetryAfterHeaderMaxMs is empty by default and converts configured seconds", () => {
  assert.equal(resolveRetryAfterHeaderMaxMs("openai", { providerQuotaOverrides: {} }), undefined);
  assert.equal(resolveRetryAfterHeaderMaxMs(null, { providerQuotaOverrides: {} }), undefined);
  assert.equal(
    resolveRetryAfterHeaderMaxMs("openai", {
      providerQuotaOverrides: { openai: { rpm: 30 } },
    }),
    undefined
  );
  assert.equal(
    resolveRetryAfterHeaderMaxMs("openai", {
      providerQuotaOverrides: { openai: { retryAfterHeaderMaxSeconds: 1800 } },
    }),
    1_800_000
  );
  assert.equal(
    resolveRetryAfterHeaderMaxMs("other", {
      providerQuotaOverrides: { openai: { retryAfterHeaderMaxSeconds: 1800 } },
    }),
    undefined
  );
});

// --- checkFallbackError ---

test("caps a Retry-After upstream wait by profile and preserves the profile without a cap", () => {
  const headers = new Headers({ "Retry-After": "7200" });
  const capped = checkFallbackError(429, null, 0, null, "openai", headers, cappedProfile("openai"));
  assert.equal(capped.cooldownMs, CAP_MS);
  assert.equal(capped.usedUpstreamRetryHint, true);
  const normal = checkFallbackError(429, null, 0, null, "openai", headers, plainProfile("openai"));
  assert.equal(normal.cooldownMs, 7_200_000);
});

test("caps a future HTTP-date Retry-After two hours ahead", (t) => {
  t.mock.method(Date, "now", () => NOW);
  const headers = { "retry-after": new Date(NOW + 2 * HOUR_MS).toUTCString() };
  const capped = checkFallbackError(429, null, 0, null, "openai", headers, cappedProfile("openai"));
  assert.equal(capped.cooldownMs, CAP_MS);
});

test("a small Retry-After keeps its exact duration while the clock advances between reads", (t) => {
  let clock = NOW;
  t.mock.method(Date, "now", () => clock++);
  const out = checkFallbackError(
    429,
    null,
    0,
    null,
    "openai",
    { "retry-after": "7" },
    cappedProfile("openai")
  );
  assert.equal(out.cooldownMs, 7_000);
});

test("two providers of the same category: only the one with a cap is shortened", async () => {
  await settingsDb.updateSettings({
    resilienceSettings: {
      providerQuotaOverrides: { openai: { retryAfterHeaderMaxSeconds: 1800 } },
    },
  });
  const withCap = await getRuntimeProviderProfile("openai");
  const withoutCap = await getRuntimeProviderProfile("groq");
  assert.equal(withCap.retryAfterHeaderMaxMs, 1_800_000);
  assert.equal(withoutCap.retryAfterHeaderMaxMs, undefined);
  const headers = { "retry-after": "7200" };
  const a = checkFallbackError(429, null, 0, null, "openai", headers, {
    ...withCap,
    useUpstreamRetryHints: true,
  });
  const b = checkFallbackError(429, null, 0, null, "groq", headers, {
    ...withoutCap,
    useUpstreamRetryHints: true,
  });
  assert.equal(a.cooldownMs, 1_800_000);
  assert.equal(b.cooldownMs, 7_200_000);
});

test("provider aliases resolve to the canonical provider's configured cap", async () => {
  await settingsDb.updateSettings({
    resilienceSettings: {
      providerQuotaOverrides: { codex: { retryAfterHeaderMaxSeconds: 600 } },
    },
  });
  const viaAlias = await getRuntimeProviderProfile("cx");
  assert.equal(viaAlias.retryAfterHeaderMaxMs, 600_000);
});

test("ignora Retry-After invalido e usa o reset valido", (t) => {
  t.mock.method(Date, "now", () => NOW);
  const resetAtSeconds = Math.floor((NOW + 2 * HOUR_MS) / 1000);
  const expired = new Date(NOW - HOUR_MS).toUTCString();
  for (const retryAfter of ["60junk", "-1", "0", expired]) {
    const out = checkFallbackError(
      429,
      null,
      0,
      null,
      "openai",
      { "retry-after": retryAfter, "x-ratelimit-reset": String(resetAtSeconds) },
      cappedProfile("openai")
    );
    // The independent reset keeps its ORIGINAL duration: the cap never touches it.
    assert.equal(out.cooldownMs, 2 * HOUR_MS, `Retry-After ${JSON.stringify(retryAfter)}`);
    assert.equal(out.usedUpstreamRetryHint, true);
    assert.equal(out.retryHintSource, "header");
  }
});

test("a valid X-RateLimit-Reset alone is never capped", (t) => {
  t.mock.method(Date, "now", () => NOW);
  const resetAtSeconds = Math.floor((NOW + 2 * HOUR_MS) / 1000);
  const out = checkFallbackError(
    429,
    null,
    0,
    null,
    "openai",
    { "x-ratelimit-reset": String(resetAtSeconds) },
    cappedProfile("openai")
  );
  assert.equal(out.cooldownMs, 2 * HOUR_MS);
});

test("a discarded Retry-After without a reset falls back to the profile backoff", () => {
  const out = checkFallbackError(
    429,
    null,
    0,
    null,
    "openai",
    { "retry-after": "60junk" },
    cappedProfile("openai")
  );
  assert.equal(out.usedUpstreamRetryHint, false);
});

test("preserva janelas de quota e regras explicitas", (t) => {
  t.mock.method(Date, "now", () => NOW);
  const headers = { "retry-after": "7200" };

  // Explicit 6 h rule (agentrouter model-access refusal) keeps its own deadline.
  const explicit = checkFallbackError(
    403,
    "无权访问模型 claude-opus-5",
    0,
    null,
    "agentrouter",
    headers,
    cappedProfile("agentrouter")
  );
  assert.equal(explicit.cooldownMs, 21_600_000);
  assert.equal(explicit.baseCooldownMs, 21_600_000);

  // Weekly usage cap: the quota-window path never reads the cap.
  const weeklyText = "you (account) have reached your weekly usage limit";
  const weeklyCapped = checkFallbackError(
    429,
    weeklyText,
    0,
    null,
    "ollama-cloud",
    headers,
    cappedProfile("ollama-cloud")
  );
  const weeklyPlain = checkFallbackError(
    429,
    weeklyText,
    0,
    null,
    "ollama-cloud",
    headers,
    plainProfile("ollama-cloud")
  );
  assert.equal(weeklyCapped.cooldownMs, weeklyPlain.cooldownMs);
  assert.ok(weeklyCapped.cooldownMs > CAP_MS, `weekly window ${weeklyCapped.cooldownMs}`);

  // Daily TPD quota with a header reset: the reset keeps its full duration.
  const tpdText = "request reached organization TPD rate limit, current: 1537190, limit: 1500000";
  const tpd = checkFallbackError(
    429,
    tpdText,
    0,
    null,
    "openai-compatible-chat-e2971611-bc02-4c37-8fc5-39b8e3906fdf",
    headers,
    cappedProfile("openai-compatible-chat-e2971611-bc02-4c37-8fc5-39b8e3906fdf")
  );
  assert.equal(tpd.dailyQuotaExhausted, true);
  assert.equal(tpd.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(tpd.cooldownMs, 7_200_000);
});

// --- parseUpstreamError (the shared streaming / retry parser) ---

function upstream429(retryAfter: string) {
  return new Response(JSON.stringify({ error: { message: "slow down" } }), {
    status: 429,
    headers: { "content-type": "application/json", "retry-after": retryAfter },
  });
}

test("parseUpstreamError keeps the legacy Retry-After when no cap is passed", async () => {
  const parsed = await parseUpstreamError(upstream429("7200"), "openai");
  assert.equal(parsed.retryAfterMs, 7_200_000);
});

test("parseUpstreamError splits the client wait from the capped internal wait", async () => {
  // Cap 60 s, upstream Retry-After 3600: the client-facing value stays 3600 s; only the
  // internal wait (cooldown, lockout, rotation, key health) is bounded.
  const parsed = await parseUpstreamError(upstream429("3600"), "openai", 60_000);
  assert.equal(parsed.retryAfterMs, 3_600_000);
  assert.equal(parsed.internalRetryAfterMs, 60_000);
  const small = await parseUpstreamError(upstream429("45"), "openai", CAP_MS);
  assert.equal(small.retryAfterMs, 45_000);
  assert.equal(small.internalRetryAfterMs, 45_000);
  const plain = await parseUpstreamError(upstream429("3600"), "openai");
  assert.equal(plain.retryAfterMs, 3_600_000);
  assert.equal(plain.internalRetryAfterMs, 3_600_000);
});

test("parseUpstreamError discards an invalid header for the internal wait only", async () => {
  const parsed = await parseUpstreamError(upstream429("60junk"), "openai", CAP_MS);
  assert.equal(parsed.internalRetryAfterMs, null);
  const legacy = await parseUpstreamError(upstream429("60junk"), "openai");
  assert.equal(parsed.retryAfterMs, legacy.retryAfterMs, "client-facing value is unchanged");
});

test("parseUpstreamError does not cap a wait that came from the body", async () => {
  const response = new Response(
    JSON.stringify({ error: { message: "Rate limited. Please retry after 7200s" } }),
    { status: 429, headers: { "content-type": "application/json" } }
  );
  const parsed = await parseUpstreamError(response, "openai", CAP_MS);
  assert.notEqual(parsed.retryAfterMs, CAP_MS);
  assert.equal(parsed.internalRetryAfterMs, parsed.retryAfterMs);
});
