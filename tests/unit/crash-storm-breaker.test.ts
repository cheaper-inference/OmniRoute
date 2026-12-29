/**
 * Crash-storm breaker: per-provider × normalized-signature sliding-window
 * gate for self-inflicted failure storms. The provider/connection breakers
 * deliberately ignore local execution errors and client aborts (reputation
 * protection), which leaves a crash-looping request path with no backpressure
 * anywhere — this breaker fills that gap without writing any cooldown/lock.
 * Provenance is a Response brand this process sets when it builds a 5xx from a
 * thrown local execution error, never the response text, so an upstream 5xx that
 * merely reads like a local error cannot feed it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FLAG = "CRASH_STORM_BREAKER_ENABLED";
const THRESHOLD = "OMNIROUTE_CRASH_STORM_THRESHOLD";
const WINDOW_MS = "OMNIROUTE_CRASH_STORM_WINDOW_MS";

// test:unit:fast shares one process across files (--test-isolation=none): save what this
// file changes and restore it when the file's tests finish, so no later file inherits the
// fixture's flag, threshold, window or a deleted DATA_DIR.
const SAVED_ENV: Record<string, string | undefined> = {
  DATA_DIR: process.env.DATA_DIR,
  [FLAG]: process.env[FLAG],
  [THRESHOLD]: process.env[THRESHOLD],
  [WINDOW_MS]: process.env[WINDOW_MS],
};
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-crash-storm-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env[FLAG];
delete process.env[THRESHOLD];
delete process.env[WINDOW_MS];

const breaker = await import("../../open-sse/services/crashStormBreaker.ts");
const provenance = await import("../../open-sse/utils/localExecutionFailureResponse.ts");
const predicates = await import("../../open-sse/services/combo/comboPredicates.ts");
const trace = await import("../../open-sse/services/combo/decisionTrace.ts");
const { evaluateExecuteTargetGates } =
  await import("../../open-sse/services/combo/executeTargetGates.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { inheritResponsePolicies } = await import("../../src/sse/handlers/chat/responsePolicies.ts");
const eventBus = await import("../../src/lib/events/eventBus.ts");

function setFlag(enabled: boolean | null) {
  if (enabled === null) delete process.env[FLAG];
  else process.env[FLAG] = enabled ? "true" : "false";
}

function freshEnv(threshold?: string, windowMs?: string) {
  delete process.env[THRESHOLD];
  delete process.env[WINDOW_MS];
  if (threshold !== undefined) process.env[THRESHOLD] = threshold;
  if (windowMs !== undefined) process.env[WINDOW_MS] = windowMs;
}

/** A two-letter word per index: digits would fold into the same `#` signature. */
function letters(i: number): string {
  return String.fromCharCode(97 + Math.floor(i / 26), 97 + (i % 26));
}

function restoreEnv() {
  for (const [key, value] of Object.entries(SAVED_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test.afterEach(() => {
  setFlag(null);
  delete process.env[THRESHOLD];
  delete process.env[WINDOW_MS];
  breaker.resetCrashStormBreaker();
});

test.after(async () => {
  const core = await import("../../src/lib/db/core.ts");
  core.resetDbInstance();
  restoreEnv();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("1. signature normalization folds hex ids and digit runs into #", () => {
  const a = breaker.normalizeCrashSignature(
    "Cannot read properties of undefined (reading 'bind') on anthropic-compatible-3f2b8c1d-92aa-4e77 request 880211"
  );
  const b = breaker.normalizeCrashSignature(
    "Cannot read properties of undefined (reading 'bind') on anthropic-compatible-7c91d0e2-15bc-4d33 request 991742"
  );
  assert.equal(a, b, "same fault with different ids lands in one signature");
  assert.ok(breaker.normalizeCrashSignature("").length === 0);
  assert.equal(breaker.normalizeCrashSignature(undefined), "");
});

test("2. storm trips at threshold, per provider, 5xx only", () => {
  freshEnv("3");
  breaker.resetCrashStormBreaker();
  assert.equal(breaker.isCrashStorming("prov-a"), false);
  breaker.recordCrashFailure("prov-a", "boom alpha", 500);
  breaker.recordCrashFailure("prov-a", "boom alpha", 502);
  assert.equal(breaker.isCrashStorming("prov-a"), false, "two samples < threshold 3");
  breaker.recordCrashFailure("prov-a", "boom alpha", 500);
  assert.equal(breaker.isCrashStorming("prov-a"), true);
  // Other providers unaffected.
  assert.equal(breaker.isCrashStorming("prov-b"), false);
  // 4xx and 429 never feed the storm.
  breaker.recordCrashFailure("prov-c", "boom gamma", 429);
  breaker.recordCrashFailure("prov-c", "boom gamma", 400);
  breaker.recordCrashFailure("prov-c", "boom gamma", 401);
  assert.equal(breaker.isCrashStorming("prov-c"), false);
});

test("3. window decay self-heals; threshold 0 disables; blank or unparsable keeps the default", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_000_000 });
  freshEnv("2", "50");
  breaker.resetCrashStormBreaker();
  breaker.recordCrashFailure("prov-d", "boom delta", 500);
  breaker.recordCrashFailure("prov-d", "boom delta", 500);
  assert.equal(breaker.isCrashStorming("prov-d"), true);
  t.mock.timers.tick(51);
  assert.equal(breaker.isCrashStorming("prov-d"), false, "samples aged out of the window");

  freshEnv("0");
  breaker.resetCrashStormBreaker();
  breaker.recordCrashFailure("prov-e", "boom", 500);
  breaker.recordCrashFailure("prov-e", "boom", 500);
  assert.equal(breaker.isCrashStorming("prov-e"), false, "0 disables the breaker");

  for (const blank of ["", "   ", "not-a-number"]) {
    freshEnv(blank);
    breaker.resetCrashStormBreaker();
    for (let i = 0; i < 9; i++) breaker.recordCrashFailure("prov-blank", "boom", 500);
    assert.equal(breaker.isCrashStorming("prov-blank"), false, `"${blank}" keeps default 10`);
    breaker.recordCrashFailure("prov-blank", "boom", 500);
    assert.equal(breaker.isCrashStorming("prov-blank"), true, `"${blank}" keeps default 10`);
  }
});

test("4. bounded maps: signature families are capped, diagnostics report actives", () => {
  freshEnv();
  breaker.resetCrashStormBreaker();
  for (let i = 0; i < 300; i++) {
    breaker.recordCrashFailure("prov-f", `distinct failure ${letters(i)}`, 500);
    breaker.recordCrashFailure("prov-f", `distinct failure ${letters(i)}`, 500);
  }
  const status = breaker.crashStormStatus();
  assert.equal(status.length, 256, "300 distinct signatures keep only the newest 256");
  const kept = new Set(status.map((entry) => entry.signature));
  assert.equal(kept.has(`distinct failure ${letters(0)}`), false, "the oldest one was evicted");
  assert.equal(kept.has(`distinct failure ${letters(299)}`), true, "the newest one is kept");
  for (const entry of status) {
    assert.equal(entry.provider, "prov-f");
    assert.ok(entry.count >= 2);
    assert.ok(entry.signature.length > 0);
  }
});

test("4b. eviction drops the least recently seen signature, not the storming one", () => {
  freshEnv("2");
  breaker.resetCrashStormBreaker();
  breaker.recordCrashFailure("prov-g", "hot signature", 500);
  for (let i = 0; i < 255; i++) {
    breaker.recordCrashFailure("prov-h", `filler signature ${letters(i)}`, 500);
  }
  breaker.recordCrashFailure("prov-g", "hot signature", 500);
  breaker.recordCrashFailure("prov-h", "one more signature", 500);
  assert.equal(breaker.isCrashStorming("prov-g"), true);
});

test("4c. every accepted threshold is reachable: a key keeps at least `threshold` samples", () => {
  freshEnv("100");
  breaker.resetCrashStormBreaker();
  for (let i = 0; i < 99; i++)
    breaker.recordCrashFailure("prov-t", "storm above the default cap", 500);
  assert.equal(breaker.isCrashStorming("prov-t"), false, "99 samples stay below threshold 100");
  breaker.recordCrashFailure("prov-t", "storm above the default cap", 500);
  assert.equal(breaker.isCrashStorming("prov-t"), true, "threshold 100 is reachable");

  for (let i = 0; i < 900; i++)
    breaker.recordCrashFailure("prov-t", "storm above the default cap", 500);
  const kept = breaker.crashStormStatus().find((entry) => entry.provider === "prov-t");
  assert.equal(kept?.count, 100, "the retained sample limit follows the configured threshold");
  assert.equal(breaker.isCrashStorming("prov-t"), true);
});

test("4d. provenance: only a thrown local execution error brands the Response it produced", () => {
  const response = (status: number) => new Response(null, { status });
  const isLocal = predicates.isLocalExecutionFailureError;
  const spawnError = Object.assign(new Error("spawn codex-cli ENOENT"), { code: "ENOENT" });
  const contractError = Object.assign(new TypeError("Executor result must contain a Response"), {
    code: "executor_contract_violation",
  });
  const upstreamText = new Error("HTTP 500: command not found: codex-cli");

  assert.equal(isLocal(spawnError), true);
  assert.equal(isLocal(contractError), true);
  assert.equal(isLocal(new Error("child process exited with code 1")), true);
  assert.equal(isLocal(new Error("Upstream model error")), false);
  // A thrown error keeps the provider breaker's own local-error classification (code or
  // pattern): the brand guards against upstream RESPONSE bodies, not against our own throws.
  assert.equal(isLocal(upstreamText), true);
  assert.equal(isLocal("spawn x ENOENT"), true, "string throws classify too");
  assert.equal(isLocal(null), false);
  assert.equal(isLocal(undefined), false);

  // The producer rule (targetTimeoutRunner, chatCore legs): brand only a classified throw.
  const brand = (built: Response, err: unknown) =>
    isLocal(err) ? provenance.markLocalExecutionFailureResponse(built) : built;
  const branded = brand(response(502), spawnError);
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(branded), true);
  assert.equal(
    provenance.isMarkedLocalExecutionFailureResponse(response(502)),
    false,
    "no brand without a local error"
  );
  const notBranded = brand(response(500), new Error("Internal server error"));
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(notBranded), false);

  const inherited = provenance.inheritLocalExecutionFailureResponse(branded, response(502));
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(inherited), true);
  const notInherited = provenance.inheritLocalExecutionFailureResponse(notBranded, response(502));
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(notInherited), false);

  // chat.ts re-wraps a Response whose headers are immutable; the wrapper keeps the brand.
  const rewrapped = inheritResponsePolicies(branded, response(502));
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(rewrapped), true);
  const plainWrap = inheritResponsePolicies(notBranded, response(502));
  assert.equal(provenance.isMarkedLocalExecutionFailureResponse(plainWrap), false);

  // The combo feed reads the brand and nothing else: local-looking upstream prose is not enough.
  assert.equal(predicates.isSelfInflictedComboFailure(branded), true);
  assert.equal(predicates.isSelfInflictedComboFailure(notBranded), false);
  const upstreamLooksLocal = new Response(
    JSON.stringify({ error: { message: "command not found: codex-cli" } }),
    { status: 500, headers: { "content-type": "application/json" } }
  );
  assert.equal(predicates.isSelfInflictedComboFailure(upstreamLooksLocal), false);

  // The breaker itself keeps the 5xx rule, whatever the brand says.
  freshEnv("2");
  breaker.resetCrashStormBreaker();
  breaker.recordCrashFailure("prov-b", "spawn x ENOENT", 429);
  breaker.recordCrashFailure("prov-b", "spawn x ENOENT", 429);
  assert.equal(breaker.isCrashStorming("prov-b"), false);
});

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/** Thrown by a dispatch whose local CLI binary is missing (the real executors reject this way). */
function localSpawnError(): Error {
  return Object.assign(new Error("spawn codex-cli ENOENT"), { code: "ENOENT" });
}

const UPSTREAM_500 = { error: { message: "Internal server error" } };
/** An upstream 5xx whose prose reads like a local error: provenance, not text, decides. */
const UPSTREAM_500_LOCAL_TEXT = { error: { message: "command not found: codex-cli" } };
const OK_BODY = {
  choices: [{ message: { role: "assistant", content: "served" }, finish_reason: "stop" }],
};

/**
 * Runs one real priority combo. `failing` is answered by `answer(n)` on its n-th dispatch
 * (1-based): a returned Response is served as is, a thrown error rejects the dispatch the
 * way a broken executor does. Every other target answers 200.
 */
async function runCombo(
  models: string[],
  failing: string,
  answer: (n: number) => Response | never,
  maxRetries = 0
) {
  const calls: string[] = [];
  const response = await handleComboChat({
    body: { model: models[0] },
    combo: {
      name: `crash-storm-${Math.random().toString(16).slice(2)}`,
      strategy: "priority",
      models,
      config: { maxRetries, maxSetRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      calls.push(modelStr);
      if (modelStr !== failing) return jsonResponse(200, OK_BODY);
      const n = calls.filter((c) => c === failing).length;
      return answer(n);
    },
    isModelAvailable: async () => true,
    log: { info() {}, warn() {}, debug() {}, error() {} } as never,
    settings: {},
    allCombos: null,
  });
  await response.body?.cancel();
  return { status: response.status, calls };
}

function uniqueModels(tag: string) {
  const provider = `csb${tag}${Math.random().toString(16).slice(2, 8)}`;
  return { provider, failing: `${provider}/model-a`, healthy: "openai/gpt-storm-healthy" };
}

function gateDeps(traceInvocationId: string) {
  return {
    strategy: "priority",
    combo: { name: "t", models: [] },
    config: {},
    log: { info() {}, warn() {}, debug() {}, error() {} },
    settings: null,
    resilienceSettings: { providerCooldown: { enabled: false } },
    sticky: { targets: [], messageHash: null, stuck: false },
    effectiveSessionId: null,
    preScreenMap: new Map(),
    quotaCutoffResetWindowConfig: {},
    maxRetries: 0,
    traceInvocationId,
    clientRequestedStream: false,
    handleSingleModelWithTimeout: async () => {
      throw new Error("gates never dispatch");
    },
    body: { messages: [{ role: "user", content: "hi" }] },
    startTime: Date.now(),
    releaseStickyPinOnFailure() {},
    clearStaleLKGP() {},
  } as never;
}

function gateState(target: Record<string, unknown>) {
  return {
    orderedTargets: [target],
    fallbackCount: 0,
    recordedAttempts: 0,
    comboErrors: [],
    lastError: null,
    lastStatus: null,
    earliestRetryAfter: null,
    comboExpired: false,
    exhaustedProviders: new Set(),
    exhaustedConnections: new Set(),
    transientRateLimitedProviders: new Set(),
    abortControllers: new Map([[0, new AbortController()]]),
    dispatchedTargets: new Set(),
    targetFailureTrust: new Map(),
    comboAttemptOrder: [],
    skippedForCircuitOpen: false,
    earliestCircuitOpenRetryMs: 0,
    globalAttempts: 0,
    observedFailure: false,
    allObservedFailuresQuota: true,
    observeFailure() {},
  } as never;
}

function gateTarget(provider: string, extra: Record<string, unknown> = {}) {
  return {
    kind: "model",
    stepId: "s1",
    executionKey: `ek-${provider}`,
    modelStr: `${provider}/model-a`,
    provider,
    providerId: null,
    connectionId: "c1",
    weight: 1,
    label: null,
    ...extra,
  };
}

test("5. flag off (default): a storm records nothing and skips nothing", async () => {
  freshEnv("2");
  setFlag(null);
  breaker.resetCrashStormBreaker();
  const { provider, failing, healthy } = uniqueModels("off");
  for (let i = 0; i < 4; i++) {
    const { status, calls } = await runCombo([failing, healthy], failing, () => {
      throw localSpawnError();
    });
    assert.equal(status, 200);
    assert.deepEqual(calls, [failing, healthy], "the failing target is still dispatched");
  }
  assert.equal(breaker.isCrashStorming(provider), false);
  assert.deepEqual(breaker.crashStormStatus(), []);

  // Even with samples already in the store, the gate reads the flag first.
  breaker.recordCrashFailure(provider, "boom", 500);
  breaker.recordCrashFailure(provider, "boom", 500);
  assert.equal(breaker.isCrashStorming(provider), true);
  const target = gateTarget(provider);
  const decision = await evaluateExecuteTargetGates({
    index: 0,
    state: gateState(target),
    deps: gateDeps("inv-off"),
  });
  assert.equal(decision.kind, "proceed");
});

test("6. flag on: self-inflicted failures trip the gate and the next request skips the target", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const { provider, failing, healthy } = uniqueModels("on");
  await runCombo([failing, healthy], failing, () => {
    throw localSpawnError();
  });
  assert.equal(breaker.isCrashStorming(provider), false, "one sample is below the threshold");
  await runCombo([failing, healthy], failing, () => {
    throw localSpawnError();
  });
  assert.equal(breaker.isCrashStorming(provider), true);
  const { status, calls } = await runCombo([failing, healthy], failing, () => {
    throw localSpawnError();
  });
  assert.equal(status, 200);
  assert.deepEqual(
    calls,
    [healthy],
    "the storming target is skipped exactly once, never dispatched"
  );
});

test("6b. a string thrown by the dispatch keeps its text in the signature", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const { provider, failing, healthy } = uniqueModels("str");
  for (let i = 0; i < 2; i++) {
    await runCombo([failing, healthy], failing, () => {
      throw "spawn codex-cli ENOENT";
    });
  }
  const status = breaker.crashStormStatus();
  assert.equal(status.length, 1);
  assert.equal(status[0].provider, provider);
  assert.match(status[0].signature, /spawn codex-cli ENOENT/);
});

test("7. flag on: a genuine upstream 5xx never feeds the breaker, whatever its text", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const { provider, failing, healthy } = uniqueModels("up");
  for (let i = 0; i < 4; i++) {
    const { calls } = await runCombo([failing, healthy], failing, () =>
      jsonResponse(500, UPSTREAM_500)
    );
    assert.deepEqual(calls, [failing, healthy]);
  }
  assert.equal(breaker.isCrashStorming(provider), false);
  assert.deepEqual(breaker.crashStormStatus(), []);

  // Same count, but the upstream prose reads exactly like a local execution error.
  for (let i = 0; i < 4; i++) {
    const { calls } = await runCombo([failing, healthy], failing, () =>
      jsonResponse(500, UPSTREAM_500_LOCAL_TEXT)
    );
    assert.deepEqual(calls, [failing, healthy], "text alone never skips a provider");
  }
  assert.equal(breaker.isCrashStorming(provider), false);
  assert.deepEqual(breaker.crashStormStatus(), []);
});

test("8. flag on: same-target retries add one sample per target, and the first qualifying failure counts on any retry", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();

  // Every retry is a local failure: exactly one sample per request, not one per attempt.
  const retried = uniqueModels("re");
  const first = await runCombo(
    [retried.failing, retried.healthy],
    retried.failing,
    () => {
      throw localSpawnError();
    },
    3
  );
  assert.ok(
    first.calls.filter((c) => c === retried.failing).length > 1,
    "the target really was retried"
  );
  assert.equal(breaker.isCrashStorming(retried.provider), false, "one request = one sample");
  await runCombo(
    [retried.failing, retried.healthy],
    retried.failing,
    () => {
      throw localSpawnError();
    },
    3
  );
  assert.equal(breaker.isCrashStorming(retried.provider), true, "two requests = two samples");

  // Upstream 500 first, local failure only on the retry: the retry's failure must count.
  const late = uniqueModels("late");
  const answerLate = (n: number) =>
    n === 1
      ? jsonResponse(500, UPSTREAM_500)
      : (() => {
          throw localSpawnError();
        })();
  await runCombo([late.failing, late.healthy], late.failing, answerLate, 3);
  assert.equal(breaker.isCrashStorming(late.provider), false, "one sample after one request");
  await runCombo([late.failing, late.healthy], late.failing, answerLate, 3);
  assert.equal(breaker.isCrashStorming(late.provider), true, "the retry failure fed the breaker");
});

test("9. gate: a storming provider skips with trace reason crash_storm, a healthy one proceeds", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const stormy = `gate-stormy-${Date.now()}`;
  const healthy = `gate-healthy-${Date.now()}`;
  breaker.recordCrashFailure(stormy, "spawn x ENOENT", 500);
  breaker.recordCrashFailure(stormy, "spawn x ENOENT", 500);

  const invocationId = trace.createInvocationId();
  trace.startComboTrace(invocationId, { comboName: "t", strategy: "priority" });
  const target = gateTarget(stormy);
  const state = gateState(target) as unknown as { fallbackCount: number };
  const skipped = await evaluateExecuteTargetGates({
    index: 0,
    state: state as never,
    deps: gateDeps(invocationId),
  });
  assert.equal(skipped.kind, "skip");
  assert.equal(state.fallbackCount, 1);
  const finished = trace.finalizeComboTrace(invocationId, []);
  const entry = finished?.decisions.find((d) => d.target === target.modelStr);
  assert.equal(entry?.reason, "crash_storm");
  assert.equal(entry?.decision, "skipped_before_dispatch");
  assert.ok(trace.COMBO_SKIP_REASONS.includes("crash_storm"));

  const proceeded = await evaluateExecuteTargetGates({
    index: 0,
    state: gateState(gateTarget(healthy)),
    deps: gateDeps("inv-healthy"),
  });
  assert.equal(proceeded.kind, "proceed");
});

test("10. gate: a protected priority target stops with the safe 503", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const stormy = `gate-protected-${Date.now()}`;
  breaker.recordCrashFailure(stormy, "spawn x ENOENT", 500);
  breaker.recordCrashFailure(stormy, "spawn x ENOENT", 500);
  const decision = await evaluateExecuteTargetGates({
    index: 0,
    state: gateState(gateTarget(stormy, { fallbackOnlyOnQuotaExhaustion: true })),
    deps: gateDeps("inv-protected"),
  });
  assert.equal(decision.kind, "skip");
  const result = (decision as unknown as { result: { response: Response } }).result;
  assert.equal(result.response.status, 503);
  await result.response.body?.cancel();
});

test("11. composition: a skipped target emits no attempt and a 429 never feeds the breaker", async () => {
  freshEnv("2");
  setFlag(true);
  breaker.resetCrashStormBreaker();
  const { provider, failing, healthy } = uniqueModels("co");
  breaker.recordCrashFailure(provider, "spawn x ENOENT", 500);
  breaker.recordCrashFailure(provider, "spawn x ENOENT", 500);
  const attempts: string[] = [];
  const off = eventBus.on("combo.target.attempt", (payload: { model: string }) => {
    attempts.push(payload.model);
  });
  try {
    const { status, calls } = await runCombo([failing, healthy], failing, () => {
      throw localSpawnError();
    });
    assert.equal(status, 200);
    assert.deepEqual(calls, [healthy]);
    assert.deepEqual(attempts, [healthy], "the skip happens before any attempt is announced");
  } finally {
    off();
  }

  // A full account semaphore is a 429: local, but not a crash, and it keeps its own retries.
  breaker.resetCrashStormBreaker();
  const other = uniqueModels("sm");
  breaker.recordCrashFailure(other.provider, "spawn codex ENOENT", 429);
  assert.deepEqual(breaker.crashStormStatus(), []);
});
