// #19862: the Claude-to-Claude translation (translateRequest from a Claude body to a Claude target
// with the routed provider, as the follow-up legs of the server-side tool loop call it). In operator
// AUTO mode a reasoning_effort opt-out (none or off) reaches a provider in
// config/thinkingDisabledProviders.ts in the same form as on the Chat route:
// `thinking: {type: "disabled"}`, or no thinking field for a model that rejects disabled, and never
// as a reasoning_effort field.
// The /v1/messages route handler does not use this translation for a Claude-format provider:
// chatCore sends the client's body through handlers/chatCore/claudePassthroughBody.ts, with no
// thinking-budget mode. The last tests pin that the opt-out leaves that route as disabled thinking
// too, in every mode.
import { test, before, after, type TestContext } from "node:test";
import assert from "node:assert/strict";

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { applyNoThinkingAlias } = await import("../../open-sse/utils/noThinkingAlias.ts");
const { normalizeReasoningRequest } =
  await import("../../src/shared/reasoning/effortStandardization.ts");
const { captureDeferredClientRawBody } = await import("../../src/sse/handlers/chatAdmission.ts");
const { setThinkingBudgetConfig } = await import("../../open-sse/services/thinkingBudget.ts");
const { sanitizeReasoningEffortForProvider } =
  await import("../../open-sse/executors/base/reasoningEffort.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

type Body = Record<string, unknown>;

const REASONING_FIELDS = ["thinking", "output_config", "reasoning_effort", "reasoning"];
const CLAUDE_TOOLS = [{ name: "lookup", input_schema: { type: "object", properties: {} } }];
const CHAT_TOOLS = [
  {
    type: "function",
    function: { name: "lookup", parameters: { type: "object", properties: {} } },
  },
];
const MESSAGES_TOOL_VARIANTS: Record<string, Body> = {
  "no tools": {},
  "forced tool": { tools: CLAUDE_TOOLS, tool_choice: { type: "tool", name: "lookup" } },
};
const CHAT_TOOL_VARIANTS: Record<string, Body> = {
  "no tools": {},
  "forced tool": {
    tools: CHAT_TOOLS,
    tool_choice: { type: "function", function: { name: "lookup" } },
  },
};

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  setThinkingBudgetConfig({ mode: "passthrough" });
  coreDb.resetDbInstance();
});

async function withAutoMode(run: () => Promise<void>) {
  setThinkingBudgetConfig({ mode: "auto" });
  try {
    await run();
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
}

// The Claude-to-Claude translation (Claude source) or the Chat route (OpenAI source) to a
// Claude-format target: alias, reasoning fold, translateRequest with the routed provider,
// prepareUpstreamBody and the executor's last effort sanitizer. This is not the /v1/messages route
// handler, which sends a Claude body to a Claude-format provider through the passthrough body.
async function send(provider: string, model: string, client: Body, messagesRoute: boolean) {
  const body = structuredClone(client);
  const deferred = captureDeferredClientRawBody(body);
  applyNoThinkingAlias(body, { claudeFormat: messagesRoute });
  const routed = normalizeReasoningRequest(body);
  const clientBody = deferred.withClientBody((value: Body) => structuredClone(value));
  const translatedBody = await translateRequest(
    messagesRoute ? FORMATS.CLAUDE : FORMATS.OPENAI,
    FORMATS.CLAUDE,
    model,
    structuredClone({ ...routed, model }),
    false,
    null,
    provider
  );
  const prepared = await prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    rawBody: routed,
    clientRawRequest: { body: clientBody, headers: new Headers() },
  });
  return sanitizeReasoningEffortForProvider(
    structuredClone(prepared),
    provider,
    model,
    null
  ) as Body;
}

const request = (provider: string, model: string, extra: Body): Body => ({
  model: `${provider}/${model}`,
  messages: [{ role: "user", content: "Hello" }],
  max_tokens: 4000,
  ...extra,
});

function reasoningFields(body: Body): Body {
  const picked: Body = {};
  for (const field of REASONING_FIELDS) if (field in body) picked[field] = body[field];
  return picked;
}

const LISTED_TARGETS: Array<[string, string, Body]> = [
  ["anthropic", "claude-sonnet-4-6", { thinking: { type: "disabled" } }],
  ["claude", "claude-sonnet-4-6", { thinking: { type: "disabled" } }],
  // normalizeThinkingForModel() drops disabled for a model that rejects it.
  ["anthropic", "claude-sonnet-5-5", {}],
];

test("AUTO: the Claude-to-Claude translation sends a reasoning_effort opt-out to a listed provider as on the Chat route", async () => {
  await withAutoMode(async () => {
    for (const [provider, model, expected] of LISTED_TARGETS) {
      for (const effort of ["none", "off"]) {
        for (const toolLabel of Object.keys(MESSAGES_TOOL_VARIANTS)) {
          const label = `${provider} ${model} ${effort} ${toolLabel}`;
          const messages = await send(
            provider,
            model,
            request(provider, model, {
              reasoning_effort: effort,
              ...MESSAGES_TOOL_VARIANTS[toolLabel],
            }),
            true
          );
          const chat = await send(
            provider,
            model,
            request(provider, model, {
              reasoning_effort: effort,
              ...CHAT_TOOL_VARIANTS[toolLabel],
            }),
            false
          );
          assert.deepEqual(reasoningFields(messages), expected, label);
          assert.deepEqual(reasoningFields(messages), reasoningFields(chat), `${label} vs Chat`);
          assert.equal(messages.reasoning_effort, undefined, label);
        }
      }
    }
  });
});

test("AUTO: in the Claude-to-Claude translation a reasoning_effort opt-out gives the body of a disabled thinking object", async () => {
  await withAutoMode(async () => {
    for (const provider of ["anthropic", "claude"]) {
      for (const tools of Object.values(MESSAGES_TOOL_VARIANTS)) {
        const build = (extra: Body) =>
          send(
            provider,
            "claude-sonnet-4-6",
            request(provider, "claude-sonnet-4-6", { ...tools, ...extra }),
            true
          );
        const disabled = await build({ thinking: { type: "disabled" } });
        for (const effort of ["none", "off"]) {
          assert.deepEqual(
            await build({ reasoning_effort: effort }),
            disabled,
            `${provider} ${effort}`
          );
        }
      }
    }
    assert.deepEqual(
      await send(
        "anthropic",
        "claude-sonnet-4-6",
        request("anthropic", "claude-sonnet-4-6", { reasoning_effort: "none" }),
        true
      ),
      {
        model: "claude-sonnet-4-6",
        max_tokens: 4000,
        messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
        thinking: { type: "disabled" },
      }
    );
  });
});

test("AUTO: the Claude-to-Claude translation keeps a disabled thinking object for a listed provider", async () => {
  await withAutoMode(async () => {
    for (const provider of ["anthropic", "claude"]) {
      const body = await send(
        provider,
        "claude-sonnet-4-6",
        request(provider, "claude-sonnet-4-6", { thinking: { type: "disabled" } }),
        true
      );
      assert.deepEqual(reasoningFields(body), { thinking: { type: "disabled" } }, provider);
    }
  });
});

test("AUTO: the Claude-to-Claude translation sends a provider outside the list no reasoning field for a reasoning_effort opt-out", async () => {
  await withAutoMode(async () => {
    const provider = "agentrouter";
    const model = "claude-sonnet-4-6";
    for (const tools of Object.values(MESSAGES_TOOL_VARIANTS)) {
      const plain = await send(provider, model, request(provider, model, tools), true);
      for (const effort of ["none", "off"]) {
        assert.deepEqual(
          await send(
            provider,
            model,
            request(provider, model, { ...tools, reasoning_effort: effort }),
            true
          ),
          plain,
          effort
        );
      }
    }
  });
});

// The /v1/messages route handler: chatCore with the route's endpoint and a simulated upstream. A
// Claude body for anthropic goes through the passthrough body, with no thinking-budget mode. An
// effort opt-out leaves it as the body of a client that sent the disabled thinking object, never
// as an effort that the executor's clamp raises to low.
async function messagesRouteBody(t: TestContext, extra: Body): Promise<Body> {
  const sent: Body[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    sent.push(JSON.parse(String(init.body)) as Body);
    return Response.json(
      { error: { type: "invalid_request_error", message: "stop" } },
      { status: 400 }
    );
  });
  const body = {
    model: "claude-sonnet-4-6",
    max_tokens: 4000,
    stream: false,
    messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
    ...extra,
  };
  try {
    await handleChatCore({
      body: structuredClone(body),
      credentials: { apiKey: "fixture-key", providerSpecificData: {} },
      modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
      clientRawRequest: {
        endpoint: "/v1/messages",
        headers: new Headers({ "content-type": "application/json" }),
        body: structuredClone(body),
      },
      userAgent: "fixture/1.0",
      log: { debug() {}, info() {}, warn() {}, error() {} },
    } as Parameters<typeof handleChatCore>[0]);
  } finally {
    t.mock.restoreAll();
  }
  assert.equal(sent.length, 1);
  return sent[0];
}

for (const mode of ["auto", "passthrough"]) {
  test(`${mode}: the /v1/messages passthrough body to anthropic carries an effort opt-out as disabled thinking`, async (t) => {
    setThinkingBudgetConfig({ mode });
    try {
      const disabled = await messagesRouteBody(t, { thinking: { type: "disabled" } });
      assert.deepEqual(reasoningFields(disabled), { thinking: { type: "disabled" } });
      for (const effort of ["none", "off"]) {
        const sent = await messagesRouteBody(t, { reasoning_effort: effort });
        assert.deepEqual(reasoningFields(sent), { thinking: { type: "disabled" } }, effort);
        assert.deepEqual(sent, disabled, effort);
      }
    } finally {
      setThinkingBudgetConfig({ mode: "passthrough" });
    }
  });
}
