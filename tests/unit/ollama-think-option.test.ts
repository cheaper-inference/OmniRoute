import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("ollama-think-option");
const { applyOllamaThink } = await import("../../open-sse/handlers/chatCore/ollamaThink.ts");
const { setCustomAliases } = await import("../../open-sse/services/modelDeprecation.ts");
const { setThinkingBudgetConfig } = await import("../../open-sse/services/thinkingBudget.ts");
const { setModelCapabilityOverride } = await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { mergeModelCompatOverride } = await import("../../src/lib/db/models.ts");
const { handleChat, buildRequest, combosDb, reasoningRulesDb, resetStorage, seedConnection } =
  harness;

const passthrough = { mode: "passthrough", customBudget: 10240, effortLevel: "medium" };

test.beforeEach(async () => {
  await resetStorage();
  setCustomAliases({});
  setThinkingBudgetConfig(passthrough);
});

test.after(async () => {
  setCustomAliases({});
  setThinkingBudgetConfig(passthrough);
  await harness.cleanup();
});

const messages = [{ role: "user", content: "How many letter r are in strawberry?" }];

/** What applyOllamaThink makes of the given fields for a target in the OpenAI format. */
function translate(
  target: string,
  fields: Record<string, unknown>,
  { endpointPath = "/api/chat", targetFormat = "openai" } = {}
) {
  const [provider, ...model] = target.split("/");
  return applyOllamaThink(fields, endpointPath, {
    provider,
    model: model.join("/"),
    targetFormat,
  });
}

type Sent = { url: string; body: Record<string, unknown> };

/** Sends a chat request and returns what reached the providers. */
async function send(
  model: string,
  fields: Record<string, unknown>,
  {
    path = "/v1/api/chat",
    providers = [model.split("/")[0]],
    refuse = () => null,
  }: {
    path?: string;
    providers?: string[];
    refuse?: (sent: Sent) => Response | null;
  } = {}
): Promise<{ status: number; sent: Sent[] }> {
  for (const provider of providers) await seedConnection(provider, { apiKey: "test-key" });
  const sent: Sent[] = [];
  globalThis.fetch = async (input, init) => {
    const call = { url: String(input), body: JSON.parse(String((init as RequestInit)?.body)) };
    sent.push(call);
    const refusal = refuse(call);
    if (refusal) return refusal;
    if (call.url.includes("anthropic")) return harness.buildClaudeResponse("3");
    if (call.url.includes("generativelanguage")) return harness.buildGeminiResponse("3");
    if (call.url.endsWith("/api/chat")) {
      return Response.json({ message: { role: "assistant", content: "3" }, done: true });
    }
    return harness.buildOpenAIResponse("3");
  };
  const response = await handleChat(
    buildRequest({
      url: `http://localhost${path}`,
      body: { model, stream: false, messages, ...fields },
    })
  );
  return { status: response.status, sent };
}

/** The fields of a provider request that say how much to think. */
function controls({ body }: Sent): Record<string, unknown> {
  const names = ["think", "thinking", "reasoning", "reasoning_effort", "generationConfig"];
  return Object.fromEntries(Object.entries(body).filter(([name]) => names.includes(name)));
}

test("Ollama think false becomes the reasoning effort none", () => {
  const fields = { messages, think: false };
  assert.deepEqual(translate("deepseek/deepseek-v4-pro", fields), {
    messages,
    reasoning_effort: "none",
  });
  assert.deepEqual(fields, { messages, think: false });
  // This only hides the reasoning, so the effort goes beside it. LiteLLM reads only `think` there.
  assert.deepEqual(
    translate("deepseek/deepseek-v4-pro", { think: false, reasoning: { exclude: true } }),
    { think: false, reasoning: { exclude: true, effort: "none" } }
  );
  // OpenAI would refuse it.
  assert.deepEqual(translate("openai/gpt-5.4", { think: false, reasoning: { exclude: true } }), {
    reasoning: { exclude: true, effort: "none" },
  });
});

test("a request with any other Ollama think value stays as it is", () => {
  for (const think of [true, "low", "high", "none", null, "", "false", 0, 1, {}, ["high"]]) {
    const fields = { messages, think };
    assert.equal(translate("deepseek/deepseek-v4-pro", fields), fields, JSON.stringify(think));
  }
});

test("another reasoning control in the body wins over the Ollama think option", () => {
  for (const control of [
    { reasoning_effort: "high" },
    { reasoning: { effort: "high" } },
    { thinking: { type: "enabled", budget_tokens: 2048 } },
    { thinking_budget: 2048 },
    { effort: "high" },
    { enable_thinking: true },
    { generation_config: { thinking_config: { thinking_budget: 2048 } } },
  ]) {
    const fields = { messages, think: false, ...control };
    assert.equal(translate("deepseek/deepseek-v4-pro", fields), fields, JSON.stringify(control));
  }
});

for (const [target, why] of [
  ["ollama-cloud/deepseek-v4-pro", "the registry lists none for the model"],
  ["ollama-cloud/some-new-model", "the registry lists none for the provider"],
  ["openai/gpt-5.4", "the saved defaults of the model offer disabled"],
]) {
  test(`Ollama think false reaches ${target}, as ${why}`, () => {
    assert.deepEqual(translate(target, { think: false }), { reasoning_effort: "none" });
  });
}

for (const [target, why] of [
  ["cohere/command-a-plus-05-2026", "its only level is high"],
  ["ollama-cloud/gpt-oss:20b", "its levels start at low"],
  ["openai/gpt-5.3-codex", "its levels start at low"],
  ["openrouter/moonshotai/kimi-k2-thinking", "it refuses none"],
  ["ollama-local/llama3.2", "nothing is known about it"],
]) {
  test(`Ollama think false stays as it is for ${target}, as ${why}`, () => {
    const fields = { messages, think: false };
    assert.equal(translate(target, fields), fields);
  });
}

test("Ollama think false reaches only the Claude models that can turn thinking off", () => {
  const claude = { targetFormat: "claude" };
  assert.deepEqual(translate("anthropic/claude-sonnet-4-6", { think: false }, claude), {
    reasoning_effort: "none",
  });
  assert.deepEqual(translate("anthropic/claude-sonnet-5-5", { think: false }, claude), {
    think: false,
  });
});

// Gateways such as new-api and LiteLLM pass think on to an Ollama server behind them.
for (const { provider, models, what } of [
  {
    provider: "openai-compatible-chat-gateway",
    models: ["qwen3:8b", "deepseek-v4-pro"],
    what: "a custom OpenAI-compatible gateway",
  },
  {
    provider: "openai",
    models: ["qwen3:8b"],
    what: "a gateway at the base URL of a built-in provider",
  },
]) {
  test(`${what} gets think as the client sent it`, async () => {
    const baseUrl = "https://gateway.example.com/v1";
    await seedConnection(provider, { apiKey: "test-key", providerSpecificData: { baseUrl } });

    for (const model of models) {
      for (const think of [false, true, "high"]) {
        const { status, sent } = await send(`${provider}/${model}`, { think }, { providers: [] });
        assert.equal(status, 200);
        assert.deepEqual(
          sent.map((call) => [new URL(call.url).host, controls(call)]),
          [["gateway.example.com", { think }]]
        );
      }
    }

    // Only the operator can say that the gateway takes "none".
    const model = `${provider}/qwen3:8b`;
    setModelCapabilityOverride(model, "reasoning_efforts", ["none", "high"]);
    const { sent } = await send(model, { think: false }, { providers: [] });
    assert.deepEqual(sent.map(controls), [{ reasoning_effort: "none" }]);
  });
}

test("think of another endpoint is not an Ollama option and stays as it is", async () => {
  const { sent } = await send(
    "deepseek/deepseek-v4-pro",
    { think: false },
    { path: "/v1/chat/completions" }
  );
  assert.deepEqual(sent.map(controls), [{ think: false }]);
});

for (const { model, think, url, expected } of [
  {
    model: "deepseek/deepseek-v4-pro",
    think: false,
    url: "https://api.deepseek.com/chat/completions",
    expected: { reasoning_effort: "none" },
  },
  {
    // Ollama reads reasoning_effort on this endpoint and ignores think.
    model: "ollama-cloud/deepseek-v4-pro",
    think: false,
    url: "https://ollama.com/v1/chat/completions",
    expected: { reasoning_effort: "none" },
  },
  {
    model: "ollama-cloud/deepseek-v4-pro",
    think: true,
    url: "https://ollama.com/v1/chat/completions",
    expected: { think: true },
  },
  {
    model: "anthropic/claude-sonnet-4-6",
    think: false,
    url: "https://api.anthropic.com/v1/messages?beta=true",
    expected: { thinking: { type: "disabled" } },
  },
  {
    model: "ollama-cloud/deepseek-v4-pro",
    think: "high",
    url: "https://ollama.com/v1/chat/completions",
    expected: { think: "high" },
  },
]) {
  test(`think ${JSON.stringify(think)} reaches ${model} the way it takes it`, async () => {
    const { status, sent } = await send(model, { think });
    assert.equal(status, 200);
    assert.deepEqual(
      sent.map((call) => ({ url: call.url, ...controls(call) })),
      [{ url, ...expected }]
    );
  });
}

for (const { model, expected } of [
  { model: "anthropic/claude-sonnet-4-6", expected: { thinking: { type: "disabled" } } },
  {
    model: "gemini/gemini-2.0-flash",
    expected: {
      generationConfig: { thinkingConfig: { thinkingBudget: 0, includeThoughts: false } },
    },
  },
]) {
  test(`think false beside reasoning.exclude turns thinking off for ${model}`, async () => {
    const { status, sent } = await send(model, { think: false, reasoning: { exclude: true } });
    assert.equal(status, 200);
    assert.deepEqual(sent.map(controls), [expected]);
  });
}

for (const model of ["gemini/gemini-2.5-pro", "gemini/gemini-3.1-pro-preview"]) {
  test(`think false leaves ${model}, which cannot turn thinking off, as it is`, async () => {
    const without = await send(model, {});
    const { status, sent } = await send(model, { think: false });
    assert.equal(status, 200);
    assert.deepEqual(sent.map(controls), without.sent.map(controls));
  });
}

for (const mode of ["custom", "adaptive"] as const) {
  test(`the thinking mode ${mode} of the operator wins over the Ollama think option`, async () => {
    setThinkingBudgetConfig({ ...passthrough, mode, customBudget: 4096 });
    const model = "anthropic/claude-sonnet-4-6";
    const fields = { options: { num_predict: 50 } };
    const without = await send(model, fields);
    assert.equal(controls(without.sent[0]).thinking !== undefined, true);
    const { sent } = await send(model, { think: false, ...fields });
    assert.deepEqual(sent.map(controls), without.sent.map(controls));
    assert.equal(sent[0].body.max_tokens, without.sent[0].body.max_tokens);
  });

  test(`think false does not add an effort in the thinking mode ${mode}`, async () => {
    setThinkingBudgetConfig({ ...passthrough, mode, customBudget: 4096 });
    const without = await send("deepseek/deepseek-v4-pro", {});
    const { sent } = await send("deepseek/deepseek-v4-pro", { think: false });
    assert.deepEqual(
      sent.map(controls),
      without.sent.map((call) => ({ ...controls(call), think: false }))
    );
  });
}

test("think false turns thinking off in the thinking mode auto only where that mode keeps it", async () => {
  setThinkingBudgetConfig({ ...passthrough, mode: "auto" });
  for (const [model, expected] of [
    ["deepseek/deepseek-v4-pro", { reasoning_effort: "none" }],
    ["anthropic/claude-sonnet-4-6", { thinking: { type: "disabled" } }],
    // This mode would take the effort out again for these, and think would be lost.
    ["openai/gpt-5.4", { think: false }],
    ["ollama-cloud/deepseek-v4-pro", { think: false }],
  ] as const) {
    const { sent } = await send(model, { think: false });
    assert.deepEqual(sent.map(controls), [expected], model);
  }
});

test("the effort list that the operator has set for a model decides about think false", async () => {
  const model = "groq/openai/gpt-oss-120b";
  const before = await send(model, { think: false });
  assert.deepEqual(before.sent.map(controls), [{ think: false }]);
  setModelCapabilityOverride(model, "reasoning_efforts", ["none", "high"]);
  const after = await send(model, { think: false });
  assert.deepEqual(after.sent.map(controls), [{ reasoning_effort: "none" }]);

  // The saved defaults offer "disabled" for these, but the list of the operator has no "none".
  for (const [target, expected] of [
    ["openai/gpt-5.4", { think: false }],
    ["anthropic/claude-sonnet-4-6", {}],
  ] as const) {
    setModelCapabilityOverride(target, "reasoning_efforts", ["low", "high"]);
    const { sent } = await send(target, { think: false });
    assert.deepEqual(sent.map(controls), [expected], target);
  }
});

test("think false reaches the model behind a custom alias", async () => {
  setCustomAliases({ "my-model": "deepseek-v4-pro" });
  const { sent } = await send("deepseek/my-model", { think: false });
  assert.equal(sent[0].body.model, "deepseek-v4-pro");
  assert.deepEqual(sent.map(controls), [{ reasoning_effort: "none" }]);
});

test("a saved thinking default wins over the Ollama think option", async () => {
  const model = "anthropic/claude-sonnet-4-6";
  const fields = { options: { num_predict: 50 } };
  for (const thinking of ["disabled", "deep"] as const) {
    mergeModelCompatOverride("anthropic", "claude-sonnet-4-6", { requestDefaults: { thinking } });
    const without = await send(model, fields);
    const { sent } = await send(model, { think: false, ...fields });
    assert.deepEqual(sent.map(controls), without.sent.map(controls));
    assert.equal(sent[0].body.max_tokens, without.sent[0].body.max_tokens);
  }
});

test("a saved default without thinking, or of another model, leaves the think option alone", async () => {
  mergeModelCompatOverride("anthropic", "claude-sonnet-4-6", {
    requestDefaults: { thinking: "deep" },
  });
  mergeModelCompatOverride("anthropic", "claude-opus-4-6", {
    requestDefaults: { maxTokens: 4000 },
  });
  const { sent } = await send("anthropic/claude-opus-4-6", { think: false });
  assert.deepEqual(sent.map(controls), [{ thinking: { type: "disabled" } }]);
});

test("a reasoning rule of the operator wins over the Ollama think option", async () => {
  await reasoningRulesDb.createReasoningRoutingRule({
    name: "always high",
    description: "",
    scope: "global",
    apiKeyId: null,
    comboId: null,
    connectionId: null,
    modelPattern: null,
    sourceEffort: "any",
    requestTags: [],
    tagMatchMode: "any",
    targetKind: "keep",
    targetModel: null,
    targetComboId: null,
    effortMode: "default",
    targetEffort: "high",
    budgetAction: "preserve",
    budgetTokens: null,
    priority: 0,
    enabled: true,
  });
  const { sent } = await send("deepseek/deepseek-v4-pro", { think: false });
  assert.deepEqual(sent.map(controls), [{ reasoning_effort: "high", think: false }]);
});

test("an effort in the model id wins over the Ollama think option", async () => {
  const { sent } = await send("deepseek/deepseek-v4-pro-high", { think: false });
  assert.deepEqual(sent.map(controls), [{ reasoning_effort: "high", think: false }]);
});

test("no Ollama think value changes the output limit of the client", async () => {
  const fields = { options: { num_predict: 50 } };
  for (const model of ["anthropic/claude-sonnet-4-6", "anthropic/claude-opus-4-8"]) {
    for (const think of [false, true, "high"]) {
      const { sent } = await send(model, { think, ...fields });
      assert.deepEqual(
        sent.map(({ body }) => body.max_tokens),
        [50],
        `${model} ${think}`
      );
    }
  }
});

test("each step of a combo gets the think option that it can take", async () => {
  const gemini = "gemini/gemini-2.5-pro";
  const deepseek = "deepseek/deepseek-v4-pro";
  const without = await send(gemini, {});
  for (const models of [
    [gemini, deepseek],
    [deepseek, gemini],
  ]) {
    await resetStorage();
    await combosDb.createCombo({
      name: "my-combo",
      strategy: "priority",
      models,
      config: { maxRetries: 0, retryDelayMs: 0 },
    });
    const { status, sent } = await send(
      "my-combo",
      { think: false },
      {
        providers: ["gemini", "deepseek"],
        refuse: ({ url }) =>
          url.includes("generativelanguage") === (models[0] === gemini)
            ? Response.json({ error: { message: "unavailable" } }, { status: 503 })
            : null,
      }
    );
    assert.equal(status, 200);
    const expected = {
      [gemini]: controls(without.sent[0]),
      [deepseek]: { reasoning_effort: "none" },
    };
    assert.deepEqual(
      sent.map(controls),
      models.map((model) => expected[model])
    );
  }
});

test("think false works with a provider that refuses unknown fields", async () => {
  const { status, sent } = await send(
    "openai/gpt-5.4",
    { think: false },
    {
      refuse: ({ body }) =>
        Object.hasOwn(body, "think")
          ? Response.json({ error: { message: "Unknown parameter: 'think'." } }, { status: 400 })
          : null,
    }
  );
  assert.equal(status, 200);
  assert.deepEqual(sent.map(controls), [{ reasoning_effort: "none" }]);
});

test("think stays beside reasoning.exclude only where the effort stays there too", async () => {
  for (const model of ["openai/gpt-5.4", "mistral/mistral-small-latest"]) {
    setModelCapabilityOverride(model, "reasoning_efforts", ["none", "high"]);
    const { sent } = await send(model, { think: false, reasoning: { exclude: true } });
    assert.equal(sent.length, 1, model);
    // These APIs refuse unknown fields, so `think` must not stay beside an effort at the top level.
    assert.equal("think" in sent[0].body, "reasoning" in sent[0].body, model);
  }
});
