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
type RouteOptions = {
  model?: string;
  mode?: string;
  headers?: Record<string, string>;
  credentials?: Body;
};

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
const ADAPTIVE: Body = { thinking: { type: "adaptive" } };
const LOWEST: Body = { output_config: { effort: "low" } };
const FORCED_TOOL: Body = {
  tools: [{ name: "lookup", input_schema: { type: "object", properties: {} } }],
  tool_choice: { type: "tool", name: "lookup" },
};
const TOOL_VARIANTS: Record<string, Body> = { "no tools": {}, "forced tool": FORCED_TOOL };
// The executor takes a real Claude token down a path of its own. This one is not a credential: it
// only has the prefix that selects that path.
const CLAUDE_OAUTH: Body = { accessToken: ["sk", "ant", "oat", "fixture"].join("-") };

// Every form of the opt-out that the route accepts. The canonical `effort: "none"` and
// `reasoning.enabled: false` are folded by normalizeReasoningRequest before chatCore; `effort:
// "off"` is not a canonical level, so it reaches chatCore as sent.
const OPT_OUTS: Record<string, Body> = {
  "reasoning_effort none": { reasoning_effort: "none" },
  "reasoning_effort off": { reasoning_effort: "off" },
  "reasoning_effort in mixed case": { reasoning_effort: "None" },
  "reasoningEffort none": { reasoningEffort: "none" },
  "reasoning.effort none": { reasoning: { effort: "none" } },
  "reasoning.effort off with a summary": { reasoning: { effort: "off", summary: "auto" } },
  "effort none": { effort: "none" },
  "effort off": { effort: "off" },
  "effort off in upper case": { effort: "OFF" },
  "reasoning.enabled false": { reasoning: { enabled: false } },
  "output_config.effort none": { output_config: { effort: "none" } },
  "output_config.effort off": { output_config: { effort: "off" } },
};

// One per carrier, for the cases that do not need every spelling.
const EFFORT_OPT_OUTS: Record<string, Body> = {
  "output_config.effort none": { output_config: { effort: "none" } },
  "reasoning_effort none": { reasoning_effort: "none" },
  "effort off": { effort: "off" },
};
const CLEAR_THINKING = { edits: [{ type: "clear_thinking_20251015", keep: "all" }] };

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
  { model = MODEL, mode = "passthrough", headers, credentials }: RouteOptions = {}
): Promise<Body> {
  const sent: Body[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    const body = JSON.parse(String(init.body ?? "{}")) as Body;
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
      credentials: { ...credentialsFor(provider), ...credentials },
      modelInfo: { provider, model, extendedContext: false },
      clientRawRequest: {
        endpoint: "/v1/messages",
        headers: new Headers({ "content-type": "application/json", ...headers }),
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
          // A real Claude token loses the disabled object beside a forced tool (see below).
          const lowToo = provider === "claude" && tools === FORCED_TOOL;
          const expected = lowToo ? { ...DISABLED, ...LOWEST } : DISABLED;
          assert.deepEqual(reasoningFields(sent), expected, `${label}, ${toolLabel}`);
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

// The executor reads the four fields below and not `effort`, so they keep deciding beside an
// `effort` of off. An `effort` of none is different: see the next test.
test("a top-level effort off does not override another effort field", async (t) => {
  const winners: Body[] = [
    { reasoning_effort: "high" },
    { reasoningEffort: "high" },
    { reasoning: { effort: "high" } },
    { output_config: { effort: "high" } },
  ];
  for (const provider of NATIVE_PROVIDERS) {
    for (const winner of winners) {
      const label = `${provider} ${JSON.stringify(winner)}`;
      const alone = await messagesRoute(t, provider, winner);
      const { effort: _ignored, ...sent } = await messagesRoute(t, provider, {
        ...winner,
        effort: "off",
      });
      assert.equal("thinking" in sent, false, label);
      assert.deepEqual(reasoningFields(sent), reasoningFields(alone), label);
    }
    const optOutWins = await messagesRoute(t, provider, {
      reasoning_effort: "none",
      effort: "high",
    });
    assert.deepEqual(reasoningFields(optOutWins), DISABLED, provider);
  }
});

// The route copies the canonical none to `reasoning_effort` when the client set neither that field
// nor `reasoning.effort`.
test("a top-level effort none loses only to reasoning_effort and reasoning.effort", async (t) => {
  const high = "high";
  for (const provider of NATIVE_PROVIDERS) {
    for (const winner of [{ reasoning_effort: high }, { reasoning: { effort: high } }]) {
      const sent = await messagesRoute(t, provider, { ...winner, effort: "none" });
      assert.equal("thinking" in sent, false, `${provider} ${JSON.stringify(winner)}`);
    }
    for (const loser of [{ reasoningEffort: high }, { output_config: { effort: high } }]) {
      const sent = await messagesRoute(t, provider, { ...loser, effort: "none" });
      assert.deepEqual(sent.thinking, DISABLED.thinking, `${provider} ${JSON.stringify(loser)}`);
    }
  }
});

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

// Without an effort the model would reason at its default, high on Opus 5: more than the low effort
// that this request got before the opt-out was sent as disabled thinking.
test("a thinking object of the client's own wins over an effort opt-out, active thinking at effort low", async (t) => {
  const enabled: Body = { thinking: { type: "enabled", budget_tokens: 2048 } };
  for (const provider of NATIVE_PROVIDERS) {
    for (const [label, optOut] of Object.entries(EFFORT_OPT_OUTS)) {
      const disabled = await messagesRoute(t, provider, { ...DISABLED, ...optOut });
      assert.deepEqual(reasoningFields(disabled), DISABLED, `${provider} ${label}`);
      for (const active of [ADAPTIVE, enabled]) {
        const sent = await messagesRoute(t, provider, { ...active, ...optOut });
        assert.deepEqual(reasoningFields(sent), { ...active, ...LOWEST }, `${provider} ${label}`);
      }
    }
    for (const model of ["claude-opus-5", "claude-sonnet-5", "claude-haiku-5-5"]) {
      const extra = { ...ADAPTIVE, output_config: { effort: "none" } };
      const sent = await messagesRoute(t, provider, extra, { model });
      assert.deepEqual(reasoningFields(sent), { ...ADAPTIVE, ...LOWEST }, `${provider} ${model}`);
    }
  }
});

test("active thinking beside an effort opt-out keeps its format and its clear_thinking edit", async (t) => {
  const format = { type: "json_schema", schema: { type: "object", properties: {} } };
  for (const provider of NATIVE_PROVIDERS) {
    const sent = await messagesRoute(t, provider, {
      ...ADAPTIVE,
      output_config: { effort: "none", format },
      context_management: CLEAR_THINKING,
    });
    const expected = { ...ADAPTIVE, output_config: { effort: "low", format } };
    assert.deepEqual(reasoningFields(sent), expected, provider);
    assert.deepEqual(sent.context_management, CLEAR_THINKING, provider);
  }
});

// These models declare no effort levels, and only some of them accept the field.
test("a model without declared effort levels gets no effort for an opt-out", async (t) => {
  const enabled: Body = { thinking: { type: "enabled", budget_tokens: 2048 } };
  for (const provider of NATIVE_PROVIDERS) {
    for (const model of ["claude-haiku-4-5-20251001", "claude-sonnet-4-5-20250929"]) {
      const sent = await messagesRoute(
        t,
        provider,
        { ...enabled, output_config: { effort: "none" } },
        { model }
      );
      assert.deepEqual(reasoningFields(sent), enabled, `${provider} ${model}`);
    }
  }
});

// The executor removes any thinking object beside a forced tool when the token is a Claude OAuth
// one, the disabled object included, so the effort is what still limits the reasoning.
test("an effort opt-out beside a forced tool reaches a Claude OAuth account as effort low", async (t) => {
  const route = { credentials: CLAUDE_OAUTH };
  for (const model of [MODEL, "claude-opus-5", "claude-sonnet-5", "claude-haiku-5-5"]) {
    for (const tool_choice of [{ type: "any" }, FORCED_TOOL.tool_choice]) {
      for (const [label, optOut] of Object.entries(EFFORT_OPT_OUTS)) {
        const extra = { ...FORCED_TOOL, tool_choice, ...optOut };
        const sent = await messagesRoute(t, "claude", extra, { ...route, model });
        assert.deepEqual(reasoningFields(sent), LOWEST, `${model} ${label}`);
      }
    }
  }
});

test("a forced tool without an effort opt-out keeps its fields on a Claude OAuth account", async (t) => {
  const route = { credentials: CLAUDE_OAUTH, model: "claude-opus-5" };
  for (const extra of [{}, { output_config: { effort: "high" } }]) {
    const sent = await messagesRoute(t, "claude", { ...FORCED_TOOL, ...extra }, route);
    assert.deepEqual(reasoningFields(sent), extra, JSON.stringify(extra));
  }
  const disabled = await messagesRoute(t, "claude", { ...FORCED_TOOL, ...DISABLED }, route);
  assert.deepEqual(reasoningFields(disabled), {}, "disabled object alone");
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

// With a Claude OAuth token the executor adds a clear_thinking edit of its own for this header.
const ADAPTIVE_HEADER_OVER_OAUTH: RouteOptions = {
  headers: { "x-omniroute-thinking": "adaptive" },
  credentials: CLAUDE_OAUTH,
};

test("the adaptive header adds no clear_thinking edit to a request with thinking off", async (t) => {
  for (const off of [{ output_config: { effort: "none" } }, { effort: "off" }, DISABLED]) {
    const sent = await messagesRoute(t, "claude", off, ADAPTIVE_HEADER_OVER_OAUTH);
    assert.deepEqual(reasoningFields(sent), DISABLED, JSON.stringify(off));
    assert.equal("context_management" in sent, false, JSON.stringify(off));
  }
});

test("the adaptive header still pairs active thinking with a clear_thinking edit", async (t) => {
  for (const extra of [{}, { output_config: { effort: "high" } }]) {
    const sent = await messagesRoute(t, "claude", extra, ADAPTIVE_HEADER_OVER_OAUTH);
    assert.deepEqual(reasoningFields(sent), { ...ADAPTIVE, ...extra }, JSON.stringify(extra));
    assert.deepEqual(sent.context_management, CLEAR_THINKING, JSON.stringify(extra));
  }
  const own = { edits: [{ type: "clear_tool_uses_20250919" }] };
  const off = { ...DISABLED, context_management: own };
  const sent = await messagesRoute(t, "claude", off, ADAPTIVE_HEADER_OVER_OAUTH);
  assert.deepEqual(sent.context_management, own, "the client's own edits stay");
});

// The executor reads the two override headers for a Claude OAuth token and for a Claude Code client.
const OVERRIDE_CLIENTS: Record<string, RouteOptions> = {
  "OAuth token": { credentials: CLAUDE_OAUTH },
  "Claude Code client": { headers: { "x-app": "cli" } },
};

function withHeaders(client: RouteOptions, headers: Record<string, string>): RouteOptions {
  return { ...client, headers: { ...client.headers, ...headers } };
}

const THINKING_OFF_FORMS: Record<string, Body[]> = {
  "an effort opt-out": Object.values(EFFORT_OPT_OUTS),
  "the client's own disabled object": [DISABLED],
};

for (const [form, offs] of Object.entries(THINKING_OFF_FORMS)) {
  test(`the thinking off header keeps thinking disabled: ${form}`, async (t) => {
    for (const [name, client] of Object.entries(OVERRIDE_CLIENTS)) {
      const route = withHeaders(client, { "x-omniroute-thinking": "off" });
      for (const model of [MODEL, "claude-opus-5", "claude-haiku-5-5"]) {
        for (const off of offs) {
          const label = `${name} ${model} ${JSON.stringify(off)}`;
          const sent = await messagesRoute(t, "claude", off, { ...route, model });
          assert.deepEqual(reasoningFields(sent), DISABLED, label);
          assert.equal("context_management" in sent, false, label);
        }
      }
    }
  });

  test(`an xhigh or max effort header leaves as high while thinking is off: ${form}`, async (t) => {
    const expected: Body = { ...DISABLED, output_config: { effort: "high" } };
    for (const [name, client] of Object.entries(OVERRIDE_CLIENTS)) {
      for (const model of ["claude-opus-5", "claude-haiku-5-5"]) {
        for (const effort of ["xhigh", "max"]) {
          const route = withHeaders(client, { "x-omniroute-effort": effort });
          const both = withHeaders(route, { "x-omniroute-thinking": "off" });
          for (const off of offs) {
            const label = `${name} ${model} ${effort} ${JSON.stringify(off)}`;
            const sent = await messagesRoute(t, "claude", off, { ...route, model });
            assert.deepEqual(reasoningFields(sent), expected, label);
            const sentBoth = await messagesRoute(t, "claude", off, { ...both, model });
            assert.deepEqual(reasoningFields(sentBoth), expected, `${label}, both headers`);
          }
        }
      }
    }
  });
}

test("the thinking off header keeps effort low where disabled thinking cannot be sent", async (t) => {
  for (const [name, client] of Object.entries(OVERRIDE_CLIENTS)) {
    const route = withHeaders(client, { "x-omniroute-thinking": "off" });
    for (const [label, optOut] of Object.entries(EFFORT_OPT_OUTS)) {
      const forced = await messagesRoute(t, "claude", { ...FORCED_TOOL, ...optOut }, route);
      assert.deepEqual(reasoningFields(forced), LOWEST, `${name} ${label}, forced tool`);
      const always = await messagesRoute(t, "claude", optOut, {
        ...route,
        model: "claude-opus-5-5",
      });
      assert.deepEqual(reasoningFields(always), LOWEST, `${name} ${label}, always reasons`);
    }
  }
});

// These providers take the same executor path without a Claude account.
test("the thinking headers leave a disabled object alone on Claude Code compatible providers", async (t) => {
  const model = "claude-opus-5";
  for (const provider of ["agentrouter", "anthropic-compatible-cc-fixture"]) {
    const plain = await messagesRoute(t, provider, DISABLED, { model });
    assert.deepEqual(plain.thinking, DISABLED.thinking, provider);
    for (const value of ["off", "adaptive"]) {
      const headers = { "x-omniroute-thinking": value };
      const sent = await messagesRoute(t, provider, DISABLED, { model, headers });
      assert.deepEqual(reasoningFields(sent), reasoningFields(plain), `${provider} ${value}`);
      assert.equal("context_management" in sent, false, `${provider} ${value}`);
    }
  }
});

test("the override headers act as before on a request that does not turn reasoning off", async (t) => {
  const high: Body = { output_config: { effort: "high" } };
  const xhigh: Body = { output_config: { effort: "xhigh" } };
  const cases: Array<[Record<string, string>, Body, Body]> = [
    [{ "x-omniroute-thinking": "off" }, {}, {}],
    [{ "x-omniroute-thinking": "off" }, ADAPTIVE, {}],
    [{ "x-omniroute-thinking": "off" }, { ...ADAPTIVE, ...high }, high],
    [{ "x-omniroute-effort": "xhigh" }, {}, xhigh],
    [{ "x-omniroute-effort": "xhigh" }, ADAPTIVE, { ...ADAPTIVE, ...xhigh }],
    [{ "x-omniroute-effort": "xhigh" }, high, high],
  ];
  for (const [name, client] of Object.entries(OVERRIDE_CLIENTS)) {
    for (const [headers, extra, expected] of cases) {
      const route = { ...withHeaders(client, headers), model: "claude-opus-5" };
      const sent = await messagesRoute(t, "claude", extra, route);
      const label = `${name} ${JSON.stringify(headers)} ${JSON.stringify(extra)}`;
      assert.deepEqual(reasoningFields(sent), expected, label);
    }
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
