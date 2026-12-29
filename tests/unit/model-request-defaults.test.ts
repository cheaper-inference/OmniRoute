import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { dir, cleanup } = createTempDataDir("omniroute-model-request-defaults-");
process.env.APP_LOG_TO_FILE = "false";
process.env.OMNIROUTE_PLUGINS_DIR = path.join(dir, "plugins");

const { getModelCompatOverrides } = await import("../../src/lib/db/models.ts");
const { indexModelRequestDefaults } = await import("../../open-sse/config/modelRequestDefaults.ts");
const { GET, PUT } = await import("../../src/app/api/provider-models/route.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { openaiToClaudeRequest } =
  await import("../../open-sse/translator/request/openai-to-claude.ts");

test.after(cleanup);

function save(provider: string, modelId: string, requestDefaults: unknown) {
  return PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      body: JSON.stringify({ provider, modelId, requestDefaults }),
    })
  );
}

function read(provider: string, modelId: string) {
  const query = new URLSearchParams({ provider, requestDefaultsFor: modelId });
  return GET(new Request(`http://localhost/api/provider-models?${query}`));
}

async function upstream(provider: string, modelToCall: string, targetFormat: string, rawBody = {}) {
  return prepareUpstreamBody({
    provider,
    modelToCall,
    targetFormat,
    credentials: null,
    rawBody,
    translatedBody: { ...rawBody },
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
}

test("saved defaults reach only the selected upstream model and preserve explicit client values", async () => {
  const provider = "openai";
  const model = "gpt-4o";
  const defaults = { temperature: 0, topP: 0.8, seed: 0, maxTokens: 150, stop: ["END"] };
  assert.equal((await save(provider, model, defaults)).status, 200);
  assert.deepEqual((await (await read(provider, model)).json()).requestDefaults, defaults);
  const models = await GET(new Request("http://localhost/api/provider-models?provider=openai"));
  const listing = await models.json();
  assert.deepEqual(listing.models, []);
  assert.deepEqual(
    listing.modelCompatOverrides.find((row) => row.id === model).requestDefaults,
    defaults
  );
  const body = await upstream(provider, model, "openai");
  assert.deepEqual(
    [body.temperature, body.top_p, body.seed, body.max_tokens, body.stop],
    [0, 0.8, 0, 150, ["END"]]
  );
  const explicit = await upstream(provider, model, "openai", {
    temperature: 0.3,
    top_p: 0,
    seed: 7,
    max_completion_tokens: 50,
    stop: [],
  });
  assert.deepEqual(
    [
      explicit.temperature,
      explicit.top_p,
      explicit.seed,
      explicit.max_completion_tokens,
      explicit.stop,
    ],
    [0.3, 0, 7, 50, []]
  );
  assert.equal(explicit.max_tokens, undefined);
  assert.equal((await upstream(provider, "gpt-4o-mini", "openai")).seed, undefined);
  assert.equal((await save(provider, model, null)).status, 200);
  assert.equal((await upstream(provider, model, "openai")).seed, undefined);
});

test("an adaptive Claude model can use deep thinking or disable it without unsupported controls", async () => {
  const provider = "anthropic";
  const model = "claude-opus-4.7";
  assert.equal((await save(provider, model, { thinking: "deep", seed: 1 })).status, 200);
  const profile = await (await read(provider, model)).json();
  assert.ok(profile.thinkingModes.includes("deep"));
  assert.ok(!profile.parameters.includes("seed"));
  const deep = await upstream(provider, model, "claude");
  assert.deepEqual(deep.thinking, { type: "adaptive" });
  assert.equal((deep.output_config as { effort?: string })?.effort, "high");
  assert.equal(deep.seed, undefined);

  assert.equal((await save(provider, model, { thinking: "disabled" })).status, 200);
  assert.deepEqual((await upstream(provider, model, "claude")).thinking, { type: "disabled" });
  const explicit = { thinking: { type: "adaptive" }, output_config: { effort: "low" } };
  const override = await upstream(provider, model, "claude", explicit);
  assert.deepEqual(override.thinking, explicit.thinking);
  assert.deepEqual(override.output_config, explicit.output_config);
});

test("invalid defaults are rejected before changing stored settings", async () => {
  const provider = "openai";
  const model = "gpt-4o-mini";
  assert.equal((await save(provider, model, { topP: 0.4 })).status, 200);
  assert.equal((await save(provider, model, { topP: 1.2 })).status, 400);
  assert.deepEqual((await (await read(provider, model)).json()).requestDefaults, { topP: 0.4 });
});

test("a fallback uses its own defaults and they are bounded by the remaining output budget", async () => {
  const provider = "openai";
  const fallback = "gpt-4.1-mini";
  assert.equal((await save(provider, "gpt-4.1", { topP: 0.4, seed: 1 })).status, 200);
  assert.equal((await save(provider, fallback, { topP: 0.9, maxTokens: 800 })).status, 200);
  const translatedBody = { model: "gpt-4.1", max_tokens: 4096 };
  const attempt = await prepareUpstreamBody({
    translatedBody,
    modelToCall: fallback,
    provider,
    targetFormat: "openai",
    credentials: null,
    rawBody: {},
    modelRequestDefaultsOutputLimit: 600,
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
  assert.equal(attempt.model, fallback);
  assert.equal(attempt.max_tokens, 600);
  assert.equal(attempt.top_p, 0.9);
  assert.equal(attempt.seed, undefined);
  assert.deepEqual(translatedBody, { model: "gpt-4.1", max_tokens: 4096 });
});

test("target parameter filters can suppress a model default", async () => {
  const { setParamFilterConfig, deleteParamFilterConfig } =
    await import("../../src/lib/db/paramFilters.ts");
  const provider = "openai";
  const model = "gpt-4o-2024-11-20";
  assert.equal((await save(provider, model, { stop: ["END"], seed: 1 })).status, 200);
  setParamFilterConfig(provider, { block: ["seed"], allow: [] });
  try {
    const body = await upstream(provider, model, "openai");
    assert.equal(body.seed, undefined);
    assert.deepEqual(body.stop, ["END"]);
  } finally {
    deleteParamFilterConfig(provider);
  }
});

test("Gemini defaults use generationConfig and keep explicit native values", async () => {
  const provider = "gemini";
  const model = "gemini-2.5-flash";
  assert.equal(
    (await save(provider, model, { thinking: "disabled", topK: 8, stop: ["END"] })).status,
    200
  );
  const body = await upstream(provider, model, "gemini", { generationConfig: { topK: 4 } });
  assert.deepEqual(body.generationConfig, {
    topK: 4,
    stopSequences: ["END"],
    thinkingConfig: { thinkingBudget: 0, includeThoughts: false },
  });

  const native = { thinkingBudget: 1024, includeThoughts: true };
  const explicit = await upstream(provider, model, "gemini", {
    generationConfig: { thinkingConfig: native },
  });
  assert.deepEqual((explicit.generationConfig as Record<string, unknown>).thinkingConfig, native);
});

test("OpenAI Responses defaults use native reasoning and preserve client effort across formats", async () => {
  const provider = "openai";
  const model = "gpt-5.4";
  assert.equal((await save(provider, model, { thinking: "deep", seed: 1, topP: 0.5 })).status, 200);
  const body = await upstream(provider, model, "openai-responses");
  assert.equal((body.reasoning as Record<string, unknown>).effort, "high");
  assert.equal(body.seed, undefined);
  assert.equal(body.top_p, undefined);
  const explicit = await prepareUpstreamBody({
    provider,
    modelToCall: model,
    targetFormat: "openai-responses",
    credentials: null,
    rawBody: { reasoning_effort: "low" },
    translatedBody: { reasoning: { effort: "low" } },
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
  assert.deepEqual(explicit.reasoning, { effort: "low" });
  const sampled = await upstream(provider, model, "openai-responses", {
    temperature: 0.3,
    reasoning: { summary: "auto" },
  });
  assert.equal(sampled.temperature, 0.3);
  assert.deepEqual(sampled.reasoning, { summary: "auto" });
});

async function claudeUpstream(modelToCall: string, rawBody: Record<string, unknown>) {
  const provider = "anthropic";
  const client = { messages: [{ role: "user", content: "hi" }], ...rawBody };
  const body = await prepareUpstreamBody({
    provider,
    modelToCall,
    targetFormat: "claude",
    credentials: null,
    rawBody: client,
    translatedBody: openaiToClaudeRequest(modelToCall, client, false, { _provider: provider }),
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
  return { max: body.max_tokens, thinking: body.thinking } as {
    max: number;
    thinking?: { type: string; budget_tokens: number };
  };
}

const MANUAL_BUDGET_MODELS = [
  "claude-haiku-4-5-20251001",
  "claude-sonnet-4-6",
  "claude-opus-4-6",
] as const;

for (const model of MANUAL_BUDGET_MODELS) {
  test(`${model}: a saved output limit holds and keeps half of it for the answer`, async () => {
    for (const limit of [2048, 8192, 12000, 33000, 64000]) {
      assert.equal((await save("anthropic", model, { maxTokens: limit })).status, 200);
      for (const effort of ["low", "medium", "high"]) {
        const { max, thinking } = await claudeUpstream(model, { reasoning_effort: effort });
        const budget = Number(thinking?.budget_tokens);
        const label = `limit ${limit}, ${effort}: max_tokens ${max}, thinking ${budget}`;
        assert.equal(max, limit, label);
        assert.ok(budget >= 1024, label);
        assert.ok(max - budget >= limit / 2, label);
      }
    }
  });
}

test("a saved output limit too small for thinking turns it off for that request", async () => {
  const model = MANUAL_BUDGET_MODELS[0];
  assert.equal((await save("anthropic", model, { maxTokens: 2000 })).status, 200);
  assert.deepEqual(await claudeUpstream(model, { reasoning_effort: "medium" }), {
    max: 2000,
    thinking: { type: "disabled" },
  });
});

test("a saved output limit does not touch a request that sends its own limit", async () => {
  const model = MANUAL_BUDGET_MODELS[0];
  const request = { reasoning_effort: "high", max_tokens: 6000 };
  assert.equal((await save("anthropic", model, null)).status, 200);
  const withoutDefault = await claudeUpstream(model, request);
  assert.equal((await save("anthropic", model, { maxTokens: 8192 })).status, 200);
  assert.deepEqual(await claudeUpstream(model, request), withoutDefault);
});

test("a saved output limit leaves the thinking of a request in OpenAI format alone", async () => {
  const [provider, model] = ["kimi", "kimi-k2.6"];
  assert.equal((await save(provider, model, { maxTokens: 2000 })).status, 200);
  for (const [budget, max] of [
    [1500, 2000],
    [8192, undefined],
  ]) {
    const thinking = { type: "enabled", budget_tokens: budget };
    const body = await upstream(provider, model, "openai", { thinking });
    assert.deepEqual([body.max_tokens, body.thinking], [max, thinking]);
  }
});

test("a saved output limit too small for thinking stays off for a Claude Code client", async (t) => {
  const { getExecutor } = await import("../../open-sse/executors/index.ts");
  const [provider, model] = ["claude", "claude-sonnet-4-6"];
  assert.equal((await save(provider, model, { maxTokens: 2000 })).status, 200);
  const client = { messages: [{ role: "user", content: "hi" }], reasoning_effort: "medium" };
  const body = await prepareUpstreamBody({
    provider,
    modelToCall: model,
    targetFormat: "claude",
    credentials: null,
    rawBody: client,
    translatedBody: openaiToClaudeRequest(model, client, false, { _provider: provider }),
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
  let sent: Record<string, unknown> = {};
  t.mock.method(globalThis, "fetch", async (_url: string | URL | Request, init?: RequestInit) => {
    sent = JSON.parse(String(init?.body));
    return Response.json({ ok: true });
  });
  await (
    await getExecutor(provider)
  ).execute({
    model,
    body,
    stream: false,
    credentials: { accessToken: "fixture" },
    clientHeaders: { "x-app": "cli" },
  });
  assert.deepEqual([sent.max_tokens, sent.thinking], [2000, { type: "disabled" }]);
});

test("a saved output limit too small for thinking sends no thinking field to an unverified provider", async () => {
  const [provider, model] = ["agentrouter", "claude-haiku-4-5-20251001"];
  assert.equal((await save(provider, model, { maxTokens: 2000 })).status, 200);
  const thinking = { type: "enabled", budget_tokens: 1500 };
  const body = await upstream(provider, model, "claude", { thinking });
  assert.deepEqual([body.max_tokens, body.thinking], [2000, undefined]);
});

test("the normal chat path sends the stored profile in the serialized upstream request", async (t) => {
  const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
  const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const provider = "openai";
  const model = "gpt-4o-mini";
  assert.equal((await save(provider, model, { seed: 12, topP: 0.25 })).status, 200);
  const connection = await createProviderConnection({
    provider,
    apiKey: "fixture",
    isActive: true,
  });
  const upstreamBodies: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string | URL | Request, init?: RequestInit) => {
    if (init?.body) upstreamBodies.push(JSON.parse(String(init.body)));
    return Response.json({
      choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
    });
  });
  const body = {
    model,
    stream: false,
    messages: [{ role: "user", content: "Test the model defaults." }],
    seed: 0,
  };
  const result = await handleChatCore({
    body,
    modelInfo: { provider, model },
    credentials: { apiKey: "fixture" },
    connectionId: connection.id,
    clientRawRequest: { endpoint: "/v1/chat/completions", body, headers: new Headers() },
    skipResourcePressureGuard: true,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.response?.status, 200);
  assert.equal(upstreamBodies.length, 1);
  assert.equal(upstreamBodies[0].seed, 0);
  assert.equal(upstreamBodies[0].top_p, 0.25);
  assert.ok(await waitForCallLogSaves(30_000));
});
