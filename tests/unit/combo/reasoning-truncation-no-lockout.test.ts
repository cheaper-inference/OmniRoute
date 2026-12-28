import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reasoning-no-lockout-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat, validateResponseQuality } =
  await import("../../../open-sse/services/combo.ts");
const { classifyQualityFailure } =
  await import("../../../open-sse/services/combo/comboPredicates.ts");
const { clearAllModelLockouts, getModelLockoutInfo, isModelLocked } =
  await import("../../../open-sse/services/accountFallback.ts");
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");

test.beforeEach(() => clearAllModelLockouts());
test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const silentLog = { info() {}, warn() {}, error() {}, debug() {} };
const PRIMARY = "openrouter/deepseek/deepseek-r1";
const FALLBACK = "openai/gpt-4o-mini";
const LOCKOUT_SETTINGS = {
  modelLockout: {
    enabled: true,
    errorCodes: [400, 429, 500, 502, 503, 504],
    baseCooldownMs: 60_000,
    maxCooldownMs: 1_800_000,
    maxBackoffSteps: 10,
    useExponentialBackoff: true,
  },
};

type ModelStep = {
  model: string;
  connectionId: string;
  weight: number;
  fallbackOnlyOnQuotaExhaustion?: boolean;
};

const step = (model: string, connectionId: string, extra?: Partial<ModelStep>): ModelStep => ({
  model,
  connectionId,
  weight: 0,
  ...extra,
});
const DEFAULT_MODELS = [step(PRIMARY, "conn-primary"), step(FALLBACK, "conn-fallback")];

const jsonRes = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const truncatedLength = (content: unknown = null, extra: Record<string, unknown> = {}) =>
  jsonRes({
    ...extra,
    choices: [{ message: { content, reasoning_content: "Thinking..." }, finish_reason: "length" }],
    usage: { completion_tokens: 2500, completion_tokens_details: { reasoning_tokens: 2500 } },
  });

const truncatedRatio = () =>
  jsonRes({
    choices: [{ message: { content: null, reasoning_content: "Thinking..." } }],
    usage: { completion_tokens: 2500, reasoning_tokens: 2400 },
  });

const emptyContent = () => jsonRes({ choices: [{ message: { content: "" } }] });
const healthy = (content = "ok") =>
  jsonRes({
    choices: [{ message: { content }, finish_reason: "stop" }],
    usage: { completion_tokens: 42 },
  });

async function runCombo(opts: {
  name: string;
  models?: ModelStep[];
  body?: Record<string, unknown>;
  config?: Record<string, unknown>;
  settings?: Record<string, unknown> | null;
  respond: (model: string) => Response;
}) {
  const calls: string[] = [];
  const response = await handleComboChat({
    body: opts.body ?? {
      stream: false,
      max_tokens: 2500,
      messages: [{ role: "user", content: "hi" }],
    },
    combo: {
      name: opts.name,
      strategy: "priority",
      models: opts.models ?? DEFAULT_MODELS,
      config: { maxRetries: 0, retryDelayMs: 0, ...opts.config },
    },
    handleSingleModel: async (_body: unknown, model: string) => {
      calls.push(model);
      return opts.respond(model);
    },
    isModelAvailable: async () => true,
    log: silentLog,
    settings: opts.settings === undefined ? LOCKOUT_SETTINGS : opts.settings,
    allCombos: null,
    relayOptions: null as never,
  });
  return { response, calls };
}

test("classifyQualityFailure marks reasoning truncation requestScoped across built-in and predicate paths", async () => {
  const predicate = { minContentLength: 1 };
  const cases = [
    { name: "length", res: truncatedLength(), pred: undefined, scoped: true, re: /truncated/i },
    { name: "ratio", res: truncatedRatio(), pred: undefined, scoped: true, re: /consumed/i },
    { name: "empty", res: emptyContent(), pred: undefined, scoped: false, re: /empty/i },
    { name: "predicate+null", res: truncatedLength(), pred: predicate, scoped: true },
    { name: "predicate+whitespace", res: truncatedLength("   "), pred: predicate, scoped: true },
    { name: "predicate+emptyArray", res: truncatedLength([]), pred: predicate, scoped: true },
    {
      name: "predicate+emptyParts",
      res: truncatedLength([{ type: "text", text: "  " }]),
      pred: predicate,
      scoped: true,
    },
    { name: "predicate+emptyContent", res: emptyContent(), pred: predicate, scoped: false },
    {
      name: "predicate+topLevelError",
      res: truncatedLength(null, { error: { message: "upstream boom" } }),
      pred: predicate,
      scoped: false,
    },
  ];
  for (const c of cases) {
    const out = await validateResponseQuality(c.res, false, silentLog, c.pred);
    assert.equal(out.valid, false, c.name);
    if (c.re) assert.match(out.reason ?? "", c.re, c.name);
    assert.deepEqual(
      classifyQualityFailure(out),
      { status: 502, kind: "quality", requestScoped: c.scoped },
      c.name
    );
  }
});

test("reasoning truncation (length, ratio, and configured predicate) fails over without locking out the model", async () => {
  for (const [name, primaryRes, config] of [
    ["length-failover", () => truncatedLength(), {}],
    ["ratio-failover", () => truncatedRatio(), {}],
    [
      "predicate-failover",
      () => truncatedLength("  "),
      { responseValidation: { minContentLength: 1 } },
    ],
  ] as const) {
    clearAllModelLockouts();
    const first = await runCombo({
      name,
      config,
      respond: (m) => (m === PRIMARY ? primaryRes() : healthy("fallback")),
    });
    assert.equal(first.response.ok, true, name);
    assert.deepEqual(first.calls, [PRIMARY, FALLBACK], name);
    assert.equal(isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"), false, name);
    assert.equal(getModelLockoutInfo("openrouter", "conn-primary", "deepseek/deepseek-r1"), null);
  }

  // Subsequent unrelated higher-budget request still routes to primary without lockout skip.
  const followUp = await runCombo({
    name: "length-failover",
    body: { stream: false, max_tokens: 8192, messages: [{ role: "user", content: "tool call" }] },
    respond: () => healthy("primary"),
  });
  assert.equal(followUp.response.ok, true);
  assert.deepEqual(followUp.calls, [PRIMARY]);
});

test("reasoning truncation skips duplicate connection of same provider/model while failing over to sibling", async () => {
  const { response, calls } = await runCombo({
    name: "multi-conn",
    models: [step(PRIMARY, "conn-a"), step(PRIMARY, "conn-b"), step(FALLBACK, "conn-sibling")],
    respond: (m) => (m === PRIMARY ? truncatedLength() : healthy("sibling")),
  });
  assert.equal(response.ok, true);
  assert.deepEqual(calls, [PRIMARY, FALLBACK]);
  assert.equal(isModelLocked("openrouter", "conn-a", "deepseek/deepseek-r1"), false);
  assert.equal(isModelLocked("openrouter", "conn-b", "deepseek/deepseek-r1"), false);
});

test("reasoning truncation preserves sibling maxSetRetries and avoids no-op retries when no eligible target remains", async () => {
  let siblingCalls = 0;
  const recovered = await runCombo({
    name: "set-retry-sibling",
    config: { maxSetRetries: 1, setRetryDelayMs: 0 },
    settings: null,
    respond: (m) => {
      if (m === PRIMARY) return truncatedLength();
      return ++siblingCalls === 1
        ? jsonRes({ error: { message: "transient 503" } }, 503)
        : healthy();
    },
  });
  assert.equal(recovered.response.ok, true);
  assert.deepEqual(recovered.calls, [PRIMARY, FALLBACK, FALLBACK]);

  // All targets replay-suppressed: stop after pass 1 and preserve diagnostics.
  const allTruncated = await runCombo({
    name: "set-retry-all-truncated",
    config: { maxSetRetries: 1, setRetryDelayMs: 0 },
    settings: null,
    respond: () => truncatedLength(),
  });
  assert.equal(allTruncated.response.status, 502);
  assert.deepEqual(allTruncated.calls, [PRIMARY, FALLBACK]);
  const truncBody = (await allTruncated.response.json()) as {
    error?: { message?: string };
    diagnostics?: { attempted?: number };
  };
  assert.equal(truncBody.diagnostics?.attempted, 2);
  assert.match(truncBody.error?.message ?? "", /reasoning truncated at token limit/i);

  // Primary truncated + sibling durably exhausted (401): no no-op second set clearing comboErrors.
  const mixedExhausted = await runCombo({
    name: "set-retry-mixed-durable",
    config: { maxSetRetries: 1, setRetryDelayMs: 0 },
    settings: null,
    respond: (m) =>
      m === PRIMARY ? truncatedLength() : jsonRes({ error: { message: "invalid api key" } }, 401),
  });
  assert.deepEqual(mixedExhausted.calls, [PRIMARY, FALLBACK]);
  const mixedBody = (await mixedExhausted.response.json()) as {
    diagnostics?: { attempted?: number };
  };
  assert.equal(mixedBody.diagnostics?.attempted, 2);
});

test("reasoning truncation preserves same-version effort-tier family fallback", async () => {
  const family = await runCombo({
    name: "effort-tier-fallback",
    models: [step("antigravity/gemini-4-carbon-high", "conn-agy")],
    respond: (m) => (m.endsWith("-high") ? truncatedLength() : healthy("medium")),
  });
  assert.equal(family.response.ok, true);
  assert.deepEqual(family.calls, [
    "antigravity/gemini-4-carbon-high",
    "antigravity/gemini-4-carbon-medium",
  ]);
  assert.equal(isModelLocked("antigravity", "conn-agy", "gemini-4-carbon-high"), false);
});

test("reasoning truncation does not advance past a protected priority stop barrier", async () => {
  const barrier = await runCombo({
    name: "protected-barrier",
    models: [
      step(PRIMARY, "conn-unprotected"),
      step(PRIMARY, "conn-protected", { fallbackOnlyOnQuotaExhaustion: true }),
      step(FALLBACK, "conn-fallback"),
    ],
    respond: (m) => (m === PRIMARY ? truncatedLength() : healthy("bypassed")),
  });
  assert.equal(barrier.response.status, 502);
  assert.deepEqual(barrier.calls, [PRIMARY, PRIMARY]);
  const barrierBody = (await barrier.response.json()) as { error?: { message?: string } };
  assert.equal(barrierBody.error?.message, "Upstream response failed quality validation");
  assert.equal(isModelLocked("openrouter", "conn-protected", "deepseek/deepseek-r1"), false);
});

test("runtime-unit dispatch does not advance past a protected priority stop barrier", async () => {
  const child = {
    name: "protected-barrier-child",
    strategy: "priority",
    models: [{ kind: "model", model: FALLBACK, providerId: "openai", connectionId: "conn-child" }],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const combo = {
    name: "protected-barrier-runtime-units",
    strategy: "priority",
    models: [
      {
        kind: "model",
        model: PRIMARY,
        providerId: "openrouter",
        connectionId: "conn-unprotected",
      },
      {
        kind: "model",
        model: PRIMARY,
        providerId: "openrouter",
        connectionId: "conn-protected",
        fallbackOnlyOnQuotaExhaustion: true,
      },
      { kind: "model", model: FALLBACK, providerId: "openai", connectionId: "conn-fallback" },
      { kind: "combo-ref", comboName: child.name },
    ],
    config: { maxRetries: 0, retryDelayMs: 0, nestedComboMode: "execute" },
  };
  const calls: string[] = [];
  const response = await handleComboChat({
    body: { stream: false, max_tokens: 2500, messages: [{ role: "user", content: "hi" }] },
    combo,
    handleSingleModel: async (_body: unknown, model: string) => {
      calls.push(model);
      return model === PRIMARY ? truncatedLength() : healthy("bypassed");
    },
    isModelAvailable: async () => true,
    log: silentLog,
    settings: LOCKOUT_SETTINGS,
    allCombos: [combo, child],
    relayOptions: null as never,
  });
  assert.equal(response.status, 502);
  assert.deepEqual(calls, [PRIMARY, PRIMARY]);
});

test("regression control: genuine empty-content 200 quality failure still records model lockout", async () => {
  const { response, calls } = await runCombo({
    name: "empty-content-lockout-control",
    respond: (m) => (m === PRIMARY ? emptyContent() : healthy("fallback")),
  });
  assert.equal(response.ok, true);
  assert.deepEqual(calls, [PRIMARY, FALLBACK]);
  assert.equal(isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"), true);
});
