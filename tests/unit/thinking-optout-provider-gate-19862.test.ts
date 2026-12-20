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
  clientBody: Record<string, unknown>
) {
  const working = structuredClone(clientBody);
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
  label: string
) {
  for (const provider of ["cheaperinference", "agentrouter"]) {
    const prepared = await sendThroughTranslator(provider, sourceFormat, build(provider));
    assert.equal(Object.hasOwn(prepared, "thinking"), false, label + " " + provider);
  }
  for (const provider of ["anthropic", "kimi-coding-apikey"]) {
    const prepared = await sendThroughTranslator(provider, sourceFormat, build(provider));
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
