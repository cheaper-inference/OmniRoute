/**
 * A level named in the model id (`openai/gpt-6-astra-low`) was only applied to Chat targets. On a
 * Responses target the suffix was removed from the id and the level was lost, so the provider ran
 * its default: "high" on xAI, "max" on Muse Wonder.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { withModelIdEffortFallback } from "../../open-sse/handlers/chatCore/modelIdEffortFallback.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import {
  resetPayloadRulesConfigForTests,
  setPayloadRulesConfig,
} from "../../open-sse/services/payloadRules.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const harness = await createChatPipelineHarness("responses-effort-suffix");
test.after(() => harness.cleanup());

type Json = Record<string, unknown>;
type ResolvedModel = { provider: string; model: string; resolvedThinkingEffort?: string };

type PrepareRequest = { translatedBody?: Json; rawBody?: Json; savedDefaults?: Json };

async function prepare(id: string, request: PrepareRequest = {}) {
  const info = (await getModelInfo(id)) as ResolvedModel;
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider: info.provider,
    resolvedModel: info.model,
    apiFormat: undefined,
    customModelTargetFormat: undefined,
    providerSpecificData: {},
  });
  assert.equal(targetFormat, FORMATS.OPENAI_RESPONSES, id);
  return prepareUpstreamBody({
    translatedBody: { input: "hello", ...request.translatedBody },
    rawBody: request.rawBody,
    modelToCall: info.model,
    originModel: info.model,
    provider: info.provider,
    targetFormat,
    resolvedThinkingEffort: info.resolvedThinkingEffort,
    defaultThinkingEffort: "medium",
    modelRequestDefaultsById:
      request.savedDefaults && new Map([[info.model, request.savedDefaults]]),
    credentials: null,
  });
}

/** `alias/model-level`, built from the registry so that the ids stay real. */
function suffixedId(provider: string, model: string, effort: string): string {
  const entry = REGISTRY[provider];
  const row = entry.models?.find((candidate) => candidate.id === model);
  assert.ok(row?.supportedThinkingEfforts?.includes(effort), `${provider}/${model} ${effort}`);
  return `${entry.alias || provider}/${model}-${effort}`;
}

for (const [provider, model, effort] of [
  ["openai", "gpt-6-astra", "low"],
  ["openai", "gpt-5.6-sol", "none"],
  ["openai", "gpt-6.2-sol", "high"],
  ["xai", "grok-4.6", "low"],
  ["xai-oauth", "grok-4.6", "xhigh"],
  ["grok-cli", "grok-4.5", "low"],
  ["muse-code", "muse-wonder-1.0", "low"],
  ["perplexity-agent", "perplexity/kimi-k3", "low"],
  ["opencode-zen", "gpt-5.6-luna", "high"],
]) {
  test(`${provider}: ${model}-${effort} sends the level it names`, async () => {
    const body = await prepare(suffixedId(provider, model, effort));
    assert.equal(body.model, model);
    assert.deepEqual(body.reasoning, { effort });
    assert.equal(body.reasoning_effort, undefined);
  });
}

test("the level in the request wins over the one in the model id", async () => {
  const id = suffixedId("xai", "grok-4.6", "high");
  const sent = { effort: "low", summary: "auto" };
  assert.deepEqual((await prepare(id, { translatedBody: { reasoning: sent } })).reasoning, sent);
  // Translation drops an opt-out that the model does not list, so only the request still shows it.
  for (const rawBody of [
    { reasoning_effort: "none" },
    { reasoning: { effort: "none" } },
    { thinking: { type: "disabled" } },
  ]) {
    assert.equal((await prepare(id, { rawBody })).reasoning, undefined, JSON.stringify(rawBody));
  }
});

test("a request that only asks for a summary still gets the level from the model id", async () => {
  const reasoning = { summary: "auto" };
  const id = suffixedId("openai", "gpt-6-astra", "low");
  const body = await prepare(id, { translatedBody: { reasoning }, rawBody: { reasoning } });
  assert.deepEqual(body.reasoning, { summary: "auto", effort: "low" });
});

test("the level in the model id wins over the default saved for that model, as on Chat", async () => {
  const savedDefaults = { thinking: "deep" };
  const base = await prepare("openai/gpt-6-astra", { savedDefaults });
  assert.deepEqual(base.reasoning, { effort: "high" });
  const named = await prepare("openai/gpt-6-astra-low", { savedDefaults });
  assert.deepEqual(named.reasoning, { effort: "low" });
});

test("the level in the model id wins over a default payload rule, not over an override", async (t) => {
  t.after(resetPayloadRulesConfigForTests);
  const rule = { models: [{ name: "gpt-6-astra" }], params: { "reasoning.effort": "high" } };
  const level = async (id: string) => (await prepare(id)).reasoning;
  setPayloadRulesConfig({ default: [rule] });
  assert.deepEqual(await level("openai/gpt-6-astra-low"), { effort: "low" });
  assert.deepEqual(await level("openai/gpt-6-astra"), { effort: "high" });
  setPayloadRulesConfig({ override: [rule] });
  assert.deepEqual(await level("openai/gpt-6-astra-low"), { effort: "high" });
});

test("a model id without a level adds none, and neither does a catalog default", async () => {
  assert.equal((await prepare("openai/gpt-6-astra")).reasoning, undefined);
});

test("the level stays with the model that was asked for, not with its fallback", async () => {
  const body = await prepareUpstreamBody({
    translatedBody: { input: "hello" },
    modelToCall: "gpt-6-luna",
    originModel: "gpt-6-astra",
    provider: "openai",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    resolvedThinkingEffort: "max",
    credentials: null,
  });
  assert.equal(body.reasoning, undefined);
});

test("a provider without a confirmed level list keeps its default", async () => {
  for (const [provider, model] of [
    ["github", "gpt-6-astra"],
    ["opencode-go", "gpt-6-luna"],
    ["codex", "gpt-6.2-sol"],
  ]) {
    const body = await prepare(suffixedId(provider, model, "low"));
    assert.equal(body.reasoning, undefined, provider);
  }
});

test("an official model id that ends in a level is not read as base model plus level", async () => {
  let checked = 0;
  for (const [provider, entry] of Object.entries(REGISTRY)) {
    for (const { id } of entry.models ?? []) {
      if (!/-(?:none|minimal|low|medium|high|xhigh|max)$/.test(id)) continue;
      const info = (await getModelInfo(`${entry.alias || provider}/${id}`)) as ResolvedModel;
      if (info.provider !== provider) continue;
      checked++;
      assert.equal(info.resolvedThinkingEffort, undefined, `${provider}/${id}`);
    }
  }
  assert.ok(checked > 0);
});

const OK_RESPONSE = {
  id: "resp_fixture",
  object: "response",
  status: "completed",
  output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] }],
  usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
};

/** Send one Chat request for `model` and keep every body that leaves for the provider. */
async function chat(
  t: TestContext,
  model: string,
  refuse: (body: Json) => Json | null = () => null
) {
  const sent: Json[] = [];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: unknown, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body)) as Json;
      sent.push(body);
      const error = refuse(body);
      if (error) return Response.json({ error }, { status: 400 });
      return Response.json({ ...OK_RESPONSE, model: body.model });
    }
  );
  const messages = [{ role: "user", content: `hello ${crypto.randomUUID()}` }];
  const response = await harness.handleChat(
    harness.buildRequest({ body: { model, stream: false, messages } })
  );
  const text = await response.text();
  fetchMock.mock.restore();
  const dropped = response.headers.get("X-OmniRoute-Dropped-Fields");
  return { status: response.status, text, sent, dropped };
}

const levels = (sent: Json[]) => sent.map((body) => (body.reasoning as Json | undefined)?.effort);

test("the chat route sends the level from the model id to xAI", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("xai", { apiKey: "fixture-xai-key" });
  const named = await chat(t, "xai/grok-4.6-low");
  assert.equal(named.status, 200, named.text);
  assert.equal(named.sent[0].model, "grok-4.6");
  assert.deepEqual(named.sent[0].reasoning, { effort: "low" });
  assert.deepEqual(levels((await chat(t, "xai/grok-4.6")).sent), [undefined]);
});

/** OpenAI names the accepted levels; Perplexity documents only `invalid request`. */
const REFUSALS: [provider: string, model: string, level: string, sent: string, error: Json][] = [
  [
    "openai",
    "gpt-6-astra",
    "low",
    "low",
    {
      message:
        "Unsupported value: 'low' is not supported with the 'gpt-6-astra' model. Supported values are: 'medium'.",
      type: "invalid_request_error",
      param: "reasoning.effort",
      code: "unsupported_value",
    },
  ],
  ["perplexity-agent", "perplexity/kimi-k3", "low", "low", { message: "invalid request" }],
  // The gateway serves `xhigh` as `max`: the level that leaves is not the one in the id.
  ["opencode-zen", "gpt-5.6-luna", "xhigh", "max", { message: "invalid request" }],
  [
    "opencode-zen",
    "gpt-5.6-terra",
    "xhigh",
    "max",
    {
      message:
        "Unsupported value: 'max' is not supported with the 'gpt-5.6-terra' model. Supported values are: 'low', 'medium', and 'high'.",
      param: "reasoning.effort",
    },
  ],
];

for (const [provider, model, level, sent, error] of REFUSALS) {
  test(`${provider}: a refused ${level} from the id of ${model} is resent without it`, async (t) => {
    await harness.resetStorage();
    await harness.seedConnection(provider, { apiKey: `fixture-${provider}-key` });
    const id = suffixedId(provider, model, level);
    // The second round proves that the refusal did not make the id unknown.
    for (const round of [1, 2]) {
      const result = await chat(t, id, (body) => (levels([body])[0] ? error : null));
      assert.equal(result.status, 200, `round ${round}: ${result.text}`);
      assert.deepEqual(levels(result.sent), [sent, undefined]);
      assert.equal(result.dropped, "reasoning.effort", "the client can see that the level is gone");
      assert.deepEqual(new Set(result.sent.map((body) => body.model)), new Set([model]));
    }
  });
}

test("a refused level from a payload rule goes to the closest level, and is remembered", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: "fixture-openai-key" });
  setPayloadRulesConfig({
    override: [{ models: [{ name: "gpt-5.6-terra" }], params: { "reasoning.effort": "xhigh" } }],
  });
  t.after(resetPayloadRulesConfigForTests);
  const message =
    "Unsupported value: 'xhigh' is not supported with the 'gpt-5.6-terra' model. Supported values are: 'low', 'medium', and 'high'.";
  const refuse = (body: Json) =>
    levels([body])[0] === "xhigh" ? { message, param: "reasoning.effort" } : null;
  const id = suffixedId("openai", "gpt-5.6-terra", "low");
  const rounds = [];
  for (let round = 0; round < 3; round++) {
    const result = await chat(t, id, refuse);
    assert.equal(result.status, 200, result.text);
    rounds.push(levels(result.sent));
  }
  assert.deepEqual(rounds, [["xhigh", "high"], ["high"], ["high"]]);
});

test("a request refused for another reason is not sent again", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("xai", { apiKey: "fixture-xai-key" });
  const result = await chat(t, "xai/grok-4.6-low", () => ({ message: "input is too long" }));
  assert.equal(result.status, 400);
  assert.match(result.text, /input is too long/);
  assert.deepEqual(levels(result.sent), ["low"]);
});

/** Run one request through the wrapper, with an executor that refuses every body with a level. */
async function throughFallback(reasoning: Json, rawBody: Json = {}) {
  const seen: { reasoning: unknown; modelIdEffort: unknown }[] = [];
  const executor = {
    async execute(input: { body: unknown; modelIdEffort?: boolean }) {
      const sent = (input.body as Json).reasoning as Json | undefined;
      seen.push({ reasoning: sent, modelIdEffort: input.modelIdEffort });
      return new Response(null, { status: sent?.effort ? 422 : 200 });
    },
  };
  const resolve = withModelIdEffortFallback(async () => executor, {
    provider: "xai",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    originModel: "grok-4.6",
    resolvedThinkingEffort: "low",
    rawBody,
  });
  const input = {
    model: "grok-4.6",
    body: { input: "hi", reasoning },
    stream: false,
    credentials: {},
  };
  const result = (await (await resolve("xai")).execute(input)) as Response;
  return { status: result.status, seen };
}

test("the resend keeps the other reasoning options of the client", async () => {
  const { status, seen } = await throughFallback({ effort: "low", summary: "auto" });
  assert.equal(status, 200);
  assert.deepEqual(seen, [
    { reasoning: { effort: "low", summary: "auto" }, modelIdEffort: true },
    { reasoning: { summary: "auto" }, modelIdEffort: undefined },
  ]);
});

test("a level that the client set in the request is never dropped", async () => {
  const { status, seen } = await throughFallback({ effort: "low" }, { reasoning_effort: "low" });
  assert.equal(status, 422);
  assert.deepEqual(seen, [{ reasoning: { effort: "low" }, modelIdEffort: undefined }]);
});
