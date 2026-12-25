import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * A success must not clear a lockout whose cooldown IS a verified upstream
 * reset declaration, and internal live-test probes must not clear lockouts or
 * mark quota healthy at all.
 *
 * The wall shape: an upstream declares "rate limited until T" in a header the
 * gateway verifies (Retry-After / X-RateLimit-Reset / RetryInfo — the
 * exactCooldownIsUpstreamReset ruling, #6863 vs #7940). recordModelLockoutFailure
 * honors it exactly (never clamped). But the success path in chat.ts called
 * clearModelLock + markQuotaHealthy unconditionally — and walls frequently let
 * small or test-shaped requests through while still rejecting real traffic, so
 * one 200 erased a lock the upstream had declared open for hours/days, and
 * re-poisoned quota-health ranking.
 *
 * Harness for the chat-path tests mirrors tests/unit/internal-test-mark-trust.test.ts:
 * the in-process model test (buildInternalChatRequest, vouched by the process
 * self-hop token) bypasses cooldowns, so it reaches the upstream while a model
 * lockout is armed — exactly the probe that must clear nothing.
 */
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-lockout-reset-survives-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-lockout-reset-survives-secret";
// The client-race tests below go through the route as an ordinary client (no
// internal mark), so the route must not demand an API key.
process.env.REQUIRE_API_KEY = "false";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { buildInternalChatRequest } = await import("../../src/lib/api/modelTestRunner.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");
const {
  recordModelLockoutFailure,
  clearModelLock,
  clearModelLockExemptingUpstreamResets,
  clearAllModelLockouts,
  isModelLocked,
  getModelLockoutInfo,
  lockModel,
  lockExactModel,
} = await import("../../open-sse/services/accountFallback.ts");
const { clearMultiKeyLockExemptingUpstreamResets, mergeIntoLongerLock } =
  await import("../../open-sse/services/accountFallback/exactModelLock.ts");
import type {
  ModelFailureState,
  ModelLockoutEntry,
} from "../../open-sse/services/accountFallback.ts";
const { isQuotaHealthy, unmarkQuotaHealthy } = await import("../../src/domain/quotaCacheState.ts");

const REASON = "rate_limited";
const HOUR_MS = 3_600_000;
// Verified header reset: honored exactly, never clamped (#6863) — the shape that must survive.
const VERIFIED_RESET = {
  exactCooldownMs: HOUR_MS,
  maxCooldownMs: 60_000,
  exactCooldownIsUpstreamReset: true,
} as const;
// Body-prose hint: a useful exact hint but bounded by maxCooldownMs (#7940) — the
// applied cooldown is NOT the declared value, so no stamp.
const CLAMPED_HINT = { exactCooldownMs: HOUR_MS, maxCooldownMs: 60_000 } as const;

// ──────────────── pure helpers ────────────────

test("exempting clear keeps a future upstream-reset lock, clears expired and unstamped ones", () => {
  const now = Date.now();
  const entry = (until: number, declaredAt?: number): ModelLockoutEntry => ({
    reason: REASON,
    until,
    lockedAt: now,
    failureCount: 1,
    lastFailureAt: now,
    resetAfterMs: 300_000,
    ...(declaredAt !== undefined ? { upstreamResetAt: declaredAt } : {}),
  });
  const lockouts = new Map<string, ModelLockoutEntry>([
    ["k-stamped-live", entry(now + HOUR_MS, now + HOUR_MS)],
    // Backoff extended the lock past the wall: protection lasts to the declared
    // instant, not to the longer `until`.
    ["k-stamped-backoff", entry(now + 2 * HOUR_MS, now + 30 * 60_000)],
    ["k-stamped-dead", entry(now + HOUR_MS, now - 1_000)],
    ["k-plain", entry(now + HOUR_MS)],
  ]);
  const failures = new Map<string, ModelFailureState>();
  for (const key of lockouts.keys()) {
    failures.set(key, { failureCount: 1, lastFailureAt: now, resetAfterMs: 300_000 });
  }

  const cleared = clearMultiKeyLockExemptingUpstreamResets(
    lockouts,
    failures,
    ["k-stamped-live", "k-stamped-backoff", "k-stamped-dead", "k-plain", "k-absent"],
    now
  );

  assert.equal(cleared, true, "something was cleared");
  assert.equal(lockouts.has("k-stamped-live"), true, "a still-open upstream reset stays armed");
  assert.equal(failures.has("k-stamped-live"), true);
  assert.equal(lockouts.has("k-stamped-backoff"), true, "the wall is still in force");
  assert.equal(failures.has("k-stamped-backoff"), true);
  assert.equal(
    lockouts.has("k-stamped-dead"),
    false,
    "a stamp already past its instant clears like everything else (the lock is just backoff now)"
  );
  assert.equal(failures.has("k-stamped-dead"), false);
  assert.equal(lockouts.has("k-plain"), false, "an unstamped lock clears exactly as before");
  assert.equal(failures.has("k-plain"), false);
});

test("exempting clear with no lockouts at all is a benign no-op returning false", () => {
  clearAllModelLockouts();
  assert.equal(clearModelLockExemptingUpstreamResets("openai", "conn-none", "gpt-n"), false);
});

// ──────────────── stamping through recordModelLockoutFailure ────────────────

test("a verified upstream reset is stamped and survives the exempting success clear", () => {
  clearAllModelLockouts();

  recordModelLockoutFailure("openai", "conn-verified", "gpt-w", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  assert.equal(isModelLocked("openai", "conn-verified", "gpt-w"), true);
  const before = getModelLockoutInfo("openai", "conn-verified", "gpt-w")?.remainingMs ?? 0;
  assert.ok(before > 55 * 60_000, "the declared hour was honored, not clamped to maxCooldownMs");

  clearModelLockExemptingUpstreamResets("openai", "conn-verified", "gpt-w");
  assert.equal(
    isModelLocked("openai", "conn-verified", "gpt-w"),
    true,
    "one 200 must not erase a lock the upstream declared open for another hour"
  );

  // Other clearing paths (e.g. manual reset) keep the old behavior.
  clearModelLock("openai", "conn-verified", "gpt-w");
  assert.equal(isModelLocked("openai", "conn-verified", "gpt-w"), false);
});

test("a prose-derived hint clamped by maxCooldownMs is NOT stamped and still clears on success", () => {
  clearAllModelLockouts();

  recordModelLockoutFailure("openai", "conn-prose", "gpt-p", REASON, 429, 30_000, null, {
    ...CLAMPED_HINT,
  });
  assert.equal(isModelLocked("openai", "conn-prose", "gpt-p"), true);
  const after = getModelLockoutInfo("openai", "conn-prose", "gpt-p")?.remainingMs ?? 0;
  assert.ok(after <= 60_000, "the clamped cooldown was applied");

  clearModelLockExemptingUpstreamResets("openai", "conn-prose", "gpt-p");
  assert.equal(
    isModelLocked("openai", "conn-prose", "gpt-p"),
    false,
    "clamped/synthetic cooldowns keep clearing on success exactly as before"
  );
});

test("a claimed reset whose hint was not applied (backoff used instead) is NOT stamped", () => {
  clearAllModelLockouts();

  // The two flags are computed independently by some callers (e.g. the Antigravity
  // core-owned path: provenance says "header", but the hint value can be 0/null), so the
  // applied cooldown can be plain backoff while the flag says "upstream reset". Only the
  // applied value decides: backoff is not a declaration and must clear on success.
  recordModelLockoutFailure("openai", "conn-claim", "gpt-c", REASON, 429, 30_000, null, {
    exactCooldownMs: 0,
    maxCooldownMs: 60_000,
    exactCooldownIsUpstreamReset: true,
  });
  assert.equal(isModelLocked("openai", "conn-claim", "gpt-c"), true);
  const remaining = getModelLockoutInfo("openai", "conn-claim", "gpt-c")?.remainingMs ?? 0;
  assert.ok(remaining <= 30_000, "plain backoff was applied, not a declaration");

  clearModelLockExemptingUpstreamResets("openai", "conn-claim", "gpt-c");
  assert.equal(
    isModelLocked("openai", "conn-claim", "gpt-c"),
    false,
    "no applied declaration, no stamp"
  );
});

test("the stamp survives a shorter unstamped re-lock (backoff must not outlive the wall)", () => {
  clearAllModelLockouts();

  recordModelLockoutFailure("openai", "conn-mixed", "gpt-m", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  // A later plain transient failure on the same target: short backoff — the
  // longer wall lock (and its stamp) must be preserved.
  recordModelLockoutFailure("openai", "conn-mixed", "gpt-m", REASON, 429, 1_000);

  clearModelLockExemptingUpstreamResets("openai", "conn-mixed", "gpt-m");
  assert.equal(
    isModelLocked("openai", "conn-mixed", "gpt-m"),
    true,
    "a short re-lock must not strip the stamp from the longer wall lock"
  );
});

test("an exact-scope lock (5xx / explicit scope) is stamped the same way and survives the clear", () => {
  clearAllModelLockouts();

  // 500 → exact provider/connection/model tuple by default (resolveLockoutScope).
  recordModelLockoutFailure("openai", "conn-exact", "gpt-e", REASON, 500, 30_000, null, {
    ...VERIFIED_RESET,
  });
  assert.equal(isModelLocked("openai", "conn-exact", "gpt-e"), true);

  clearModelLockExemptingUpstreamResets("openai", "conn-exact", "gpt-e");
  assert.equal(isModelLocked("openai", "conn-exact", "gpt-e"), true, "exact-scope stamp holds too");

  clearAllModelLockouts();
  recordModelLockoutFailure("openai", "conn-exact", "gpt-e", REASON, 500, 30_000, null, {
    ...CLAMPED_HINT,
  });
  clearModelLockExemptingUpstreamResets("openai", "conn-exact", "gpt-e");
  assert.equal(isModelLocked("openai", "conn-exact", "gpt-e"), false, "unstamped exact clears");
});

test("an authoritative re-lock that shortens a stamped lock keeps the stamp", () => {
  clearAllModelLockouts();

  recordModelLockoutFailure("openai", "conn-short", "gpt-s", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  // A NEW authoritative reset from the provider's own clock (#CO-402) shortens the
  // lock on write. The shortened instant is still an upstream declaration, so the
  // stamp must ride along — otherwise the shorter lock would clear on the next 200.
  // This is the shape quotaRevalidationProbe sends: both flags for one applied hint.
  recordModelLockoutFailure("openai", "conn-short", "gpt-s", REASON, 429, 30_000, null, {
    exactCooldownMs: 20 * 60_000,
    maxCooldownMs: 60_000,
    exactCooldownIsUpstreamReset: true,
    authoritativeBodyReset: true,
  });
  const remaining = getModelLockoutInfo("openai", "conn-short", "gpt-s")?.remainingMs ?? 0;
  assert.ok(remaining <= 20 * 60_000, "the lock shortened to the new declaration");
  assert.ok(remaining > 15 * 60_000, "and is still the new declaration, not the clamp");

  clearModelLockExemptingUpstreamResets("openai", "conn-short", "gpt-s");
  assert.equal(
    isModelLocked("openai", "conn-short", "gpt-s"),
    true,
    "shortened lock keeps the stamp"
  );
});

test("an authoritative shorten by a structured body hint keeps the earlier verified stamp", () => {
  clearAllModelLockouts();

  recordModelLockoutFailure("openai", "conn-short2", "gpt-s2", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  // body_structured is authoritative for SHORTENING (#CO-402) but, on a provider
  // that did not opt into trustUpstreamResetDate, not for bypassing maxCooldownMs —
  // so it carries no stamp of its own. The shortened lock is still upstream-declared.
  recordModelLockoutFailure("openai", "conn-short2", "gpt-s2", REASON, 429, 30_000, null, {
    exactCooldownMs: 10 * 60_000,
    maxCooldownMs: 60_000,
    authoritativeBodyReset: true,
  });
  const remaining = getModelLockoutInfo("openai", "conn-short2", "gpt-s2")?.remainingMs ?? 0;
  assert.ok(remaining <= 10 * 60_000, "the lock shortened to the structured hint");

  clearModelLockExemptingUpstreamResets("openai", "conn-short2", "gpt-s2");
  assert.equal(
    isModelLocked("openai", "conn-short2", "gpt-s2"),
    true,
    "a shorten must not strip the stamp the earlier verified reset put on the lock"
  );
});

test("a longer re-lock that states no signal of its own inherits the stamp", () => {
  clearAllModelLockouts();

  // Quota-family key: the Antigravity family mirror (persistAntigravityFamilyCooldown)
  // re-locks with the applied cooldown and no metadata. The wall declaration outlives
  // whichever cooldown is now in force, so the stamp must carry over.
  recordModelLockoutFailure("openai", "conn-inherit", "gpt-i", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  lockModel("openai", "conn-inherit", "gpt-i", REASON, 2 * HOUR_MS);
  const remaining = getModelLockoutInfo("openai", "conn-inherit", "gpt-i")?.remainingMs ?? 0;
  assert.ok(remaining > 90 * 60_000, "the longer no-metadata re-lock is in force");
  clearModelLockExemptingUpstreamResets("openai", "conn-inherit", "gpt-i");
  assert.equal(
    isModelLocked("openai", "conn-inherit", "gpt-i"),
    true,
    "the wall declaration outlives the longer re-lock"
  );

  // Exact key: same rule through lockExactModel.
  clearAllModelLockouts();
  recordModelLockoutFailure("openai", "conn-inherit", "gpt-x", REASON, 500, 30_000, null, {
    ...VERIFIED_RESET,
  });
  lockExactModel("openai", "conn-inherit", "gpt-x", REASON, 2 * HOUR_MS);
  const remainingExact = getModelLockoutInfo("openai", "conn-inherit", "gpt-x")?.remainingMs ?? 0;
  assert.ok(remainingExact > 90 * 60_000, "the longer no-metadata exact re-lock is in force");
  clearModelLockExemptingUpstreamResets("openai", "conn-inherit", "gpt-x");
  assert.equal(isModelLocked("openai", "conn-inherit", "gpt-x"), true, "exact key inherits too");
});

test("a longer backoff re-lock keeps the declared instant — backoff does not cancel a wall", () => {
  clearAllModelLockouts();

  // Wall declared for an hour, then a plain transient failure whose backoff runs
  // two hours. The lock now lives two hours, but the upstream's statement is still
  // "closed until T+1h": a success before then proves nothing and must not clear it.
  recordModelLockoutFailure("openai", "conn-own", "gpt-o", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  recordModelLockoutFailure("openai", "conn-own", "gpt-o", REASON, 429, 2 * HOUR_MS, null, {
    maxCooldownMs: 4 * HOUR_MS,
  });
  const remainingOwn = getModelLockoutInfo("openai", "conn-own", "gpt-o")?.remainingMs ?? 0;
  assert.ok(remainingOwn > 90 * 60_000, "the longer backoff re-lock is in force");
  clearModelLockExemptingUpstreamResets("openai", "conn-own", "gpt-o");
  assert.equal(
    isModelLocked("openai", "conn-own", "gpt-o"),
    true,
    "a success before the declared instant does not clear the wall"
  );

  // Same rule on the exact key (5xx → exact scope).
  clearAllModelLockouts();
  recordModelLockoutFailure("openai", "conn-own", "gpt-x", REASON, 500, 30_000, null, {
    ...VERIFIED_RESET,
  });
  recordModelLockoutFailure("openai", "conn-own", "gpt-x", REASON, 500, 2 * HOUR_MS, null, {
    maxCooldownMs: 4 * HOUR_MS,
  });
  assert.ok((getModelLockoutInfo("openai", "conn-own", "gpt-x")?.remainingMs ?? 0) > 90 * 60_000);
  clearModelLockExemptingUpstreamResets("openai", "conn-own", "gpt-x");
  assert.equal(isModelLocked("openai", "conn-own", "gpt-x"), true, "exact key: the wall holds");
});

test("once the declared instant has passed, the backoff that outlived it clears on success", async () => {
  clearAllModelLockouts();

  // Wall declared for 300 ms, backoff extends the lock to two hours.
  recordModelLockoutFailure("openai", "conn-lapsed", "gpt-l", REASON, 429, 30_000, null, {
    exactCooldownMs: 300,
    maxCooldownMs: 60_000,
    exactCooldownIsUpstreamReset: true,
  });
  recordModelLockoutFailure("openai", "conn-lapsed", "gpt-l", REASON, 429, 2 * HOUR_MS, null, {
    maxCooldownMs: 4 * HOUR_MS,
  });
  clearModelLockExemptingUpstreamResets("openai", "conn-lapsed", "gpt-l");
  assert.equal(isModelLocked("openai", "conn-lapsed", "gpt-l"), true, "still inside the wall");

  await new Promise((resolve) => setTimeout(resolve, 450));
  clearModelLockExemptingUpstreamResets("openai", "conn-lapsed", "gpt-l");
  assert.equal(
    isModelLocked("openai", "conn-lapsed", "gpt-l"),
    false,
    "past the declared instant the lock is ordinary backoff and clears as before"
  );
});

test("a retained longer unstamped lock that meets a shorter verified reset is stamped with it", () => {
  clearAllModelLockouts();

  // Two hours of plain backoff first, then the upstream declares a one-hour wall.
  // The longer lock is kept (nothing shortens it without an authoritative signal),
  // but the declaration must be recorded: a success within the hour keeps the lock.
  recordModelLockoutFailure("openai", "conn-late", "gpt-w", REASON, 429, 2 * HOUR_MS, null, {
    maxCooldownMs: 4 * HOUR_MS,
  });
  recordModelLockoutFailure("openai", "conn-late", "gpt-w", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  const remaining = getModelLockoutInfo("openai", "conn-late", "gpt-w")?.remainingMs ?? 0;
  assert.ok(remaining > 90 * 60_000, "the longer lock is kept");
  clearModelLockExemptingUpstreamResets("openai", "conn-late", "gpt-w");
  assert.equal(
    isModelLocked("openai", "conn-late", "gpt-w"),
    true,
    "the verified declaration protects the retained lock until its instant"
  );

  // Exact key: same merge through computeExactModelLockEntry — including when the
  // failure count does not advance (the wall is a fact about the upstream, not bookkeeping).
  clearAllModelLockouts();
  recordModelLockoutFailure("openai", "conn-late", "gpt-x", REASON, 500, 2 * HOUR_MS, null, {
    maxCooldownMs: 4 * HOUR_MS,
  });
  recordModelLockoutFailure("openai", "conn-late", "gpt-x", REASON, 500, 30_000, null, {
    ...VERIFIED_RESET,
  });
  assert.ok((getModelLockoutInfo("openai", "conn-late", "gpt-x")?.remainingMs ?? 0) > 90 * 60_000);
  clearModelLockExemptingUpstreamResets("openai", "conn-late", "gpt-x");
  assert.equal(isModelLocked("openai", "conn-late", "gpt-x"), true, "exact key stamped too");
});

test("mergeIntoLongerLock records a declared instant even when the failure count does not advance", () => {
  const now = Date.now();
  const existing: ModelLockoutEntry = {
    reason: REASON,
    until: now + 2 * HOUR_MS,
    lockedAt: now,
    failureCount: 1,
    lastFailureAt: now,
    resetAfterMs: 300_000,
  };
  const merged = mergeIntoLongerLock(
    existing,
    REASON,
    now + HOUR_MS,
    { failureCount: 1, lastFailureAt: now, resetAfterMs: 300_000, upstreamResetAt: now + HOUR_MS },
    now,
    {}
  );
  assert.ok(merged, "a declaration is new information even at the same failure count");
  assert.equal(merged.until, existing.until, "the longer lock is kept");
  assert.equal(merged.failureCount, 1);
  assert.equal(merged.upstreamResetAt, now + HOUR_MS, "stamped with the declared instant");

  // No new information at all → untouched (null), exactly as before the stamp existed.
  assert.equal(
    mergeIntoLongerLock(
      existing,
      REASON,
      now + HOUR_MS,
      { failureCount: 1, lastFailureAt: now, resetAfterMs: 300_000 },
      now,
      {}
    ),
    null
  );
  // A retained stamp survives a re-lock that says nothing, and the later declaration wins.
  const stamped: ModelLockoutEntry = { ...existing, upstreamResetAt: now + 90 * 60_000 };
  const kept = mergeIntoLongerLock(stamped, REASON, now + HOUR_MS, { failureCount: 2 }, now, {});
  assert.ok(kept);
  assert.equal(kept.failureCount, 2);
  assert.equal(kept.upstreamResetAt, now + 90 * 60_000, "retained stamp survives, unextended");
  const later = mergeIntoLongerLock(
    stamped,
    REASON,
    now + HOUR_MS,
    { upstreamResetAt: now + 100 * 60_000 },
    now,
    {}
  );
  assert.ok(later);
  assert.equal(later.upstreamResetAt, now + 100 * 60_000, "the later declaration wins");
});

// ──────────────── chat.ts success path (end to end through the route) ────────────────

const CHAT_BODY = () => ({
  model: "openai/gpt-4.1",
  messages: [{ role: "user", content: "Reply with OK only." }],
  max_tokens: 16,
  stream: false,
});
const originalFetch = globalThis.fetch;
const originalEnvKey = process.env.OMNIROUTE_API_KEY;

function mockUpstreamOk(): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    return Response.json({
      id: "chatcmpl-reset-survives",
      choices: [{ message: { role: "assistant", content: "OK" } }],
    });
  };
  return calls;
}

async function seedOpenAiConnection(name: string): Promise<string> {
  const conn = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `sk-${name}`,
    isActive: true,
    testStatus: "active",
  });
  return String((conn as { id: string }).id);
}

async function inProcessModelTest(connId: string): Promise<Response> {
  return chatRoute.POST(
    buildInternalChatRequest(CHAT_BODY(), new AbortController().signal, connId)
  );
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  clearAllModelLockouts();
  resetAllCircuitBreakers();
});

test.afterEach(async () => {
  await new Promise((resolve) => setTimeout(resolve, 50));
  globalThis.fetch = originalFetch;
  resetAllCircuitBreakers();
  if (originalEnvKey === undefined) delete process.env.OMNIROUTE_API_KEY;
  else process.env.OMNIROUTE_API_KEY = originalEnvKey;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const LOCKOUT_GUARD_FLAG = "UPSTREAM_RESET_LOCKOUT_GUARD_ENABLED";

// The success-path rule is opt-in (off by default); the chat-path tests below turn it on.
function enableLockoutGuard(t: { after: (fn: () => void) => void }) {
  process.env[LOCKOUT_GUARD_FLAG] = "true";
  t.after(() => {
    delete process.env[LOCKOUT_GUARD_FLAG];
  });
}

test("chat path: an internal model test's 200 keeps a verified upstream-reset lockout armed", async (t) => {
  enableLockoutGuard(t);
  const connId = await seedOpenAiConnection("openai-reset-survives");
  recordModelLockoutFailure("openai", connId, "gpt-4.1", REASON, 429, 30_000, null, {
    ...VERIFIED_RESET,
  });
  assert.equal(isModelLocked("openai", connId, "gpt-4.1"), true, "precondition: wall lock armed");
  const calls = mockUpstreamOk();

  const response = await inProcessModelTest(connId);

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the probe reached the upstream");
  assert.equal(
    isModelLocked("openai", connId, "gpt-4.1"),
    true,
    "the success path must not clear a verified upstream-reset lockout"
  );
});

test("chat path: an internal live-test probe clears no lockout and never marks quota healthy", async (t) => {
  enableLockoutGuard(t);
  const connId = await seedOpenAiConnection("openai-probe-clears-nothing");
  // Unstamped backoff lock: a normal client success would clear it; a probe may not.
  recordModelLockoutFailure("openai", connId, "gpt-4.1", REASON, 429, 30_000, null, {
    ...CLAMPED_HINT,
  });
  assert.equal(
    isModelLocked("openai", connId, "gpt-4.1"),
    true,
    "precondition: backoff lock armed"
  );
  unmarkQuotaHealthy(connId);
  assert.equal(isQuotaHealthy(connId), false, "precondition: not marked healthy");
  const calls = mockUpstreamOk();

  const response = await inProcessModelTest(connId);

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the probe reached the upstream");
  assert.equal(
    isModelLocked("openai", connId, "gpt-4.1"),
    true,
    "a probe proves the credential answers, not that the quota window reopened"
  );
  assert.equal(isQuotaHealthy(connId), false, "a probe must not re-poison quota-health ranking");
});

// The realistic client shape is a race: a request selects the account while it is
// still healthy, a concurrent request's 429 arms the wall while it is in flight, and
// then the first request's 200 lands on the success path. A locked account is never
// selected, so the wall is armed from inside the upstream mock.

function clientChatRequest(): Promise<Response> {
  return chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(CHAT_BODY()),
    })
  );
}

function mockUpstreamOkArming(connId: string, hint: Record<string, unknown>): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    recordModelLockoutFailure("openai", connId, "gpt-4.1", REASON, 429, 30_000, null, hint);
    return Response.json({
      id: "chatcmpl-race",
      choices: [{ message: { role: "assistant", content: "OK" } }],
    });
  };
  return calls;
}

test("chat path (client race): a 200 for a request selected before the wall keeps a verified upstream-reset lockout", async (t) => {
  enableLockoutGuard(t);
  const connId = await seedOpenAiConnection("openai-race-stamped");
  const calls = mockUpstreamOkArming(connId, { ...VERIFIED_RESET });

  const response = await clientChatRequest();

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the client request reached the upstream");
  assert.equal(
    isModelLocked("openai", connId, "gpt-4.1"),
    true,
    "the concurrent request's verified wall must survive the in-flight request's 200"
  );
});

test("chat path (client race): the same 200 still clears an unstamped lockout armed mid-flight", async (t) => {
  enableLockoutGuard(t);
  const connId = await seedOpenAiConnection("openai-race-plain");
  const calls = mockUpstreamOkArming(connId, { ...CLAMPED_HINT });

  const response = await clientChatRequest();

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the client request reached the upstream");
  assert.equal(
    isModelLocked("openai", connId, "gpt-4.1"),
    false,
    "a backoff lock keeps clearing on an ordinary client success exactly as before"
  );
  assert.equal(isQuotaHealthy(connId), true, "and the success still marks quota healthy");
});

test("chat path with UPSTREAM_RESET_LOCKOUT_GUARD_ENABLED off (the default): a 200 clears even a verified upstream-reset lockout, as before", async () => {
  delete process.env[LOCKOUT_GUARD_FLAG];
  const connId = await seedOpenAiConnection("openai-race-flag-off");
  const calls = mockUpstreamOkArming(connId, { ...VERIFIED_RESET });

  const response = await clientChatRequest();

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the client request reached the upstream");
  assert.equal(isModelLocked("openai", connId, "gpt-4.1"), false);
  assert.equal(isQuotaHealthy(connId), true);
});

test("chat path with the flag off: an internal live-test probe still clears the lockout and marks quota healthy", async () => {
  delete process.env[LOCKOUT_GUARD_FLAG];
  const connId = await seedOpenAiConnection("openai-probe-flag-off");
  recordModelLockoutFailure("openai", connId, "gpt-4.1", REASON, 429, 30_000, null, {
    ...CLAMPED_HINT,
  });
  unmarkQuotaHealthy(connId);
  const calls = mockUpstreamOk();

  const response = await inProcessModelTest(connId);

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "the probe reached the upstream");
  assert.equal(isModelLocked("openai", connId, "gpt-4.1"), false);
  assert.equal(isQuotaHealthy(connId), true);
});
