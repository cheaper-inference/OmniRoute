import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../../helpers/callLogSettle.ts";

// #21831 — a Gemini 429 carries structured quota metadata (QuotaFailure.quotaId, RetryInfo
// delay, reset ETA) that OmniRoute already parses to drive cooldowns, but never persisted.
// Operators could not tell a per-minute throttle from a per-day exhaustion after the fact.
// These tests pin the three layers: the parser, the per-attempt context, and the call-log row.

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quota-metadata-21831-"));
process.env.DATA_DIR = dir;

const { parseGoogleQuotaViolations, googleDailyQuotaIds } =
  await import("../../../open-sse/services/retryAfterJson.ts");
const {
  noteQuotaMetadata,
  readQuotaMetadata,
  readResilienceActions,
  runWithResilienceActionsContext,
} = await import("../../../src/lib/usage/resilienceActionsContext.ts");
const { saveCallLog, getCallLogs, getCallLogById, waitForCallLogSaves } =
  await import("../../../src/lib/usage/callLogs.ts");
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../../open-sse/handlers/chatCore.ts");
const { noteQuotaMetadataFromError } =
  await import("../../../open-sse/services/accountFallback.ts");
const { googleDailyQuotaCooldownMs } =
  await import("../../../open-sse/services/googleDailyQuota.ts");

test.after(async () => {
  await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
});

const QUOTA_FAILURE = "type.googleapis.com/google.rpc.QuotaFailure";
const RETRY_INFO = "type.googleapis.com/google.rpc.RetryInfo";

function gemini429(quotaId: string, retryDelay: string): string {
  return JSON.stringify({
    error: {
      code: 429,
      message: "You exceeded your current quota",
      status: "RESOURCE_EXHAUSTED",
      details: [
        { "@type": QUOTA_FAILURE, violations: [{ quotaId, quotaSubject: "projects/1" }] },
        { "@type": RETRY_INFO, retryDelay },
      ],
    },
  });
}

const PER_MINUTE = gemini429("GenerateRequestsPerMinutePerProjectPerModel-FreeTier", "12s");
const PER_DAY = gemini429("GenerateRequestsPerDayPerProjectPerModel-FreeTier", "31719s");

for (const stream of [false, true]) {
  for (const [window, upstreamBody, retryDelayMs] of [
    ["per_minute", PER_MINUTE, 12_000],
    ["per_day", PER_DAY, 31_719_000],
  ] as const) {
    test(`chatCore writes Gemini ${window} quota metadata with stream=${stream}`, async (t) => {
      const providerFetch = t.mock.method(
        globalThis,
        "fetch",
        async () =>
          new Response(upstreamBody, {
            status: 429,
            headers: { "content-type": "application/json" },
          })
      );
      const model = "gemini-2.5-flash";
      const body = { model, stream, messages: [{ role: "user", content: "hi" }] };
      const previousRows = await getCallLogs({ provider: "gemini" });
      const started = Date.now();
      const result = await handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider: "gemini", model, extendedContext: false },
        credentials: { apiKey: "test-gemini-key", providerSpecificData: {} },
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body,
          headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
        },
      });
      const ended = Date.now();
      assert.ok(providerFetch.mock.callCount() > 0, "the Gemini executor reached upstream");
      assert.equal(result.status, 429);
      assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
      const rows = await getCallLogs({ provider: "gemini" });
      const newRows = rows.filter((row) => !previousRows.some(({ id }) => id === row.id));
      assert.equal(newRows.length, 1);
      const detail = await getCallLogById(newRows[0].id);
      assert.equal(detail?.status, 429);
      assert.equal(
        detail?.quota?.id,
        `GenerateRequestsPer${window === "per_day" ? "Day" : "Minute"}PerProjectPerModel-FreeTier`
      );
      assert.equal(detail?.quota?.window, window);
      assert.equal(detail?.quota?.retryDelayMs, retryDelayMs);
      const firstWait =
        window === "per_day" ? googleDailyQuotaCooldownMs({ nowMs: started }) : retryDelayMs;
      const lastWait =
        window === "per_day" ? googleDailyQuotaCooldownMs({ nowMs: ended }) : retryDelayMs;
      const resetAtMs = detail?.quota?.resetAtMs ?? 0;
      assert.ok(resetAtMs >= started + firstWait && resetAtMs <= ended + lastWait);
    });
  }
}

test("a PerMinute 429 and a PerDay 429 report distinct quota windows", () => {
  assert.deepEqual(parseGoogleQuotaViolations(PER_MINUTE), [
    {
      quotaId: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
      window: "per_minute",
    },
  ]);
  assert.deepEqual(parseGoogleQuotaViolations(PER_DAY), [
    {
      quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier",
      window: "per_day",
    },
  ]);
  // The pre-existing PerDay extractor keeps its narrower contract.
  assert.deepEqual(googleDailyQuotaIds(PER_MINUTE), []);
  assert.deepEqual(googleDailyQuotaIds(PER_DAY), [
    "GenerateRequestsPerDayPerProjectPerModel-FreeTier",
  ]);
});

test("a 503 body, a plain message and malformed JSON report no quota violation", () => {
  const unavailable = JSON.stringify({
    error: { code: 503, message: "The model is overloaded", status: "UNAVAILABLE" },
  });
  assert.deepEqual(parseGoogleQuotaViolations(unavailable), []);
  assert.deepEqual(parseGoogleQuotaViolations("429 quota exceeded, retry later"), []);
  assert.deepEqual(parseGoogleQuotaViolations("{nope"), []);
  assert.deepEqual(parseGoogleQuotaViolations(null), []);
});

test("quota metadata is scoped to the attempt store and never overloads resilience_actions", () => {
  assert.equal(readQuotaMetadata(), null, "no store open → nothing to read");
  const seen = runWithResilienceActionsContext(() => {
    noteQuotaMetadata({
      quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier",
      quotaWindow: "per_day",
      retryDelayMs: 31_719_000,
      resetAtMs: 1_800_000_000_000,
    });
    return {
      quota: readQuotaMetadata(),
      // The compact counters JSON stays exactly as before: this is a separate column set.
      actions: readResilienceActions(),
    };
  });
  assert.deepEqual(seen.quota, {
    quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier",
    quotaWindow: "per_day",
    retryDelayMs: 31_719_000,
    resetAtMs: 1_800_000_000_000,
  });
  assert.equal(seen.actions, null, "a quota note is not a resilience action");
  assert.equal(readQuotaMetadata(), null, "the note does not leak past its attempt");
});

test("noteQuotaMetadata is a no-op outside a store and ignores invalid values", () => {
  noteQuotaMetadata({ quotaId: "x", quotaWindow: "per_day" });
  assert.equal(readQuotaMetadata(), null);
  const cleaned = runWithResilienceActionsContext(() => {
    noteQuotaMetadata({ quotaId: "", quotaWindow: "hourly" as never, retryDelayMs: -5 });
    return readQuotaMetadata();
  });
  assert.equal(cleaned, null);
});

test("a zero RetryInfo delay is kept as 0 instead of being dropped", () => {
  const seen = runWithResilienceActionsContext(() => {
    noteQuotaMetadata({
      quotaId: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
      quotaWindow: "per_minute",
      retryDelayMs: 0,
    });
    return readQuotaMetadata();
  });
  assert.equal(seen?.retryDelayMs, 0);
});

test("the 429 classifier records the parsed window and reset ETA on the attempt", () => {
  const nowMs = Date.UTC(2026, 11, 1, 0, 0, 0);
  const perMinute = runWithResilienceActionsContext(() => {
    noteQuotaMetadataFromError(429, PER_MINUTE, null, nowMs);
    return readQuotaMetadata();
  });
  assert.deepEqual(perMinute, {
    quotaId: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
    quotaWindow: "per_minute",
    retryDelayMs: 12_000,
    resetAtMs: nowMs + 12_000,
  });

  const perDay = runWithResilienceActionsContext(() => {
    noteQuotaMetadataFromError(429, PER_DAY, null, nowMs);
    return readQuotaMetadata();
  });
  assert.equal(perDay?.quotaWindow, "per_day");
  assert.equal(perDay?.retryDelayMs, 31_719_000);
  // A daily window parks the key until the quota day resets (bounded by the documented 25 h
  // cap), not merely until the RetryInfo delay, so the ETA is a real future instant.
  const dailyEta = perDay?.resetAtMs ?? 0;
  assert.ok(dailyEta > nowMs, `expected a future daily reset ETA, got ${dailyEta}`);
  assert.ok(
    dailyEta - nowMs <= 25 * 60 * 60 * 1000,
    `expected the ETA within the 25 h cap, got ${(dailyEta - nowMs) / 3_600_000} h`
  );

  const unavailable = runWithResilienceActionsContext(() => {
    noteQuotaMetadataFromError(
      503,
      JSON.stringify({ error: { code: 503, message: "overloaded", details: [] } }),
      null,
      nowMs
    );
    return readQuotaMetadata();
  });
  assert.equal(unavailable, null, "a 503 records no quota metadata");
});

test("the call-log row persists the 429 quota fields and exposes them on the detail API", async () => {
  await runWithResilienceActionsContext(async () => {
    noteQuotaMetadata({
      quotaId: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
      quotaWindow: "per_minute",
      retryDelayMs: 12_000,
      resetAtMs: 1_800_000_012_000,
    });
    await saveCallLog({
      id: "quota-21831-per-minute",
      provider: "gemini",
      model: "gemini-4-hydrogen",
      status: 429,
      error: "You exceeded your current quota",
      timestamp: "2026-12-01T00:00:00.000Z",
    });
  });

  const row = await getCallLogById("quota-21831-per-minute");
  assert.ok(row, "the call-log row was written");
  assert.deepEqual(row?.quota, {
    id: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
    window: "per_minute",
    retryDelayMs: 12_000,
    resetAtMs: 1_800_000_012_000,
  });
});

test("a 503 attempt persists no quota fields", async () => {
  await runWithResilienceActionsContext(async () => {
    await saveCallLog({
      id: "quota-21831-503",
      provider: "gemini",
      model: "gemini-4-hydrogen",
      status: 503,
      error: "The model is overloaded",
      timestamp: "2026-12-01T00:00:01.000Z",
    });
  });

  const row = await getCallLogById("quota-21831-503");
  assert.ok(row, "the call-log row was written");
  assert.equal(row?.quota, null);
});

test("a body-level retry hint gives an ETA but is not labelled as a RetryInfo delay", () => {
  const nowMs = Date.UTC(2026, 11, 1, 0, 0, 0);
  // QuotaFailure + `error.retry_after_ms` (no google.rpc.RetryInfo detail).
  const body = JSON.stringify({
    error: {
      code: 429,
      message: "quota",
      retry_after_ms: 12_000,
      details: [
        {
          "@type": QUOTA_FAILURE,
          violations: [{ quotaId: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier" }],
        },
      ],
    },
  });
  const seen = runWithResilienceActionsContext(() => {
    noteQuotaMetadataFromError(429, body, null, nowMs);
    return readQuotaMetadata();
  });
  assert.equal(seen?.quotaWindow, "per_minute");
  assert.equal(seen?.retryDelayMs, undefined, "a body hint is not a RetryInfo retryDelay");
  assert.equal(seen?.resetAtMs, nowMs + 12_000, "the ETA still uses the hint");
});

test("the stored per-day ETA uses the same reset configuration as the cooldown", () => {
  const nowMs = Date.UTC(2026, 11, 1, 0, 0, 0);
  // UTC 03:00 is a different instant than the default midnight-Pacific clock.
  const configured = { timezone: "UTC", hour: 3, nowMs };
  const seen = runWithResilienceActionsContext(() => {
    noteQuotaMetadataFromError(429, PER_DAY, configured);
    return readQuotaMetadata();
  });
  assert.equal(
    seen?.resetAtMs,
    nowMs + googleDailyQuotaCooldownMs(configured),
    "reset_at must match the deadline the key is parked until"
  );
});

test("a per-day violation beyond the output cap still survives truncation", () => {
  const perMinute = Array.from({ length: 10 }, (_, index) => ({
    quotaId: `GenerateRequestsPerMinutePerProjectPerModel-FreeTier-${index}`,
  }));
  const body = JSON.stringify({
    error: {
      code: 429,
      details: [
        {
          "@type": QUOTA_FAILURE,
          violations: [
            ...perMinute,
            { quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier" },
          ],
        },
      ],
    },
  });
  const violations = parseGoogleQuotaViolations(body);
  assert.equal(violations.length <= 8, true, "the output stays bounded");
  assert.equal(
    violations.some((entry) => entry.window === "per_day"),
    true,
    "the daily violation must not be the one dropped"
  );
});
