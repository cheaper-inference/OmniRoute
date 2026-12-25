import test from "node:test";
import assert from "node:assert/strict";
import {
  recordSkippedConnectionCooldown,
  resolveSkippedConnectionCooldownTerminal,
  settleCreditsRefusal,
} from "../../open-sse/services/combo/skippedConnectionCooldown.ts";
import {
  classifyComboOutcome,
  resolveComboTerminalStatus,
} from "../../open-sse/services/combo/comboErrorAggregation.ts";
import {
  creditsReason,
  REASON_BLOCKED,
} from "../../open-sse/executors/base/longContextAccountLimit.ts";

const NOW = Date.parse("2030-01-01T00:00:00Z");
const createState = () => ({
  skippedConnectionCooldownUntil: undefined as number | undefined,
  observedFailure: true,
  allObservedFailuresQuota: true,
});

test("selects the earliest eligible deadline without marking the whole combo exhausted", () => {
  const state = createState();
  for (const retryAfterMs of [20_000, 5000, 10_000]) {
    recordSkippedConnectionCooldown(
      state,
      { available: false, reason: "connection_cooldown", retryAfterMs },
      NOW
    );
  }
  assert.deepEqual(resolveSkippedConnectionCooldownTerminal(402, state, NOW), {
    status: 429,
    retryAfter: new Date(NOW + 5000).toISOString(),
    quotaExhausted: false,
  });
});

test("unknown, missing, and malformed cooldowns do not fabricate retry hints", () => {
  const state = createState();
  for (const retryAfterMs of [0, -1, NaN, Infinity]) {
    recordSkippedConnectionCooldown(
      state,
      { available: false, reason: "connection_cooldown", retryAfterMs },
      NOW
    );
  }
  recordSkippedConnectionCooldown(state, false, NOW);
  recordSkippedConnectionCooldown(state, "model_not_in_catalog", NOW);
  assert.deepEqual(resolveSkippedConnectionCooldownTerminal(402, state, NOW), {
    status: 402,
    retryAfter: null,
    quotaExhausted: true,
  });
});

test("a peer that recovered during dispatch still allows an immediate retry", () => {
  const state = createState();
  recordSkippedConnectionCooldown(
    state,
    { available: false, reason: "connection_cooldown", retryAfterMs: 5000 },
    NOW
  );
  const result = resolveSkippedConnectionCooldownTerminal(402, state, NOW + 6000);
  assert.equal(result.status, 429);
  assert.equal(result.retryAfter, new Date(NOW + 6001).toISOString());
});

test("request failures and other terminal classes retain their contract", () => {
  const state = createState();
  state.skippedConnectionCooldownUntil = NOW + 5000;
  for (const status of [400, 401, 403, 404, 422, 500, 503]) {
    assert.equal(resolveSkippedConnectionCooldownTerminal(status, state, NOW).status, status);
    assert.equal(resolveSkippedConnectionCooldownTerminal(status, state, NOW).retryAfter, null);
  }
});

test("out-of-range dates cannot throw while building the terminal response", () => {
  const state = createState();
  state.skippedConnectionCooldownUntil = Number.MAX_VALUE;
  assert.equal(resolveSkippedConnectionCooldownTerminal(402, state, NOW).status, 402);
});

const TOO_LONG = "prompt is too long: 250000 tokens > 200000 maximum";
const NO_CREDITS: [number, string] = [400, `${TOO_LONG}. ${creditsReason("claude-sonnet-4-6")}`];

function settle(errors: Array<[number, string]>, until?: number, known: string | null = null) {
  const state = {
    skippedConnectionCooldownUntil: until,
    comboErrors: errors.map(([status, error]) => ({
      model: "claude/claude-sonnet-4-6",
      status,
      error,
      kind: classifyComboOutcome(status, error),
    })),
    lastError: errors[errors.length - 1][1] as string | null,
    earliestRetryAfter: known,
  };
  settleCreditsRefusal(state, NOW);
  return {
    status: resolveComboTerminalStatus(state.comboErrors, 0),
    retryAfter: state.earliestRetryAfter,
    lastError: state.lastError,
  };
}

test("an account without credits answers with the wait of a peer that is cooling down", () => {
  const skipped = settle([NO_CREDITS], NOW + 5000);
  assert.equal(skipped.status, 429);
  assert.equal(skipped.retryAfter, new Date(NOW + 5000).toISOString());
  assert.doesNotMatch(String(skipped.lastError), /too long/);

  // A peer that answered 429 keeps its own time when that comes first.
  const sooner = new Date(NOW + 1000).toISOString();
  const mixed = settle([NO_CREDITS, [429, "Rate limited"]], NOW + 5000, sooner);
  assert.deepEqual([mixed.status, mixed.retryAfter], [429, sooner]);

  assert.equal(settle([NO_CREDITS], NOW + 5 * 60_000).status, 429);
  const days = NOW + 3 * 86_400_000;
  const late = new Date(days).toISOString();
  assert.equal(settle([NO_CREDITS, [429, "Rate limited"]], undefined, late).status, 400);
  // A 429 without a time is worth a retry, whatever a third account says.
  const untimed = settle([NO_CREDITS, [429, "Rate limited"]], days);
  assert.deepEqual([untimed.status, untimed.retryAfter], [429, null]);
});

test("a size refusal stays when waiting would not change it", () => {
  const until = NOW + 5000;
  const blocked: [number, string] = [400, `${TOO_LONG}. ${REASON_BLOCKED}`];
  const limited: [number, string] = [429, "Rate limited"];
  for (const [errors, peerUntil, status] of [
    [[NO_CREDITS], undefined, 400],
    [[[400, TOO_LONG]], until, 400],
    [[blocked], until, 400],
    [[NO_CREDITS], NOW + 5 * 60_000 + 1, 400],
    [[blocked, limited], undefined, 400],
    [[limited, NO_CREDITS, blocked], until, 400],
    [[blocked, limited, [503, "Upstream down"]], undefined, 502],
    // The phrase counts only on the size refusal itself.
    [[[502, NO_CREDITS[1]]], until, 502],
    [[NO_CREDITS, [400, TOO_LONG]], until, 400],
    [[NO_CREDITS, [503, "Upstream down"]], until, 502],
  ] as Array<[Array<[number, string]>, number | undefined, number]>) {
    const result = settle(errors, peerUntil);
    assert.equal(result.status, status, JSON.stringify(errors));
    assert.equal(result.retryAfter, null);
  }
});
