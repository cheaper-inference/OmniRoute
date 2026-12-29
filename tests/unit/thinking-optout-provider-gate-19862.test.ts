// #19862: a Chat Completions opt-out (reasoning_effort none/off) reaches Claude-format targets
// as thinking disabled only on providers whose contract is verified to accept that field.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-optout-gate-test-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { applyNoThinkingAlias } = await import("../../open-sse/utils/noThinkingAlias.ts");
const { normalizeReasoningRequest } =
  await import("../../src/shared/reasoning/effortStandardization.ts");
const { resolveSyncedModelIdAndEffort } = await import("../../src/sse/services/model.ts");
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { attachReasoningRuleDirective } = await import("../../src/lib/reasoningRouting/policy.ts");
const { captureDeferredClientRawBody } = await import("../../src/sse/handlers/chatAdmission.ts");
const { setThinkingBudgetConfig } = await import("../../open-sse/services/thinkingBudget.ts");

const MODEL = "claude-sonnet-4-6";

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function prepare(provider: string, source: Record<string, unknown>, viaClientRequest = false) {
  const rawBody = { model: MODEL, messages: [{ role: "user", content: "Hello" }], ...source };
  return prepareUpstreamBody({
    translatedBody: {
      max_tokens: 2000,
      messages: [{ role: "user", content: "Hello" }],
      thinking: { type: "disabled" },
    },
    modelToCall: MODEL,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: MODEL,
    ...(viaClientRequest
      ? { clientRawRequest: { body: rawBody, headers: new Headers() } }
      : { rawBody }),
  });
}

test("a verified provider keeps the reasoning_effort opt-out as thinking disabled", async () => {
  for (const provider of ["anthropic", "claude"]) {
    for (const effort of ["none", " OFF "]) {
      const prepared = await prepare(provider, { reasoning_effort: effort });
      assert.deepEqual(prepared.thinking, { type: "disabled" }, provider + " " + effort);
    }
  }
});

test("an unverified provider receives no thinking field for the reasoning_effort opt-out", async () => {
  for (const provider of [
    "cheaperinference",
    "agentrouter",
    "command-code",
    "anthropic-compatible-test",
  ]) {
    for (const [effort, viaClientRequest] of [
      ["none", false],
      [" OFF ", true],
    ] as const) {
      const prepared = await prepare(provider, { reasoning_effort: effort }, viaClientRequest);
      assert.equal(Object.hasOwn(prepared, "thinking"), false, provider + " " + effort);
    }
  }
});

test("a thinking object the client sent itself still reaches an unverified provider", async () => {
  for (const source of [
    { thinking: { type: "disabled" } },
    { thinking: { type: "disabled" }, reasoning_effort: "none" },
  ]) {
    const prepared = await prepare("cheaperinference", source);
    assert.deepEqual(prepared.thinking, { type: "disabled" }, JSON.stringify(source));
  }
});

// The Chat route (src/sse/handlers/chat.ts) resolves the no-think/ alias and folds the reasoning
// controls before chatCore; chatCore keeps the client body apart as clientRawRequest.body.
async function sendThroughTranslator(
  provider: string,
  sourceFormat: string,
  clientBody: Record<string, unknown>,
  routedBody: Record<string, unknown> = clientBody
) {
  const working = structuredClone(routedBody);
  applyNoThinkingAlias(working, { claudeFormat: false });
  const routed = normalizeReasoningRequest(working);
  const translatedBody = await translateRequest(
    sourceFormat,
    FORMATS.CLAUDE,
    MODEL,
    structuredClone({ ...routed, model: MODEL }),
    false,
    null,
    provider
  );
  return prepareUpstreamBody({
    translatedBody,
    modelToCall: MODEL,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: MODEL,
    rawBody: routed,
    clientRawRequest: { body: clientBody, headers: new Headers() },
  });
}

const CHAT_MESSAGES = [{ role: "user", content: "Hello" }];

async function assertOptOutGate(
  sourceFormat: string,
  build: (provider: string) => Record<string, unknown>,
  label: string,
  route: (clientBody: Record<string, unknown>) => Record<string, unknown> = (clientBody) =>
    clientBody
) {
  for (const provider of ["cheaperinference", "agentrouter"]) {
    const clientBody = build(provider);
    const prepared = await sendThroughTranslator(
      provider,
      sourceFormat,
      clientBody,
      route(clientBody)
    );
    assert.equal(Object.hasOwn(prepared, "thinking"), false, label + " " + provider);
  }
  for (const provider of ["anthropic", "kimi-coding-apikey"]) {
    const clientBody = build(provider);
    const prepared = await sendThroughTranslator(
      provider,
      sourceFormat,
      clientBody,
      route(clientBody)
    );
    assert.deepEqual(prepared.thinking, { type: "disabled" }, label + " " + provider);
  }
}

test("both Kimi Coding providers keep the reasoning_effort opt-out as thinking disabled", async () => {
  for (const provider of ["kimi-coding", "kimi-coding-apikey"]) {
    for (const effort of ["none", "off"]) {
      const prepared = await sendThroughTranslator(provider, FORMATS.OPENAI, {
        model: MODEL,
        messages: CHAT_MESSAGES,
        max_tokens: 2000,
        reasoning_effort: effort,
      });
      assert.deepEqual(prepared.thinking, { type: "disabled" }, provider + " " + effort);
    }
  }
});

test("the gate covers a raw Responses body with reasoning.effort none", async () => {
  await assertOptOutGate(
    FORMATS.OPENAI_RESPONSES,
    () => ({
      model: MODEL,
      input: "Hello",
      max_output_tokens: 2000,
      reasoning: { effort: "none" },
    }),
    "responses reasoning.effort"
  );
});

test("the gate covers the canonical effort none", async () => {
  await assertOptOutGate(
    FORMATS.OPENAI,
    () => ({ model: MODEL, messages: CHAT_MESSAGES, max_tokens: 2000, effort: "none" }),
    "canonical effort"
  );
});

test("the gate covers reasoning.enabled false", async () => {
  await assertOptOutGate(
    FORMATS.OPENAI,
    () => ({
      model: MODEL,
      messages: CHAT_MESSAGES,
      max_tokens: 2000,
      reasoning: { enabled: false },
    }),
    "reasoning.enabled false"
  );
});

test("the gate covers the no-think/ alias on the Chat route", async () => {
  await assertOptOutGate(
    FORMATS.OPENAI,
    (provider) => ({
      model: "no-think/" + provider + "/" + MODEL,
      messages: CHAT_MESSAGES,
      max_tokens: 2000,
    }),
    "no-think alias"
  );
});

test("the no-think/ alias on /v1/messages keeps its thinking disabled", async () => {
  for (const provider of ["cheaperinference", "agentrouter"]) {
    const clientBody = {
      model: "no-think/" + provider + "/" + MODEL,
      messages: CHAT_MESSAGES,
      max_tokens: 2000,
    };
    const routed = structuredClone(clientBody);
    applyNoThinkingAlias(routed, { claudeFormat: true });
    const prepared = await prepareUpstreamBody({
      translatedBody: { max_tokens: 2000, messages: CHAT_MESSAGES, thinking: { type: "disabled" } },
      modelToCall: MODEL,
      provider,
      targetFormat: FORMATS.CLAUDE,
      credentials: null,
      originModel: MODEL,
      rawBody: routed,
      clientRawRequest: { body: clientBody, headers: new Headers() },
    });
    assert.deepEqual(prepared.thinking, { type: "disabled" }, provider);
  }
});

test("a catalog opt-out variant adds no thinking and keeps temperature and max_tokens", async () => {
  const catalog = [{ id: MODEL, supportedThinkingEfforts: ["none", "off", "low", "high"] }];
  for (const suffix of ["none", "off"]) {
    const variant = resolveSyncedModelIdAndEffort(
      "cheaperinference",
      MODEL + "-" + suffix,
      catalog
    );
    assert.deepEqual(variant, { modelId: MODEL, effort: suffix });
    const prepared = await prepareUpstreamBody({
      translatedBody: { max_tokens: 2000, temperature: 0.7, messages: CHAT_MESSAGES },
      modelToCall: MODEL,
      provider: "cheaperinference",
      targetFormat: FORMATS.CLAUDE,
      credentials: null,
      originModel: MODEL,
      resolvedThinkingEffort: variant.effort,
      rawBody: { model: MODEL, messages: CHAT_MESSAGES },
    });
    assert.equal(Object.hasOwn(prepared, "thinking"), false, suffix);
    assert.equal(prepared.temperature, 0.7, suffix);
    assert.equal(prepared.max_tokens, 2000, suffix);
  }
});

test("the gate covers a /v1beta Gemini thinkingLevel opt-out", async () => {
  // The /v1beta route converts the Gemini body and keeps the original one as the client body.
  const toGemini = (thinkingConfig: Record<string, unknown>) => ({
    contents: [{ role: "user", parts: [{ text: "Hello" }] }],
    generationConfig: { maxOutputTokens: 2000, thinkingConfig },
  });
  for (const level of ["off", "disabled", "false", "none", " NONE ", false]) {
    await assertOptOutGate(
      FORMATS.OPENAI,
      () => toGemini({ thinkingLevel: level }),
      "gemini thinkingLevel " + JSON.stringify(level),
      (geminiBody) => convertGeminiToInternal(structuredClone(geminiBody), MODEL, false)
    );
  }
});

function withReasoningRule(effortMode: string) {
  return (clientBody: Record<string, unknown>) =>
    attachReasoningRuleDirective(clientBody, {
      rule: {
        id: "rule-off",
        name: "off",
        scope: "connection",
        effortMode,
        budgetAction: "preserve",
        budgetTokens: null,
      },
      sourceModel: MODEL,
      targetModel: MODEL,
      sourceEffort: null,
      targetEffort: "none",
      capability: "supported",
      warnings: [],
    } as unknown as Parameters<typeof attachReasoningRuleDirective>[1]);
}

test("the gate covers a reasoning rule whose target effort is none", async () => {
  const chat = () => ({ model: MODEL, messages: CHAT_MESSAGES, max_tokens: 2000 });
  await assertOptOutGate(FORMATS.OPENAI, chat, "force rule", withReasoningRule("force"));
  await assertOptOutGate(FORMATS.OPENAI, chat, "default rule", withReasoningRule("default"));
  // A forced rule clears the client's thinking object too, so that object does not keep it.
  await assertOptOutGate(
    FORMATS.OPENAI,
    () => ({ ...chat(), thinking: { type: "enabled", budget_tokens: 2048 } }),
    "force rule over a client thinking object",
    withReasoningRule("force")
  );
});

test("a default none rule keeps the thinking object the client sent", async () => {
  for (const provider of ["cheaperinference", "agentrouter"]) {
    const clientBody = {
      model: MODEL,
      messages: CHAT_MESSAGES,
      max_tokens: 2000,
      thinking: { type: "disabled" },
    };
    const prepared = await sendThroughTranslator(
      provider,
      FORMATS.OPENAI,
      clientBody,
      withReasoningRule("default")(clientBody)
    );
    assert.deepEqual(prepared.thinking, { type: "disabled" }, provider);
    // An enabled object is what the default rule leaves in place, so it reaches the provider.
    const enabledBody = { ...clientBody, thinking: { type: "enabled", budget_tokens: 1024 } };
    const enabled = await sendThroughTranslator(
      provider,
      FORMATS.OPENAI,
      enabledBody,
      withReasoningRule("default")(enabledBody)
    );
    assert.equal(
      (enabled.thinking as Record<string, unknown> | undefined)?.type,
      "enabled",
      provider
    );
  }
});

test("the gate covers a boolean thinking next to the effort opt-out", async () => {
  for (const thinking of [false, true]) {
    await assertOptOutGate(
      FORMATS.OPENAI,
      () => ({
        model: MODEL,
        messages: CHAT_MESSAGES,
        max_tokens: 2000,
        thinking,
        reasoning_effort: "none",
      }),
      "thinking " + thinking
    );
  }
});

test("a thinking object in the routed body keeps reaching the provider", async () => {
  for (const provider of ["cheaperinference", "agentrouter"]) {
    const clientBody = { model: MODEL, messages: CHAT_MESSAGES, max_tokens: 2000 };
    const prepared = await sendThroughTranslator(provider, FORMATS.OPENAI, clientBody, {
      ...clientBody,
      thinking: { type: "disabled" },
      reasoning_effort: "none",
    });
    assert.deepEqual(prepared.thinking, { type: "disabled" }, provider);
    // Without AUTO the client's enabled object wins over the opt-out, and still reaches the provider.
    const enabled = await sendThroughTranslator(provider, FORMATS.OPENAI, {
      ...clientBody,
      thinking: { type: "enabled", budget_tokens: 1024 },
      reasoning_effort: "none",
    });
    assert.equal(
      (enabled.thinking as Record<string, unknown> | undefined)?.type,
      "enabled",
      provider
    );
  }
});

test("the no-think/ alias on the Chat route drops a thinking object the client also sent", async () => {
  // chat.ts captures the client fields before the alias rewrites the body, and chatAdmission
  // restores them for clientRawRequest.body: the client body keeps its object, the routed one
  // carries reasoning_effort "none" instead.
  const sendAliased = async (provider: string, thinking: Record<string, unknown>) => {
    const body: Record<string, unknown> = {
      model: "no-think/" + MODEL,
      messages: CHAT_MESSAGES,
      max_tokens: 4000,
      thinking,
    };
    const deferred = captureDeferredClientRawBody(body);
    applyNoThinkingAlias(body, { claudeFormat: false });
    const routed = normalizeReasoningRequest(body) as Record<string, unknown>;
    const clientBody = deferred.withClientBody((restored) => structuredClone(restored)) as Record<
      string,
      unknown
    >;
    assert.deepEqual(clientBody.thinking, thinking);
    const translated = await translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      MODEL,
      structuredClone({ ...routed, model: MODEL }),
      false,
      null,
      provider
    );
    return prepareUpstreamBody({
      translatedBody: translated,
      modelToCall: MODEL,
      provider,
      targetFormat: FORMATS.CLAUDE,
      credentials: null,
      originModel: MODEL,
      rawBody: routed,
      clientRawRequest: { body: clientBody, headers: new Headers() },
    });
  };
  for (const thinking of [{ type: "enabled", budget_tokens: 2048 }, { type: "disabled" }]) {
    for (const provider of ["cheaperinference", "agentrouter"]) {
      const prepared = await sendAliased(provider, thinking);
      assert.equal(Object.hasOwn(prepared, "thinking"), false, provider + " " + thinking.type);
    }
    for (const provider of ["anthropic", "kimi-coding-apikey"]) {
      const prepared = await sendAliased(provider, thinking);
      assert.deepEqual(prepared.thinking, { type: "disabled" }, provider + " " + thinking.type);
    }
  }
});

test("operator AUTO mode: an enabled client object does not keep the effort opt-out", async () => {
  // AUTO strips the client's object and keeps only the opt-out, so the disabled that reaches the
  // provider comes from reasoning_effort "none", not from the object.
  setThinkingBudgetConfig({ mode: "auto" });
  try {
    await assertOptOutGate(
      FORMATS.OPENAI,
      () => ({
        model: MODEL,
        messages: CHAT_MESSAGES,
        max_tokens: 4000,
        thinking: { type: "enabled", budget_tokens: 2048 },
        reasoning_effort: "none",
      }),
      "auto, enabled object + none"
    );
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
});

test("a forced tool_choice keeps the client's disabled thinking only for the verified providers", async () => {
  const forcedTool = () => ({
    model: MODEL,
    messages: CHAT_MESSAGES,
    max_tokens: 4000,
    tools: [
      {
        type: "function",
        function: { name: "get_x", parameters: { type: "object", properties: {} } },
      },
    ],
    tool_choice: { type: "function", function: { name: "get_x" } },
    thinking: { type: "disabled" },
  });
  await assertOptOutGate(FORMATS.OPENAI, forcedTool, "forced tool + disabled");
  for (const provider of ["cheaperinference", "anthropic"]) {
    const prepared = await sendThroughTranslator(provider, FORMATS.OPENAI, forcedTool());
    assert.equal(
      (prepared.tool_choice as Record<string, unknown> | undefined)?.type,
      "tool",
      provider
    );
  }
});

test("an operator custom budget of 0 keeps its disabled thinking next to the client's opt-out", async () => {
  setThinkingBudgetConfig({ mode: "custom", customBudget: 0 });
  try {
    for (const provider of ["cheaperinference", "agentrouter", "anthropic", "kimi-coding-apikey"]) {
      const prepared = await sendThroughTranslator(provider, FORMATS.OPENAI, {
        model: MODEL,
        messages: CHAT_MESSAGES,
        max_tokens: 4000,
        reasoning_effort: "none",
      });
      assert.equal(
        (prepared.thinking as Record<string, unknown> | undefined)?.type,
        "disabled",
        provider
      );
    }
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
});
