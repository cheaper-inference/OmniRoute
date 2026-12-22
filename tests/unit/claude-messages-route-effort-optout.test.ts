// The /v1/messages route with a Claude-format body for the Anthropic-native providers (`anthropic`
// and `claude`). chatCore sends that body through handlers/chatCore/claudePassthroughBody.ts, with
// no translation and no thinking-budget mode. An effort opt-out (none or off) has to leave as
// `thinking: {type: "disabled"}`: Messages has no such effort level, and the executor's effort
// clamp used to raise it to "low". Every case goes through handleChatCore with the route's
// endpoint and a simulated upstream, after the same body steps the route handler runs.
import { test, before, after, type TestContext } from "node:test";
import assert from "node:assert/strict";

const coreDb = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { buildClaudePassthroughBody } =
  await import("../../open-sse/handlers/chatCore/claudePassthroughBody.ts");
const { applyNoThinkingAlias } = await import("../../open-sse/utils/noThinkingAlias.ts");
const { normalizeReasoningRequest } =
  await import("../../src/shared/reasoning/effortStandardization.ts");
const { setThinkingBudgetConfig } = await import("../../open-sse/services/thinkingBudget.ts");

type Body = Record<string, unknown>;

const MODES = ["passthrough", "auto"];
const NATIVE_PROVIDERS = ["anthropic", "claude"];
const MODEL = "claude-sonnet-4-6";
const REASONING_FIELDS = [
  "thinking",
  "reasoning_effort",
  "reasoningEffort",
  "reasoning",
  "effort",
  "output_config",
];
const DISABLED: Body = { thinking: { type: "disabled" } };
const FORCED_TOOL: Body = {
  tools: [{ name: "lookup", input_schema: { type: "object", properties: {} } }],
  tool_choice: { type: "tool", name: "lookup" },
};
const TOOL_VARIANTS: Record<string, Body> = { "no tools": {}, "forced tool": FORCED_TOOL };

// Every form of the opt-out that the route accepts. The canonical `effort` and
// `reasoning.enabled: false` are folded by normalizeReasoningRequest before chatCore.
const OPT_OUTS: Record<string, Body> = {
  "reasoning_effort none": { reasoning_effort: "none" },
  "reasoning_effort off": { reasoning_effort: "off" },
  "reasoning_effort in mixed case": { reasoning_effort: "None" },
  "reasoningEffort none": { reasoningEffort: "none" },
  "reasoning.effort none": { reasoning: { effort: "none" } },
  "reasoning.effort off with a summary": { reasoning: { effort: "off", summary: "auto" } },
  "effort none": { effort: "none" },
  "reasoning.enabled false": { reasoning: { enabled: false } },
  "output_config.effort none": { output_config: { effort: "none" } },
  "output_config.effort off": { output_config: { effort: "off" } },
};

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  setThinkingBudgetConfig({ mode: "passthrough" });
  coreDb.resetDbInstance();
});

function credentialsFor(provider: string): Body {
  if (provider === "claude") {
    return {
      accessToken: "fixture-token",
      refreshToken: "fixture-refresh",
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
      providerSpecificData: {},
    };
  }
  const baseUrl = "https://compatible.example.test/v1";
  return {
    apiKey: "fixture-key",
    providerSpecificData: provider.startsWith("anthropic-compatible-") ? { baseUrl } : {},
  };
}

/** Sends one Messages request through the route's path and returns the upstream body. */
async function messagesRoute(
  t: TestContext,
  provider: string,
  extra: Body,
  { model = MODEL, mode = "passthrough" }: { model?: string; mode?: string } = {}
): Promise<Body> {
  const sent: Body[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    const body = JSON.parse(String(init.body)) as Body;
    if ("messages" in body) sent.push(body);
    return Response.json(
      { error: { type: "invalid_request_error", message: "stop" } },
      { status: 400 }
    );
  });
  const client: Body = {
    model: `${provider}/${model}`,
    max_tokens: 4000,
    stream: false,
    messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
    ...structuredClone(extra),
  };
  const routed = structuredClone(client);
  applyNoThinkingAlias(routed, { claudeFormat: true });
  const body = { ...normalizeReasoningRequest(routed), model };
  const asRouted = structuredClone(body);
  setThinkingBudgetConfig({ mode });
  try {
    await handleChatCore({
      body,
      credentials: credentialsFor(provider),
      modelInfo: { provider, model, extendedContext: false },
      clientRawRequest: {
        endpoint: "/v1/messages",
        headers: new Headers({ "content-type": "application/json" }),
        body: client,
      },
      userAgent: "fixture/1.0",
      log: { debug() {}, info() {}, warn() {}, error() {} },
    } as unknown as Parameters<typeof handleChatCore>[0]);
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
    t.mock.restoreAll();
  }
  assert.equal(sent.length, 1, "one upstream request");
  // A combo replays the caller's reasoning controls on its next target.
  for (const field of REASONING_FIELDS) assert.deepEqual(body[field], asRouted[field], field);
  return sent[0];
}

function reasoningFields(body: Body): Body {
  return Object.fromEntries(
    REASONING_FIELDS.filter((field) => field in body).map((field) => [field, body[field]])
  );
}

for (const mode of MODES) {
  for (const provider of NATIVE_PROVIDERS) {
    test(`${mode}: an effort opt-out reaches ${provider} as disabled thinking`, async (t) => {
      for (const [label, optOut] of Object.entries(OPT_OUTS)) {
        for (const [toolLabel, tools] of Object.entries(TOOL_VARIANTS)) {
          const sent = await messagesRoute(t, provider, { ...tools, ...optOut }, { mode });
          assert.deepEqual(reasoningFields(sent), DISABLED, `${label}, ${toolLabel}`);
          assert.deepEqual(sent.tool_choice, tools.tool_choice, `${label}, ${toolLabel}`);
        }
      }
    });

    test(`${mode}: requests to ${provider} without an effort opt-out keep their fields`, async (t) => {
      const unchanged: Record<string, [Body, Body]> = {
        nothing: [{}, {}],
        "disabled thinking object": [DISABLED, DISABLED],
        "no-think alias": [{ model: `no-think/${provider}/${MODEL}` }, DISABLED],
        "adaptive thinking": [
          { thinking: { type: "adaptive" }, output_config: { effort: "high" } },
          { thinking: { type: "adaptive" }, output_config: { effort: "high" } },
        ],
      };
      for (const effort of ["low", "medium", "high"]) {
        for (const extra of [
          { reasoning_effort: effort },
          { reasoning: { effort } },
          { output_config: { effort } },
        ]) {
          unchanged[JSON.stringify(extra)] = [extra, extra];
        }
      }
      for (const [label, [extra, expected]] of Object.entries(unchanged)) {
        const sent = await messagesRoute(t, provider, extra, { mode });
        assert.deepEqual(reasoningFields(sent), expected, label);
      }
    });
  }
}

// These models always reason. Dropping the opt-out alone would leave them at their default effort,
// medium or high: more reasoning than the client got before.
test("a model that rejects disabled thinking gets effort low for an effort opt-out", async (t) => {
  const lowest: Body = { output_config: { effort: "low" } };
  const format = { type: "json_schema", schema: { type: "object", properties: {} } };
  const adaptive: Body = { thinking: { type: "adaptive" } };
  for (const provider of NATIVE_PROVIDERS) {
    for (const model of ["claude-opus-5-5", "claude-sonnet-5-5", "claude-fable-5-2"]) {
      const cases: Record<string, [Body, Body]> = {
        "disabled object alone": [DISABLED, {}],
        "disabled object and none": [{ ...DISABLED, reasoning_effort: "none" }, lowest],
        "adaptive object and none": [
          { ...adaptive, reasoning_effort: "none" },
          { ...adaptive, ...lowest },
        ],
        "none beside a real effort": [
          { reasoning_effort: "none", output_config: { effort: "high" } },
          lowest,
        ],
        "none beside a format": [
          { output_config: { effort: "none", format } },
          { output_config: { effort: "low", format } },
        ],
        "a real effort": [
          { output_config: { effort: "high" } },
          { output_config: { effort: "high" } },
        ],
      };
      for (const [label, optOut] of Object.entries(OPT_OUTS)) cases[label] = [optOut, lowest];
      for (const [label, [extra, expected]] of Object.entries(cases)) {
        const sent = await messagesRoute(t, provider, extra, { model });
        assert.deepEqual(reasoningFields(sent), expected, `${provider} ${model} ${label}`);
      }
    }
  }
});

test("a thinking object of the client's own wins over an effort opt-out, which is not sent", async (t) => {
  for (const provider of NATIVE_PROVIDERS) {
    const disabled = await messagesRoute(t, provider, { ...DISABLED, reasoning_effort: "none" });
    assert.deepEqual(reasoningFields(disabled), DISABLED, provider);
    const adaptive = await messagesRoute(t, provider, {
      thinking: { type: "adaptive" },
      reasoning_effort: "none",
    });
    assert.deepEqual(reasoningFields(adaptive), { thinking: { type: "adaptive" } }, provider);
  }
});

test("an effort opt-out keeps the other output_config fields and a real output_config.effort", async (t) => {
  const format = { type: "json_schema", schema: { type: "object", properties: {} } };
  for (const provider of NATIVE_PROVIDERS) {
    const withFormat = await messagesRoute(t, provider, {
      output_config: { effort: "none", format },
    });
    assert.deepEqual(reasoningFields(withFormat), { ...DISABLED, output_config: { format } });
    const withEffort = await messagesRoute(t, provider, {
      reasoning_effort: "none",
      output_config: { effort: "high" },
    });
    assert.deepEqual(reasoningFields(withEffort), {
      ...DISABLED,
      output_config: { effort: "high" },
    });
  }
});

// Opus 5 and Haiku 5.5 accept disabled thinking only up to high effort: xhigh and max answer 400.
test("an effort opt-out beside an xhigh or max output_config.effort leaves with effort high", async (t) => {
  const expected: Body = { ...DISABLED, output_config: { effort: "high" } };
  for (const provider of NATIVE_PROVIDERS) {
    for (const model of ["claude-opus-5", "claude-haiku-5-5"]) {
      for (const effort of ["xhigh", "max"]) {
        for (const off of [{ reasoning_effort: "none" }, DISABLED]) {
          const extra = { ...off, output_config: { effort } };
          const sent = await messagesRoute(t, provider, extra, { model });
          const label = `${provider} ${model} ${JSON.stringify(extra)}`;
          assert.deepEqual(reasoningFields(sent), expected, label);
        }
      }
    }
  }
});

// Anthropic answers 400 to a clear_thinking context edit while thinking is off.
test("an effort opt-out drops the clear_thinking context edit and keeps the others", async (t) => {
  const clearThinking = { type: "clear_thinking_20251015", keep: "all" };
  const clearTools = { type: "clear_tool_uses_20250919" };
  for (const provider of NATIVE_PROVIDERS) {
    const mixed = await messagesRoute(t, provider, {
      reasoning_effort: "none",
      context_management: { edits: [clearThinking, clearTools] },
    });
    assert.deepEqual(reasoningFields(mixed), DISABLED, provider);
    assert.deepEqual(mixed.context_management, { edits: [clearTools] }, provider);
    const alone = await messagesRoute(t, provider, {
      reasoning_effort: "none",
      context_management: { edits: [clearThinking] },
    });
    assert.equal("context_management" in alone, false, provider);
  }
});

// A combo hands every leg a shallow copy of one body, so a write into a nested object of that body
// reaches the next leg.
test("an effort opt-out on one combo leg does not reach the body of the next leg", () => {
  const shared: Body = {
    model: MODEL,
    max_tokens: 4000,
    messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
    reasoning_effort: "none",
    reasoning: { effort: "none", summary: "auto" },
    output_config: { effort: "none", format: { type: "json_schema", schema: { type: "object" } } },
    context_management: {
      edits: [
        { type: "clear_thinking_20251015", keep: "all" },
        { type: "clear_tool_uses_20250919" },
      ],
    },
  };
  const original = structuredClone(shared);
  const leg = (provider: string): Body =>
    buildClaudePassthroughBody({
      body: { ...shared },
      provider,
      clientHeaders: {},
      isClaudeCodeSemanticPassthrough: false,
      effectiveModel: MODEL,
      targetFormat: "claude",
      preserveCacheControl: true,
      normalizeClaudeUpstreamMessages: () => {},
      applyReasoningRuleDirective: (body: unknown) => body,
    });
  for (const provider of NATIVE_PROVIDERS) {
    const sent = leg(provider);
    assert.deepEqual(sent.thinking, { type: "disabled" }, provider);
    assert.deepEqual(sent.context_management, { edits: [{ type: "clear_tool_uses_20250919" }] });
    assert.deepEqual(shared, original, `${provider} wrote into the shared body`);
  }
  // The next leg, to a provider this change does not cover, still gets the client's own fields.
  const next = leg("agentrouter");
  for (const field of ["reasoning_effort", "reasoning", "context_management"]) {
    assert.deepEqual(next[field], original[field], field);
  }
});

test("a reasoning rule that forces none reaches the Claude providers as disabled thinking", async (t) => {
  for (const provider of NATIVE_PROVIDERS) {
    const sent = await messagesRoute(t, provider, {
      thinking: { type: "adaptive" },
      _omnirouteReasoningRule: {
        id: "rule-1",
        effortMode: "force",
        targetEffort: "none",
        budgetAction: "remove",
      },
    });
    assert.deepEqual(reasoningFields(sent), DISABLED, provider);
  }
});

// Third-party Claude-format hosts have no verified contract for `thinking: {type: "disabled"}`.
test("an anthropic-compatible provider receives an effort opt-out as before", async (t) => {
  const provider = "anthropic-compatible-fixture";
  for (const extra of [{ reasoning_effort: "none" }, { reasoning: { effort: "off" } }]) {
    const sent = await messagesRoute(t, provider, extra);
    assert.deepEqual(reasoningFields(sent), extra);
  }
});
