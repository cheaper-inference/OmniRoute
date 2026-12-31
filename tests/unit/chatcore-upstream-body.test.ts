// tests/unit/chatcore-upstream-body.test.ts
// Characterization of prepareUpstreamBody — the first internal sub-slice of executeProviderRequest
// (chatCore god-file decomposition, #3501). Uses a fresh temp DB (no payload rules / no detected
// tool limits → defaults). Locks: target-model pinning and the prompt_cache_key gating
// (excluded providers + non-OPENAI format never inject).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-upstream-body-test-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { setParamFilterConfig, deleteParamFilterConfig } =
  await import("../../src/lib/db/paramFilters.ts");

const { MODEL_SPECS } = await import("../../src/shared/constants/modelSpecs.ts");
const { setPayloadRulesConfig, resetPayloadRulesConfigForTests } =
  await import("../../open-sse/services/payloadRules.ts");

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("explicit hash intent follows translated reasoning representations before preparation", async () => {
  const { computeRequestHash } = await import("../../open-sse/services/requestDedup.ts");
  const variants = [
    {
      source: FORMATS.CLAUDE,
      target: FORMATS.OPENAI,
      model: "gpt-5.2",
      provider: "openai",
      field: "reasoning_effort",
    },
    {
      source: FORMATS.OPENAI,
      target: FORMATS.CLAUDE,
      model: "claude-opus-4.7",
      provider: "anthropic",
      field: "output_config",
    },
    {
      source: FORMATS.OPENAI,
      target: FORMATS.OPENAI_RESPONSES,
      model: "gpt-5.2",
      provider: "openai",
      field: "reasoning",
    },
  ];
  for (const variant of variants) {
    const translated = ["low", "high"].map(
      (effort) =>
        translateRequest(
          variant.source,
          variant.target,
          variant.model,
          {
            model: variant.model,
            messages: [{ role: "user", content: "Compare translated intent." }],
            ...(variant.source === FORMATS.CLAUDE
              ? { output_config: { effort } }
              : { reasoning_effort: effort }),
          },
          false,
          null,
          variant.provider
        ) as Record<string, unknown>
    );
    assert.ok(
      translated.every((request) => request[variant.field] !== undefined),
      variant.field
    );
    // Hold unrelated translated caps/sampling constant to isolate the intent projection.
    const requests = translated.map((request) => ({
      model: variant.model,
      messages: bodyMessages(),
      reasoning_effort: request.reasoning_effort,
      reasoning: request.reasoning,
      thinking: request.thinking,
      output_config: request.output_config,
    }));
    assert.notEqual(
      computeRequestHash(requests[0], "tenant", {}),
      computeRequestHash(requests[1], "tenant", {}),
      variant.field
    );
  }

  function bodyMessages() {
    return [{ role: "user", content: "Compare translated intent." }];
  }
});

test("automatic effort is limited to OpenAI chat bodies", async () => {
  for (const targetFormat of ["claude", "openai-responses", "gemini"]) {
    const out = await prepareUpstreamBody({
      translatedBody: {},
      modelToCall: "attempt-format-fixture",
      provider: "test",
      targetFormat,
      credentials: null,
      originModel: "attempt-format-fixture",
      resolvedThinkingEffort: "high",
      defaultThinkingEffort: "low",
    });
    assert.equal(out.reasoning_effort, undefined);
  }
});

test("Cheaper Inference Messages adds no thinking from a catalog default effort", async () => {
  const model = "claude-sonnet-4.6";
  const prepared = await prepareUpstreamBody({
    translatedBody: { max_tokens: 2000, temperature: 0.3 },
    modelToCall: model,
    provider: "cheaperinference",
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    defaultThinkingEffort: "high",
  });

  assert.equal(prepared.thinking, undefined);
  assert.equal(prepared.output_config, undefined);
  assert.equal(prepared.max_tokens, 2000);
  assert.equal(prepared.temperature, 0.3);
  assert.equal(prepared.reasoning_effort, undefined);
});

test("Cheaper Inference Messages adds no thinking from a model-spec default effort", async () => {
  const model = "claude-opus-5-5"; // MODEL_SPECS declares defaultReasoningEffort: "medium"
  const prepared = await prepareUpstreamBody({
    translatedBody: { max_tokens: 4096 },
    modelToCall: model,
    provider: "cheaperinference",
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
  });

  assert.equal(prepared.thinking, undefined);
  assert.equal(prepared.output_config, undefined);
  assert.equal(prepared.max_tokens, 4096);
});

test("Cheaper Inference Messages still turns an effort-variant id into adaptive thinking", async () => {
  const model = "claude-opus-4.7";
  const prepared = await prepareUpstreamBody({
    translatedBody: { max_tokens: 2000, temperature: 0.3 },
    modelToCall: model,
    provider: "cheaperinference",
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    // The effort a "<model>-low" variant id resolved to: an explicit client choice.
    resolvedThinkingEffort: "low",
    defaultThinkingEffort: "high",
  });

  assert.deepEqual(prepared.thinking, { type: "adaptive" });
  assert.deepEqual(prepared.output_config, { effort: "low" });
  assert.equal(prepared.temperature, undefined);
  assert.equal(prepared.reasoning_effort, undefined);
});

test("Cheaper Inference Messages respects explicit reasoning and forced tool choice", async () => {
  const model = "claude-sonnet-4.6";
  const options = {
    modelToCall: model,
    provider: "cheaperinference",
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    resolvedThinkingEffort: "high",
  };
  for (const [translatedBody, rawBody] of [
    [{ output_config: { effort: "low" } }, undefined],
    [{ tool_choice: { type: "tool", name: "lookup" } }, undefined],
    [{}, { reasoning_effort: "none" }],
  ] as const) {
    const prepared = await prepareUpstreamBody({
      ...options,
      translatedBody: { max_tokens: 2000, ...translatedBody },
      rawBody,
    });
    assert.equal(prepared.thinking, undefined);
    assert.equal(prepared.max_tokens, 2000);
    assert.equal(prepared.reasoning_effort, undefined);
    assert.deepEqual(prepared.output_config, translatedBody.output_config);
  }
});

test("MiniMax-M3.1-Flash thinking constraints follow MINIMAX_M31_FORCE_ADAPTIVE_THINKING (#22009)", async () => {
  const flag = "MINIMAX_M31_FORCE_ADAPTIVE_THINKING";
  const previous = process.env[flag];
  const prepare = (thinking: Record<string, unknown>) =>
    prepareUpstreamBody({
      translatedBody: {
        model: "MiniMax-M3.1-Flash",
        max_tokens: 32000,
        messages: [{ role: "user", content: "hi" }],
        thinking,
      },
      provider: "minimax",
      targetFormat: "claude",
      credentials: null,
      originModel: "MiniMax-M3.1-Flash",
      modelToCall: "MiniMax-M3.1-Flash",
    });
  try {
    // Off (the default): the request keeps the thinking the client sent.
    delete process.env[flag];
    assert.deepEqual((await prepare({ type: "disabled" })).thinking, { type: "disabled" });
    assert.deepEqual((await prepare({ type: "enabled", budget_tokens: 8192 })).thinking, {
      type: "enabled",
      budget_tokens: 8192,
    });

    // On: disabled thinking is dropped and manual thinking collapses to adaptive.
    process.env[flag] = "true";
    assert.equal(Object.hasOwn(await prepare({ type: "disabled" }), "thinking"), false);
    assert.deepEqual((await prepare({ type: "enabled", budget_tokens: 8192 })).thinking, {
      type: "adaptive",
    });
  } finally {
    if (previous === undefined) delete process.env[flag];
    else process.env[flag] = previous;
  }
});

test("attempt constraints rewrite Claude fields without changing the source", async () => {
  const source = {
    thinking: { type: "enabled", budget_tokens: 10000 },
    output_config: { effort: "max", format: "text" },
  };
  const before = structuredClone(source);
  const options = {
    translatedBody: source,
    provider: "anthropic",
    targetFormat: "claude",
    credentials: null,
    originModel: "claude-opus-4.7",
    resolvedThinkingEffort: "high",
  };
  const adaptive = await prepareUpstreamBody({ ...options, modelToCall: "claude-opus-4.7" });
  assert.deepEqual(adaptive.thinking, { type: "adaptive" });
  assert.equal(adaptive.reasoning_effort, undefined);
  const haiku = await prepareUpstreamBody({
    ...options,
    modelToCall: "claude-haiku-4.5",
    translatedBody: { ...source, thinking: { type: "adaptive" } },
  });
  assert.deepEqual(haiku.thinking, { type: "enabled", budget_tokens: 10000 });
  assert.deepEqual(haiku.output_config, { format: "text" });
  const disabled = await prepareUpstreamBody({
    ...options,
    modelToCall: "claude-opus-5",
    translatedBody: { ...source, thinking: { type: "disabled" } },
  });
  assert.deepEqual(disabled.output_config, { effort: "high", format: "text" });
  assert.deepEqual(source, before);
});

test("attempt effort leaves sampling and recovered history reusable for replacement models", async () => {
  const source = {
    model: "gpt-5.2",
    temperature: 0.3,
    top_p: 0.8,
    messages: [{ role: "user", content: "recovered history" }],
  };
  const before = structuredClone(source);
  const options = {
    translatedBody: source,
    provider: "openai",
    targetFormat: "openai",
    credentials: null,
    originModel: "gpt-5.2",
    resolvedThinkingEffort: "high",
    defaultThinkingEffort: "low",
  };
  const first = await prepareUpstreamBody({ ...options, modelToCall: "gpt-5.2" });
  assert.equal(first.reasoning_effort, "high");
  assert.equal(first.temperature, undefined);
  assert.equal(first.top_p, undefined);
  const replacement = await prepareUpstreamBody({ ...options, modelToCall: "gpt-5.1" });
  assert.equal(replacement.reasoning_effort, undefined);
  assert.equal(replacement.temperature, 0.3);
  assert.equal(replacement.top_p, 0.8);
  assert.deepEqual(replacement.messages, source.messages);
  assert.deepEqual(source, before);
  assert.notEqual(first, source);
});

test("static defaults belong to the attempt; suffix and synced defaults belong to the origin", async () => {
  const model = "gpt-5-attempt-fixture";
  MODEL_SPECS[model] = { defaultReasoningEffort: "low" };
  try {
    const options = {
      translatedBody: { temperature: 0.3 },
      modelToCall: model,
      provider: "openai",
      targetFormat: "openai",
      credentials: null,
      originModel: "original",
      resolvedThinkingEffort: "high",
      defaultThinkingEffort: "max",
    };
    const replacement = await prepareUpstreamBody(options);
    assert.equal(replacement.reasoning_effort, "low");
    assert.equal(replacement.temperature, undefined);
    const original = await prepareUpstreamBody({ ...options, originModel: model });
    assert.equal(original.reasoning_effort, "high");
    const staticOnly = await prepareUpstreamBody({
      ...options,
      originModel: model,
      resolvedThinkingEffort: null,
    });
    assert.equal(staticOnly.reasoning_effort, "low");
    delete MODEL_SPECS[model];
    const syncedOnly = await prepareUpstreamBody({
      ...options,
      originModel: model,
      resolvedThinkingEffort: null,
    });
    assert.equal(syncedOnly.reasoning_effort, "max");
  } finally {
    delete MODEL_SPECS[model];
  }
});

for (const choice of [
  { thinking: { type: "disabled" } },
  { thinking: false },
  { thinking: null },
  { thinking: {} },
  { reasoning: false },
  { reasoning: null },
  { reasoning: {} },
  { reasoning_effort: "none" },
  { reasoning_effort: null },
]) {
  test(`explicit intent precedes destructive constraints: ${JSON.stringify(choice)}`, async () => {
    const model = "claude-fable-5";
    const prior = MODEL_SPECS[model];
    MODEL_SPECS[model] = { ...prior, defaultReasoningEffort: "medium" };
    try {
      const source = structuredClone(choice);
      const out = await prepareUpstreamBody({
        translatedBody: source,
        modelToCall: model,
        provider: "cheaperinference",
        targetFormat: "openai",
        credentials: null,
        originModel: model,
        resolvedThinkingEffort: "high",
        defaultThinkingEffort: "low",
      });
      assert.equal(
        out.reasoning_effort,
        "reasoning_effort" in choice ? choice.reasoning_effort : undefined
      );
      if (
        "thinking" in choice &&
        choice.thinking &&
        typeof choice.thinking === "object" &&
        "type" in choice.thinking
      )
        assert.equal(out.thinking, undefined);
      assert.deepEqual(source, choice);
    } finally {
      MODEL_SPECS[model] = prior;
    }
  });
}

for (const metadata of [
  {},
  { originModel: null, resolvedThinkingEffort: null, defaultThinkingEffort: null },
]) {
  test(`empty bodies and absent metadata stay compatible: ${JSON.stringify(metadata)}`, async () => {
    const source = {};
    const out = await prepareUpstreamBody({
      translatedBody: source,
      modelToCall: "unconfigured-model",
      provider: null,
      targetFormat: "openai",
      credentials: undefined,
      ...metadata,
    });
    assert.deepEqual(out, { model: "unconfigured-model" });
    assert.deepEqual(source, {});
    assert.notEqual(out, source);
  });
}

test("attempt constraints isolate nested tool history and recompute registry restrictions", async () => {
  const source = {
    model: "o3",
    temperature: 0.2,
    tools: [{ type: "function", function: { name: "lookup" } }],
    messages: [
      {
        role: "assistant",
        content: null,
        tool_calls: [
          { id: "call1", type: "function", function: { name: "lookup", arguments: "{}" } },
        ],
      },
      { role: "tool", tool_call_id: "call1", content: "result" },
    ],
  };
  const before = structuredClone(source);
  const options = { translatedBody: source, targetFormat: "openai", credentials: null };
  const restricted = await prepareUpstreamBody({
    ...options,
    provider: "aihorde",
    modelToCall: "worker",
  });
  assert.equal(restricted.tools, undefined);
  assert.ok((restricted.messages as Array<{ role: string }>).every((m) => m.role !== "tool"));
  const open = await prepareUpstreamBody({ ...options, provider: "openai", modelToCall: "gpt-4o" });
  assert.deepEqual(open.tools, source.tools);
  assert.deepEqual(open.messages, source.messages);
  assert.equal(open.temperature, 0.2);
  const reasoning = await prepareUpstreamBody({
    ...options,
    provider: "openai",
    modelToCall: "o3",
  });
  assert.equal(reasoning.temperature, undefined);
  assert.deepEqual(source, before);
});

test("payload rules run after automatic guards and before target sanitation", async () => {
  setPayloadRulesConfig({
    default: [{ models: [{ name: "*" }], params: { reasoning_effort: "low" } }],
    override: [
      {
        models: [{ name: "*" }],
        params: { reasoning_effort: "high", temperature: 0.7, verbosity: "low" },
      },
    ],
    filter: [{ models: [{ name: "*" }], params: ["top_p"] }],
  });
  try {
    const source = {
      temperature: 0.2,
      top_p: 0.9,
      tools: [{ type: "function", function: { name: "lookup" } }],
    };
    const opts = {
      translatedBody: source,
      provider: "openai",
      targetFormat: "openai",
      credentials: null,
      originModel: "gpt-5.2",
      resolvedThinkingEffort: "high",
    };
    const origin = await prepareUpstreamBody({ ...opts, modelToCall: "gpt-5.2" });
    assert.equal(origin.reasoning_effort, "high");
    assert.equal(origin.temperature, 0.7);
    assert.equal(origin.top_p, undefined);
    const replacement = await prepareUpstreamBody({
      ...opts,
      modelToCall: "other-model",
      provider: "opencode-go",
    });
    assert.equal(replacement.reasoning_effort, "high");
    assert.equal(replacement.verbosity, undefined);
    assert.equal(source.temperature, 0.2);
  } finally {
    resetPayloadRulesConfigForTests();
  }
});

test("sampling guard precedes the function tools guard", async () => {
  const source = {
    temperature: 0.4,
    top_p: 0.8,
    tools: [{ type: "function", function: { name: "lookup" } }],
  };
  const out = await prepareUpstreamBody({
    translatedBody: source,
    modelToCall: "gpt-5.2",
    provider: "openai",
    targetFormat: "openai",
    credentials: null,
    originModel: "gpt-5.2",
    resolvedThinkingEffort: "high",
  });
  assert.equal(out.reasoning_effort, undefined);
  assert.equal(out.temperature, undefined);
  assert.equal(out.top_p, undefined);
  assert.equal(source.temperature, 0.4);
});

test("#16440 GPT-6 Luna function tools reach Chat Completions with reasoning off", async () => {
  const model = "gpt-6-luna";
  const out = await prepareUpstreamBody({
    translatedBody: {
      model,
      messages: [{ role: "user", content: "Read the file." }],
      tools: [{ type: "function", function: { name: "read_file", parameters: {} } }],
      reasoning_effort: "high",
    },
    modelToCall: model,
    provider: "openai",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
    originModel: model,
  });
  assert.equal(out.reasoning_effort, "none");
});

for (const provider of ["xiaomi-mimo", "opencode-go"]) {
  test(`${provider} cleanup runs after default selection without restoring explicit choices`, async () => {
    const options = {
      modelToCall: "unknown-model",
      originModel: "unknown-model",
      provider,
      targetFormat: "openai",
      credentials: null,
      resolvedThinkingEffort: "high",
    };
    const out = await prepareUpstreamBody({ ...options, translatedBody: { reasoning: false } });
    assert.equal(out.reasoning, undefined);
    assert.equal(out.reasoning_effort, undefined);
    if (provider === "xiaomi-mimo") {
      const bare = await prepareUpstreamBody({ ...options, translatedBody: {} });
      assert.equal(bare.reasoning_effort, undefined);
      assert.equal(bare.thinking, undefined);
    }
  });
}

test("pins the target model when it differs from the translated body model", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: { model: "model-a", messages: [] },
    modelToCall: "model-b",
    provider: "some-provider",
    targetFormat: "claude",
    credentials: null,
  });
  assert.equal(out.model, "model-b");
});

test("leaves the model untouched when it already matches", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: { model: "model-a", messages: [] },
    modelToCall: "model-a",
    provider: "some-provider",
    targetFormat: "claude",
    credentials: null,
  });
  assert.equal(out.model, "model-a");
});

test("defaults OpenAI image inputs to high detail for OpenCode clients without overriding explicit detail", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "model-a",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Read this screenshot" },
            { type: "image_url", image_url: { url: "data:image/png;base64,test" } },
            {
              type: "image_url",
              image_url: { url: "data:image/png;base64,test", detail: "low" },
            },
          ],
        },
      ],
    },
    modelToCall: "model-a",
    provider: "opencode-zen",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
    isOpencodeClient: true,
  });

  const content = (
    out.messages as Array<{ content: Array<{ image_url?: { detail?: string } }> }>
  )[0].content;
  assert.equal(content[1].image_url?.detail, "high");
  assert.equal(content[2].image_url?.detail, "low");
});

test("defaults Responses input images to high detail for OpenCode clients", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "model-a",
      input: [
        {
          role: "user",
          content: [{ type: "input_image", image_url: "data:image/png;base64,test" }],
        },
      ],
    },
    modelToCall: "model-a",
    provider: "opencode-zen",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    credentials: null,
    isOpencodeClient: true,
  });

  const content = (out.input as Array<{ content: Array<{ detail?: string }> }>)[0].content;
  assert.equal(content[0].detail, "high");
});

test("leaves image detail untouched for non-OpenCode clients on the same provider", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "model-a",
      messages: [
        {
          role: "user",
          content: [{ type: "image_url", image_url: { url: "data:image/png;base64,test" } }],
        },
      ],
    },
    modelToCall: "model-a",
    provider: "opencode-zen",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
  });

  const content = (
    out.messages as Array<{ content: Array<{ image_url?: { detail?: string } }> }>
  )[0].content;
  assert.equal(content[0].image_url?.detail, undefined);
});

test("strips Codex GPT-5 verbosity after routing resolves to opencode-go/GLM", async () => {
  const translatedBody = {
    model: "glm-5.2",
    messages: [{ role: "user", content: "hi" }],
    verbosity: "low",
  };
  const out = await prepareUpstreamBody({
    translatedBody,
    modelToCall: "glm-5.2",
    provider: "opencode-go",
    targetFormat: "openai",
    credentials: null,
  });

  assert.equal(out.verbosity, undefined);
  assert.equal(translatedBody.verbosity, "low", "translated caller body must not be mutated");
});

test("Codex Responses routing clamps reasoning effort to the nearest declared tier while dropping GPT-only verbosity", async () => {
  // Simulates a combo/fallback reroute: the request is first translated while still
  // addressed at Codex (an allowlisted OpenAI-param destination, #7533), which is why
  // `text.verbosity` survives the Responses->Chat hop as top-level `verbosity`. Routing
  // then resolves the actual upstream target to opencode-go/GLM (a fallback target),
  // so `prepareUpstreamBody`'s final sanitizeRequestForResolvedTarget (#7050/#7533) must
  // strip the GPT-only `verbosity` for that concrete target. `reasoning_effort` is not
  // gated by destination provider, but since #10788 glm-5.2 declares its live tier
  // vocabulary {high, max}, the out-of-vocabulary `low` clamps up to the nearest
  // declared tier (`high`) instead of passing through verbatim.
  const translated = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI,
    "glm-5.2",
    {
      model: "gpt-5.2",
      input: [{ role: "user", content: [{ type: "input_text", text: "hi" }] }],
      reasoning: { effort: "low", summary: "auto" },
      text: { verbosity: "low" },
    },
    true,
    { provider: "codex" },
    "codex"
  ) as Record<string, unknown>;

  assert.equal(translated.reasoning_effort, "low");
  assert.equal(translated.verbosity, "low");

  const outbound = await prepareUpstreamBody({
    translatedBody: translated,
    modelToCall: "glm-5.2",
    provider: "opencode-go",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
  });

  // #10788 nearest-tier clamp: glm-5.2 accepts {high, max}; low → high.
  assert.equal(outbound.reasoning_effort, "high");
  assert.equal(outbound.verbosity, undefined);
});

test("Codex Responses reasoning effort is translated to Claude thinking for z.ai", () => {
  const translated = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.CLAUDE,
    "glm-5.2",
    {
      model: "gpt-5.2",
      input: [{ role: "user", content: [{ type: "input_text", text: "hi" }] }],
      reasoning: { effort: "low" },
      text: { verbosity: "low" },
    },
    true,
    null,
    "zai"
  ) as Record<string, unknown>;

  assert.deepEqual(translated.thinking, { type: "enabled", budget_tokens: 1024 });
  assert.equal(translated.reasoning_effort, undefined);
  assert.equal(translated.verbosity, undefined);
});

test("resolved-target sanitation preserves Ollama Cloud reasoning effort", async () => {
  const outbound = await prepareUpstreamBody({
    translatedBody: {
      model: "glm-5.2",
      messages: [{ role: "user", content: "hi" }],
      reasoning_effort: "max",
      verbosity: "low",
    },
    modelToCall: "glm-5.2",
    provider: "ollama-cloud",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
  });

  assert.equal(outbound.reasoning_effort, "max");
  assert.equal(outbound.verbosity, undefined);
});

test("strips nested Responses text.verbosity for a non-GPT routed target", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "glm-5.2",
      input: "hi",
      text: { verbosity: "low", format: { type: "text" } },
    },
    modelToCall: "glm-5.2",
    provider: "ollama-cloud",
    targetFormat: "openai-responses",
    credentials: null,
  });

  assert.deepEqual(out.text, { format: { type: "text" } });
});

test("preserves verbosity when the resolved target is actually GPT-5", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: { model: "gpt-5.2", messages: [], verbosity: "low" },
    modelToCall: "gpt-5.2",
    provider: "openai",
    targetFormat: "openai",
    credentials: null,
  });

  assert.equal(out.verbosity, "low");
});

test("applies provider parameter filters at the universal target boundary", async () => {
  setParamFilterConfig("opencode-go", {
    block: ["source_only_control"],
    allow: [],
    autoLearn: false,
  });
  try {
    const out = await prepareUpstreamBody({
      translatedBody: {
        model: "glm-5.2",
        messages: [],
        source_only_control: true,
      },
      modelToCall: "glm-5.2",
      provider: "opencode-go",
      targetFormat: "openai",
      credentials: null,
    });
    assert.equal(out.source_only_control, undefined);
  } finally {
    deleteParamFilterConfig("opencode-go");
  }
});

// PR #5563: the `effectiveToolLimit < MAX_TOOLS_LIMIT` gate was removed from
// truncateToolList, so providers whose proactive limit is >= the 128 default
// (e.g. grok-cli at 200) are actually truncated. Without the gate removal these
// two assertions fail (250 tools would pass through untruncated).
test("truncates the tool list to the grok-cli proactive limit (200) when exceeded", async () => {
  const tools = Array.from({ length: 250 }, (_, i) => ({
    type: "function",
    function: { name: `tool_${i}`, parameters: {} },
  }));
  const out = await prepareUpstreamBody({
    translatedBody: { model: "grok-cli-model", messages: [], tools },
    modelToCall: "grok-cli-model",
    provider: "grok-cli",
    targetFormat: "claude",
    credentials: null,
  });
  assert.ok(Array.isArray(out.tools));
  assert.equal(out.tools.length, 200);
});

test("preserves the full tool list when within the grok-cli limit", async () => {
  const tools = Array.from({ length: 150 }, (_, i) => ({
    type: "function",
    function: { name: `tool_${i}`, parameters: {} },
  }));
  const out = await prepareUpstreamBody({
    translatedBody: { model: "grok-cli-model", messages: [], tools },
    modelToCall: "grok-cli-model",
    provider: "grok-cli",
    targetFormat: "claude",
    credentials: null,
  });
  assert.ok(Array.isArray(out.tools));
  assert.equal(out.tools.length, 150);
});

// #13190: bypassDefaultToolLimit is the OpenCode *client* signal, not an operator override.
// It lifts the generic default cap, but a provider's known hard limit (grok-cli 200, nvidia
// 1536, or one learned from a real upstream 400) must still truncate — otherwise OpenCode
// clients get a permanent upstream 400 for that provider.
test("bypassDefaultToolLimit does not lift a known provider hard limit", async () => {
  const tools = Array.from({ length: 250 }, (_, i) => ({
    type: "function",
    function: { name: `tool_${i}`, parameters: {} },
  }));
  const out = await prepareUpstreamBody({
    translatedBody: { model: "grok-cli-model", messages: [], tools },
    modelToCall: "grok-cli-model",
    provider: "grok-cli",
    targetFormat: "claude",
    credentials: null,
    bypassDefaultToolLimit: true,
  });
  assert.ok(Array.isArray(out.tools));
  assert.equal(out.tools.length, 200);
});

test("bypassDefaultToolLimit still lifts the generic default cap for providers without a known limit", async () => {
  const tools = Array.from({ length: 300 }, (_, i) => ({
    type: "function",
    function: { name: `tool_${i}`, parameters: {} },
  }));
  const out = await prepareUpstreamBody({
    translatedBody: { model: "some-model", messages: [], tools },
    modelToCall: "some-model",
    provider: "openai",
    targetFormat: "openai",
    credentials: null,
    bypassDefaultToolLimit: true,
  });
  assert.ok(Array.isArray(out.tools));
  assert.equal(out.tools.length, 300);
});

// The web_search / web_fetch fallback replaces a hosted tool the client declared, and
// the router executes its calls itself. Tools are sorted by name (#12234) before
// namespaces are flattened, so behind a large MCP catalog (Codex with 200+ tools)
// the fallback sat past the cap and was cut: the model never saw a search tool.
test("keeps the router's web fallback tools when the tool list is truncated", async () => {
  const mcpTools = Array.from({ length: 200 }, (_, i) => ({
    type: "function",
    function: { name: `mcp__jira__tool_${String(i).padStart(3, "0")}`, parameters: {} },
  }));
  const fallbackTools = ["omniroute_web_fetch", "omniroute_web_search"].map((name) => ({
    type: "function",
    function: { name, parameters: {} },
  }));
  const tools = [...mcpTools, ...fallbackTools];
  const out = await prepareUpstreamBody({
    translatedBody: { model: "gemini-3.8-flash", messages: [], tools },
    modelToCall: "gemini-3.8-flash",
    provider: "cursor",
    targetFormat: "openai",
    credentials: null,
  });
  const names = out.tools.map((tool) => tool.function.name);
  assert.equal(names.length, 128);
  assert.deepEqual(names.slice(-2), ["omniroute_web_fetch", "omniroute_web_search"]);
  assert.deepEqual(
    names.slice(0, 126),
    mcpTools.slice(0, 126).map((tool) => tool.function.name),
    "the rest keeps its order and fills the remaining room"
  );
});

test("keeps the fallback tools in flat Responses and prefixed Claude shapes", async () => {
  const shapes = [
    {
      targetFormat: "openai-responses",
      provider: "at428-flat",
      limit: 128,
      tool: (name) => ({ type: "function", name, parameters: {} }),
    },
    {
      targetFormat: "claude",
      provider: "at428-claude",
      // Claude-format targets have no default cap (#18120): exercise the learned-limit path.
      limit: 100,
      tool: (name) => ({ name: `proxy_${name}`, input_schema: {} }),
    },
  ];
  const { setDetectedToolLimit } = await import("../../open-sse/services/toolLimitDetector.ts");
  for (const shape of shapes) {
    if (shape.limit < 128) setDetectedToolLimit(shape.provider, shape.limit);
    const tools = [
      ...Array.from({ length: 200 }, (_, i) =>
        shape.tool(`mcp__jira__tool_${String(i).padStart(3, "0")}`)
      ),
      shape.tool("omniroute_web_search"),
    ];
    const out = await prepareUpstreamBody({
      translatedBody: { model: "m", messages: [], tools },
      modelToCall: "m",
      provider: shape.provider,
      targetFormat: shape.targetFormat,
      credentials: null,
    });
    assert.equal(out.tools.length, shape.limit, shape.targetFormat);
    assert.deepEqual(out.tools.at(-1), tools.at(-1), shape.targetFormat);
  }
});

test("never sends more tools than a limit smaller than the pinned fallback tools", async () => {
  const { setDetectedToolLimit, clearDetectedLimits } =
    await import("../../open-sse/services/toolLimitDetector.ts");
  setDetectedToolLimit("at428-tiny", 1);
  try {
    const tools = ["mcp__a", "omniroute_web_fetch", "omniroute_web_search"].map((name) => ({
      type: "function",
      function: { name, parameters: {} },
    }));
    const out = await prepareUpstreamBody({
      translatedBody: { model: "m", messages: [], tools },
      modelToCall: "m",
      provider: "at428-tiny",
      targetFormat: "openai",
      credentials: null,
    });
    assert.deepEqual(
      out.tools.map((tool) => tool.function.name),
      ["omniroute_web_fetch"]
    );
  } finally {
    clearDetectedLimits();
  }
});

test("injects a stable prompt_cache_key for Codex automatic prefix caching", async () => {
  const request = {
    model: "gpt-5-codex",
    messages: [
      { role: "system", content: "stable coding instructions" },
      { role: "user", content: "fix this" },
    ],
  };
  const opts = {
    translatedBody: request,
    modelToCall: "gpt-5-codex",
    provider: "codex",
    targetFormat: "openai",
    credentials: null,
  };

  const first = await prepareUpstreamBody(opts);
  const second = await prepareUpstreamBody(opts);

  assert.match(String(first.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  assert.equal(second.prompt_cache_key, first.prompt_cache_key);
});

test("never injects prompt_cache_key when the target format is not OpenAI", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: { model: "claude-x", messages: [{ role: "user", content: "hi" }] },
    modelToCall: "claude-x",
    provider: "claude",
    targetFormat: "claude",
    credentials: null,
  });
  assert.equal(out.prompt_cache_key, undefined);
});

test("#18787: OpenCode's implicit cache signal never adds prompt_cache_key on its own", async () => {
  for (const [provider, model] of [
    ["opencode-go", "deepseek-v4.1-flash"],
    ["opencode-go", "deepseek-flash"],
    ["opencode-zen", "deepseek-v4.1-flash-free"],
  ]) {
    const out = await prepareUpstreamBody({
      translatedBody: { model, messages: [{ role: "user", content: "hi" }] },
      modelToCall: model,
      provider,
      targetFormat: "openai",
      credentials: { apiKey: "test-key" },
    });
    assert.equal(out.prompt_cache_key, undefined, `${provider}/${model}`);
  }
});

test("#18787: an explicit OpenCode cache opt-in keeps its prompt_cache_key", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "kimi-k2.6",
      messages: [
        { role: "system", content: "coding instructions" },
        { role: "user", content: "fix this" },
      ],
    },
    modelToCall: "kimi-k2.6",
    provider: "opencode-go",
    targetFormat: "openai",
    credentials: {
      apiKey: "test-key",
      providerSpecificData: { cache: { supportsPromptCaching: true } },
    },
  });
  assert.match(String(out.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
});

test("injects prompt_cache_key for Kimi Code's OpenAI protocol", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "kimi-for-coding",
      messages: [
        { role: "system", content: "coding instructions" },
        { role: "user", content: "fix this" },
      ],
    },
    modelToCall: "kimi-for-coding",
    provider: "kimi-coding",
    targetFormat: "openai",
    credentials: { accessToken: "oauth-token" },
  });
  assert.match(String(out.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
});

test("injects a stable prompt_cache_key for Mistral Chat Completions", async () => {
  const opts = {
    translatedBody: {
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: "stable coding instructions" },
        { role: "user", content: "fix this" },
      ],
    },
    modelToCall: "mistral-small-latest",
    provider: "mistral",
    targetFormat: "openai",
    credentials: { apiKey: "k" },
  };
  const first = await prepareUpstreamBody(opts);
  const second = await prepareUpstreamBody({
    ...opts,
    translatedBody: {
      ...opts.translatedBody,
      messages: [...opts.translatedBody.messages, { role: "user", content: "and then this" }],
    },
  });
  assert.match(String(first.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  assert.equal(second.prompt_cache_key, first.prompt_cache_key);
});

test("injects a stable prompt_cache_key for Mistral Responses bodies", async () => {
  const build = (extra: unknown[]) => ({
    translatedBody: {
      model: "labs-leanstral-1-5-1",
      instructions: "stable coding instructions",
      input: [{ role: "user", content: "fix this" }, ...extra],
    },
    modelToCall: "labs-leanstral-1-5-1",
    provider: "mistral",
    targetFormat: "openai-responses",
    credentials: { apiKey: "k" },
  });
  const first = await prepareUpstreamBody(build([]));
  const second = await prepareUpstreamBody(
    build([
      { role: "assistant", content: "ok" },
      { role: "user", content: "more" },
    ])
  );
  assert.match(String(first.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  assert.equal(second.prompt_cache_key, first.prompt_cache_key);

  const other = await prepareUpstreamBody({
    ...build([]),
    translatedBody: { ...build([]).translatedBody, instructions: "different instructions" },
  });
  assert.notEqual(other.prompt_cache_key, first.prompt_cache_key);
});

test("Mistral Responses body keeps a client-supplied prompt_cache_key and never gets one for other providers' Responses bodies", async () => {
  const kept = await prepareUpstreamBody({
    translatedBody: {
      model: "labs-leanstral-1-5-1",
      instructions: "x",
      input: [],
      prompt_cache_key: "client-key",
    },
    modelToCall: "labs-leanstral-1-5-1",
    provider: "mistral",
    targetFormat: "openai-responses",
    credentials: { apiKey: "k" },
  });
  assert.equal(kept.prompt_cache_key, "client-key");

  const none = await prepareUpstreamBody({
    translatedBody: { model: "gpt-5", instructions: "x", input: [{ role: "user", content: "hi" }] },
    modelToCall: "gpt-5",
    provider: "openai",
    targetFormat: "openai-responses",
    credentials: { apiKey: "k" },
  });
  assert.equal(none.prompt_cache_key, undefined);
});

test("Codex Responses attempts reuse immutable input when no payload rules exist", async () => {
  setPayloadRulesConfig({});
  const input = [
    {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: "large context" }],
    },
  ];
  const source = {
    model: "original-model",
    input,
    tools: [{ type: "function", name: "lookup", parameters: { type: "object" } }],
    reasoning: { effort: "low" },
  };
  try {
    const options = {
      translatedBody: source,
      provider: "codex",
      targetFormat: FORMATS.OPENAI_RESPONSES,
      credentials: null,
    };
    const first = await prepareUpstreamBody({ ...options, modelToCall: "gpt-5.4-codex" });
    assert.notStrictEqual(first, source);
    assert.strictEqual(first.input, input);
    assert.strictEqual(first.tools, source.tools);
    assert.equal(first.model, "gpt-5.4-codex");
    assert.equal(source.model, "original-model");

    const fallback = await prepareUpstreamBody({ ...options, modelToCall: "gpt-5.3-codex" });
    assert.equal(fallback.model, "gpt-5.3-codex");
    assert.strictEqual(fallback.input, input);
    assert.equal(source.model, "original-model");

    const otherProvider = await prepareUpstreamBody({
      ...options,
      provider: "openai",
      modelToCall: "gpt-5.4-codex",
    });
    assert.notStrictEqual(otherProvider.input, input);
    assert.deepEqual(otherProvider.input, input);
  } finally {
    resetPayloadRulesConfigForTests();
  }
});

test("Codex attempts preserve caller-owned nested history with configured rules", async () => {
  setPayloadRulesConfig({
    override: [
      {
        models: [{ name: "gpt-5.4-codex" }],
        params: { "reasoning.effort": "medium" },
      },
    ],
  });
  const source = {
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: "preserve me" }],
      },
    ],
    reasoning: { effort: "low" },
  };
  try {
    const result = await prepareUpstreamBody({
      translatedBody: source,
      provider: "codex",
      targetFormat: FORMATS.OPENAI_RESPONSES,
      credentials: null,
      modelToCall: "gpt-5.4-codex",
    });
    assert.notStrictEqual(result.input, source.input);
    assert.equal((result.reasoning as { effort: string }).effort, "medium");
    assert.equal(source.reasoning.effort, "low");
  } finally {
    resetPayloadRulesConfigForTests();
  }
});

// #18912: canonical `effort` also derives a `reasoning` object, the Responses envelope.
// api.openai.com Chat Completions only documents `reasoning_effort`, so dropping `effort`
// alone would trade "Unknown parameter: 'effort'" for "Unknown parameter: 'reasoning'".
async function outboundOpenAIChat(provider: string, model: string, extra: object) {
  const translatedBody = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model,
    { model, messages: [{ role: "user", content: "Reply with OK" }], stream: false, ...extra },
    false,
    null,
    provider
  ) as Record<string, unknown>;
  return prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat: FORMATS.OPENAI,
    credentials: { apiKey: "x" },
  });
}

test("#18912 canonical effort reaches OpenAI Chat Completions as reasoning_effort alone", async () => {
  const out = await outboundOpenAIChat("openai", "gpt-6.1-terra", { effort: "high" });
  assert.equal("effort" in out, false);
  assert.equal("reasoning" in out, false);
  assert.equal(out.reasoning_effort, "high");
});

test("#18912 a client reasoning.effort is folded onto reasoning_effort for OpenAI Chat", async () => {
  const out = await outboundOpenAIChat("openai", "gpt-5.4", {
    effort: "high",
    reasoning: { effort: "low", summary: "auto" },
  });
  assert.equal("reasoning" in out, false);
  assert.equal(out.reasoning_effort, "low");
});

test("#18912 explicit reasoning_effort outranks reasoning.effort on OpenAI Chat", async () => {
  const out = await outboundOpenAIChat("openai", "gpt-5.4", {
    reasoning_effort: "medium",
    reasoning: { effort: "low" },
  });
  assert.equal("reasoning" in out, false);
  assert.equal(out.reasoning_effort, "medium");
});

test("#18912 providers that accept the reasoning object keep it", async () => {
  const out = await outboundOpenAIChat("openrouter", "openai/gpt-5.4", { effort: "high" });
  assert.deepEqual(out.reasoning, { effort: "high" });
  assert.equal(out.reasoning_effort, "high");
});

test("#18912 OpenAI Responses targets keep the reasoning object", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: { model: "gpt-5.5-pro", input: "hi", reasoning: { effort: "high" } },
    modelToCall: "gpt-5.5-pro",
    provider: "openai",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    credentials: { apiKey: "x" },
  });
  assert.deepEqual(out.reasoning, { effort: "high" });
});

// #20639: DeepSeek V4 thinks by default and answers a forced tool_choice with HTTP 400 while
// thinking is on. The choice is dropped only when the final wire body has thinking on.
const DEEPSEEK_TOOLS = [{ type: "function", function: { name: "lookup", parameters: {} } }];
const DEEPSEEK_FORCED_CHOICES = [
  ["required", "required"],
  ["named tool", { type: "function", function: { name: "lookup" } }],
] as const;

async function deepseekOutbound(
  fields: Record<string, unknown>,
  extra: Record<string, unknown> = {}
) {
  return prepareUpstreamBody({
    translatedBody: {
      model: "deepseek-v4-pro",
      messages: [{ role: "user", content: "hi" }],
      tools: DEEPSEEK_TOOLS,
      ...fields,
    },
    modelToCall: "deepseek-v4-pro",
    provider: "deepseek",
    targetFormat: FORMATS.OPENAI,
    credentials: null,
    ...extra,
  });
}

for (const [label, toolChoice] of DEEPSEEK_FORCED_CHOICES) {
  for (const [mode, fields] of [
    ["no thinking field", {}],
    ["reasoning_effort high", { reasoning_effort: "high" }],
    ["thinking enabled", { thinking: { type: "enabled" } }],
    [
      "thinking enabled beats effort none",
      { thinking: { type: "enabled" }, reasoning_effort: "none" },
    ],
  ] as const) {
    test(`#20639 DeepSeek V4 drops a forced tool_choice (${label}) with thinking on: ${mode}`, async () => {
      const out = await deepseekOutbound({ ...fields, tool_choice: toolChoice });
      assert.equal("tool_choice" in out, false);
      assert.deepEqual(out.tools, DEEPSEEK_TOOLS);
    });
  }

  for (const [mode, fields, extra] of [
    ["thinking disabled", { thinking: { type: "disabled" } }, {}],
    ["reasoning_effort none", { reasoning_effort: "none" }, {}],
    [
      "-none alias (resolved effort)",
      {},
      { originModel: "deepseek-v4-pro", resolvedThinkingEffort: "none" },
    ],
  ] as const) {
    test(`#20639 DeepSeek V4 keeps a forced tool_choice (${label}) with thinking off: ${mode}`, async () => {
      const out = await deepseekOutbound({ ...fields, tool_choice: toolChoice }, extra);
      assert.deepEqual(out.tool_choice, toolChoice);
      assert.deepEqual(out.tools, DEEPSEEK_TOOLS);
    });
  }
}

test("#20639 DeepSeek V4 leaves tool_choice auto and none alone with thinking on", async () => {
  for (const choice of ["auto", "none"]) {
    const out = await deepseekOutbound({ tool_choice: choice });
    assert.equal(out.tool_choice, choice);
  }
});

test("#20639 DeepSeek V4.1 flash alias drops a forced tool_choice with thinking on", async () => {
  const out = await deepseekOutbound(
    { tool_choice: "required" },
    { modelToCall: "deepseek-flash" }
  );
  assert.equal("tool_choice" in out, false);
});

test("#20639 other providers keep a forced tool_choice for the same model id", async () => {
  const out = await deepseekOutbound({ tool_choice: "required" }, { provider: "openrouter" });
  assert.equal(out.tool_choice, "required");
});

test("#20639 Claude tool_choice any with thinking translates, then drops on DeepSeek", async () => {
  const claudeBody = {
    model: "deepseek-v4-pro",
    max_tokens: 2048,
    messages: [{ role: "user", content: "hi" }],
    tools: [{ name: "lookup", description: "d", input_schema: { type: "object", properties: {} } }],
    tool_choice: { type: "any" },
  };
  const translate = (extra: Record<string, unknown>) =>
    translateRequest(
      FORMATS.CLAUDE,
      FORMATS.OPENAI,
      "deepseek-v4-pro",
      { ...claudeBody, ...extra },
      true,
      null,
      "deepseek"
    ) as Record<string, unknown>;
  const prepare = (translatedBody: Record<string, unknown>) =>
    prepareUpstreamBody({
      translatedBody,
      modelToCall: "deepseek-v4-pro",
      provider: "deepseek",
      targetFormat: FORMATS.OPENAI,
      credentials: null,
    });

  const on = await prepare(translate({ thinking: { type: "enabled", budget_tokens: 4096 } }));
  assert.equal("tool_choice" in on, false);

  const off = await prepare(translate({ thinking: { type: "disabled" } }));
  assert.ok(off.tool_choice, "thinking disabled must keep the forced choice");
});

test("#20639 a payload rule that turns thinking off after normalization keeps the forced choice", async () => {
  setPayloadRulesConfig({
    default: [],
    override: [{ models: [{ name: "deepseek-v4-pro" }], params: { reasoning_effort: "none" } }],
    filter: [],
  });
  try {
    const out = await deepseekOutbound({ tool_choice: "required" });
    assert.equal(out.reasoning_effort, "none");
    assert.equal(out.tool_choice, "required");
  } finally {
    resetPayloadRulesConfigForTests();
  }
});

test("#20639 a payload rule that turns thinking on after normalization drops the forced choice", async () => {
  setPayloadRulesConfig({
    default: [],
    override: [{ models: [{ name: "deepseek-v4-pro" }], params: { reasoning_effort: "high" } }],
    filter: [],
  });
  try {
    const out = await deepseekOutbound({ tool_choice: "required" });
    assert.equal(out.reasoning_effort, "high");
    assert.equal("tool_choice" in out, false);
  } finally {
    resetPayloadRulesConfigForTests();
  }
});

test("a manual budget becomes the effort only for a Claude target without an effort header", async () => {
  const model = "claude-opus-5";
  const prepare = (extra: Record<string, unknown>) =>
    prepareUpstreamBody({
      translatedBody: { max_tokens: 4096, thinking: { type: "enabled", budget_tokens: 1024 } },
      rawBody: { thinking: { type: "enabled", budget_tokens: 1024 } },
      modelToCall: model,
      provider: "anthropic",
      targetFormat: FORMATS.CLAUDE,
      credentials: null,
      originModel: model,
      ...extra,
    });

  assert.deepEqual((await prepare({})).output_config, { effort: "low" });
  // The header may set the effort later, so the budget must not take its place.
  const withHeader = await prepare({
    clientRawRequest: { headers: { "x-omniroute-effort": "max" } },
  });
  assert.equal(withHeader.output_config, undefined);
  const openAiShaped = await prepare({
    provider: "openai-compatible-relay",
    targetFormat: FORMATS.OPENAI,
  });
  assert.equal(openAiShaped.output_config, undefined);
});
