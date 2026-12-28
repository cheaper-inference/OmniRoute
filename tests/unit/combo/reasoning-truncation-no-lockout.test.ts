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

const DEFAULT_MODELS = [
  {
    model: "openrouter/deepseek/deepseek-r1",
    connectionId: "conn-primary",
    weight: 0,
  },
  {
    model: "openai/gpt-4o-mini",
    connectionId: "conn-fallback",
    weight: 0,
  },
];

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function truncatedReasoningLengthResponse(maxTokens = 2500): Response {
  return jsonResponse({
    choices: [
      {
        message: {
          role: "assistant",
          content: null,
          reasoning_content: "Thinking through the JSON schema...",
        },
        finish_reason: "length",
      },
    ],
    usage: {
      prompt_tokens: 180,
      completion_tokens: maxTokens,
      completion_tokens_details: { reasoning_tokens: maxTokens },
    },
  });
}

function truncatedReasoningRatioResponse(
  completionTokens = 2500,
  reasoningTokens = 2400
): Response {
  return jsonResponse({
    choices: [
      {
        message: {
          role: "assistant",
          content: null,
          reasoning_content: "Thinking through the JSON schema...",
        },
      },
    ],
    usage: {
      prompt_tokens: 180,
      completion_tokens: completionTokens,
      reasoning_tokens: reasoningTokens,
    },
  });
}

function emptyContentResponse(): Response {
  return jsonResponse({
    choices: [{ message: { role: "assistant", content: "" } }],
  });
}

function healthyResponse(text: string): Response {
  return jsonResponse({
    choices: [
      {
        message: { role: "assistant", content: text },
        finish_reason: "stop",
      },
    ],
    usage: { prompt_tokens: 100, completion_tokens: 42 },
  });
}

async function runCombo(opts: {
  name: string;
  models?: Array<{
    model: string;
    connectionId: string;
    weight: number;
    fallbackOnlyOnQuotaExhaustion?: boolean;
  }>;
  body?: Record<string, unknown>;
  config?: Record<string, unknown>;
  settings?: Record<string, unknown> | null;
  respond: (model: string) => Response;
}): Promise<{ response: Response; calls: string[] }> {
  const calls: string[] = [];
  const response = await handleComboChat({
    body: opts.body ?? {
      stream: false,
      max_tokens: 2500,
      messages: [{ role: "user", content: "Return JSON" }],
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

test("classifyQualityFailure marks reasoning truncation as requestScoped while keeping status 502 and kind quality", async () => {
  const byLength = await validateResponseQuality(
    truncatedReasoningLengthResponse(2500),
    false,
    silentLog
  );
  assert.equal(byLength.valid, false);
  assert.match(byLength.reason ?? "", /reasoning truncated at token limit/i);
  assert.equal(byLength.requestScoped, true);
  assert.deepEqual(classifyQualityFailure(byLength), {
    status: 502,
    kind: "quality",
    requestScoped: true,
  });

  const byRatio = await validateResponseQuality(
    truncatedReasoningRatioResponse(2500, 2400),
    false,
    silentLog
  );
  assert.equal(byRatio.valid, false);
  assert.match(byRatio.reason ?? "", /reasoning consumed/i);
  assert.equal(byRatio.requestScoped, true);
  assert.deepEqual(classifyQualityFailure(byRatio), {
    status: 502,
    kind: "quality",
    requestScoped: true,
  });

  const plainEmpty = await validateResponseQuality(emptyContentResponse(), false, silentLog);
  assert.equal(plainEmpty.valid, false);
  assert.equal(plainEmpty.requestScoped, undefined);
  assert.deepEqual(classifyQualityFailure(plainEmpty), {
    status: 502,
    kind: "quality",
    requestScoped: false,
  });
});

test("reasoning truncation at finish_reason=length fails over to next target without locking out the model", async () => {
  const first = await runCombo({
    name: "reasoning-truncation-combo",
    body: {
      stream: false,
      max_tokens: 2500,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: "Return JSON" }],
    },
    respond: (model) =>
      model.startsWith("openrouter/")
        ? truncatedReasoningLengthResponse(2500)
        : healthyResponse('{"ok":true}'),
  });

  assert.equal(first.response.ok, true);
  const firstJson = (await first.response.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  assert.equal(firstJson.choices[0].message.content, '{"ok":true}');
  assert.deepEqual(first.calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  assert.equal(
    isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"),
    false,
    "reasoning truncation must not lock out the model"
  );
  assert.equal(getModelLockoutInfo("openrouter", "conn-primary", "deepseek/deepseek-r1"), null);

  // Second unrelated request with larger max_tokens still routes to the primary without lockout skip.
  const second = await runCombo({
    name: "reasoning-truncation-combo",
    body: {
      stream: false,
      max_tokens: 8192,
      messages: [{ role: "user", content: "Run tool call" }],
    },
    respond: () => healthyResponse("primary ok"),
  });

  assert.equal(second.response.ok, true);
  assert.deepEqual(second.calls, ["openrouter/deepseek/deepseek-r1"]);
});

test("reasoning consumed >= 90% without finish_reason fails over without locking out the model", async () => {
  const { response, calls } = await runCombo({
    name: "reasoning-ratio-combo",
    respond: (model) =>
      model.startsWith("openrouter/")
        ? truncatedReasoningRatioResponse(2500, 2400)
        : healthyResponse("fallback ok"),
  });

  assert.equal(response.ok, true);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  assert.equal(
    isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"),
    false,
    "reasoning ratio exhaustion must not lock out the model"
  );
});

test("reasoning truncation skips duplicate connection of same provider/model while failing over to sibling provider/model", async () => {
  const { response, calls } = await runCombo({
    name: "reasoning-multi-conn-combo",
    models: [
      {
        model: "openrouter/deepseek/deepseek-r1",
        connectionId: "conn-primary-a",
        weight: 0,
      },
      {
        model: "openrouter/deepseek/deepseek-r1",
        connectionId: "conn-primary-b",
        weight: 0,
      },
      {
        model: "openai/gpt-4o-mini",
        connectionId: "conn-sibling",
        weight: 0,
      },
    ],
    body: { stream: false, max_tokens: 1500, messages: [{ role: "user", content: "Return JSON" }] },
    respond: (model) =>
      model.startsWith("openrouter/")
        ? truncatedReasoningLengthResponse(1500)
        : healthyResponse("sibling ok"),
  });

  assert.equal(response.ok, true);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  assert.equal(isModelLocked("openrouter", "conn-primary-a", "deepseek/deepseek-r1"), false);
  assert.equal(isModelLocked("openrouter", "conn-primary-b", "deepseek/deepseek-r1"), false);
});

test("reasoning truncation on primary preserves configured maxSetRetries for sibling target", async () => {
  let siblingAttempts = 0;
  const { response, calls } = await runCombo({
    name: "reasoning-set-retry-combo",
    config: { maxSetRetries: 1, setRetryDelayMs: 0 },
    settings: null,
    respond: (model) => {
      if (model.startsWith("openrouter/")) return truncatedReasoningLengthResponse(2500);
      siblingAttempts += 1;
      return siblingAttempts === 1
        ? jsonResponse({ error: { message: "transient upstream 503" } }, 503)
        : healthyResponse("sibling recovered on set retry");
    },
  });

  assert.equal(response.ok, true);
  assert.deepEqual(calls, [
    "openrouter/deepseek/deepseek-r1",
    "openai/gpt-4o-mini",
    "openai/gpt-4o-mini",
  ]);
});

test("reasoning truncation preserves same-version effort-tier family fallback", async () => {
  const { response, calls } = await runCombo({
    name: "effort-tier-family-fallback",
    models: [
      {
        model: "antigravity/gemini-4-carbon-high",
        connectionId: "conn-agy",
        weight: 0,
      },
    ],
    respond: (model) =>
      model.endsWith("-high")
        ? truncatedReasoningLengthResponse(2500)
        : healthyResponse("recovered on lower effort tier"),
  });

  assert.equal(response.ok, true);
  assert.deepEqual(calls, [
    "antigravity/gemini-4-carbon-high",
    "antigravity/gemini-4-carbon-medium",
  ]);
  assert.equal(isModelLocked("antigravity", "conn-agy", "gemini-4-carbon-high"), false);
});

test("configured responseValidation predicate still marks reasoning truncation requestScoped and skips lockout", async () => {
  const predicate = { minContentLength: 1 };
  const truncatedVerdict = await validateResponseQuality(
    truncatedReasoningLengthResponse(2500),
    false,
    silentLog,
    predicate
  );
  assert.equal(truncatedVerdict.valid, false);
  assert.equal(truncatedVerdict.requestScoped, true);
  assert.deepEqual(classifyQualityFailure(truncatedVerdict), {
    status: 502,
    kind: "quality",
    requestScoped: true,
  });

  const emptyVerdict = await validateResponseQuality(
    emptyContentResponse(),
    false,
    silentLog,
    predicate
  );
  assert.equal(emptyVerdict.valid, false);
  assert.equal(emptyVerdict.requestScoped, undefined);
  assert.deepEqual(classifyQualityFailure(emptyVerdict), {
    status: 502,
    kind: "quality",
    requestScoped: false,
  });

  const { response, calls } = await runCombo({
    name: "reasoning-predicate-combo",
    config: { responseValidation: predicate },
    respond: (model) =>
      model.startsWith("openrouter/")
        ? truncatedReasoningLengthResponse(2500)
        : healthyResponse("fallback ok"),
  });
  assert.equal(response.ok, true);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  assert.equal(
    isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"),
    false,
    "configured predicate rejection on reasoning truncation must not lock out the model"
  );
});

test("all targets replay-suppressed with maxSetRetries preserves 502 diagnostics without a no-op set retry", async () => {
  const { response, calls } = await runCombo({
    name: "all-truncated-set-retry",
    config: { maxSetRetries: 1, setRetryDelayMs: 0 },
    settings: null,
    respond: () => truncatedReasoningLengthResponse(2500),
  });

  assert.equal(response.status, 502);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  const body = (await response.json()) as {
    error?: { message?: string };
    diagnostics?: { attempted?: number };
  };
  assert.equal(body.diagnostics?.attempted, 2);
  assert.match(body.error?.message ?? "", /reasoning truncated at token limit/i);
});

test("earlier unprotected reasoning truncation does not bypass a later protected priority step for the same model", async () => {
  const { response, calls } = await runCombo({
    name: "protected-step-barrier",
    models: [
      {
        model: "openrouter/deepseek/deepseek-r1",
        connectionId: "conn-unprotected",
        weight: 0,
      },
      {
        model: "openrouter/deepseek/deepseek-r1",
        connectionId: "conn-protected",
        weight: 0,
        fallbackOnlyOnQuotaExhaustion: true,
      },
      {
        model: "openai/gpt-4o-mini",
        connectionId: "conn-fallback",
        weight: 0,
      },
    ],
    respond: (model) =>
      model.startsWith("openrouter/")
        ? truncatedReasoningLengthResponse(2500)
        : healthyResponse("should not bypass protected stop"),
  });

  assert.equal(response.status, 502);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openrouter/deepseek/deepseek-r1"]);
});

test("regression control: genuine empty-content 200 quality failure still records model lockout", async () => {
  const { response, calls } = await runCombo({
    name: "empty-content-lockout-control",
    body: { stream: false, messages: [{ role: "user", content: "Hello" }] },
    respond: (model) =>
      model.startsWith("openrouter/") ? emptyContentResponse() : healthyResponse("fallback ok"),
  });

  assert.equal(response.ok, true);
  assert.deepEqual(calls, ["openrouter/deepseek/deepseek-r1", "openai/gpt-4o-mini"]);
  assert.equal(
    isModelLocked("openrouter", "conn-primary", "deepseek/deepseek-r1"),
    true,
    "non-request-scoped empty-content quality failure must still record model lockout"
  );
});
