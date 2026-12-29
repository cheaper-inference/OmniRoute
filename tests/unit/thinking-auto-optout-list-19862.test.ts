// #19862: in operator AUTO mode the reasoning opt-out (none, off or a disabled thinking object)
// survives the strip only for a routed provider in config/thinkingDisabledProviders.ts. Every
// other provider gets the plain AUTO strip, as before: its body is the one the same request
// produces with no reasoning field at all, in every target format and on the executors that
// translate after chatCore (Zed hosted and GLM on its Anthropic transport).
import { test, before, after } from "node:test";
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
const { GlmExecutor } = await import("../../open-sse/executors/glm.ts");
const { ZedHostedExecutor } = await import("../../open-sse/executors/zed-hosted.ts");
const { clearZedCaches } = await import("../../open-sse/shared/zedAuth.ts");

type Body = Record<string, unknown>;

const CLAUDE_MODEL = "claude-sonnet-4-6";
const MESSAGES = [{ role: "user", content: "Hello" }];
const CHAT_TOOLS = [
  {
    type: "function",
    function: { name: "lookup", parameters: { type: "object", properties: {} } },
  },
];
const RESPONSES_TOOLS = [
  { type: "function", name: "lookup", parameters: { type: "object", properties: {} } },
];
const CHAT_TOOL_VARIANTS: Record<string, Body> = {
  "no tools": {},
  tools: { tools: CHAT_TOOLS },
  "forced tool": {
    tools: CHAT_TOOLS,
    tool_choice: { type: "function", function: { name: "lookup" } },
  },
};
const CHAT_OPT_OUTS: Body[] = [
  { reasoning_effort: "none" },
  { reasoning_effort: "off" },
  { thinking: { type: "disabled" } },
  { thinking: { type: "disabled" }, reasoning_effort: "none" },
  { thinking: { type: "enabled", budget_tokens: 2048 }, reasoning_effort: "none" },
];
const RESPONSES_OPT_OUTS: Body[] = [
  { reasoning: { effort: "none", summary: "auto" } },
  { reasoning: { effort: "off", summary: "auto" } },
];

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

// The Chat route (src/sse/handlers/chat.ts): alias, reasoning fold, translateRequest with the
// routed provider, prepareUpstreamBody and the executor's last effort sanitizer.
async function send(
  provider: string,
  sourceFormat: string,
  targetFormat: string,
  model: string,
  client: Body,
  claudeRoute = false
): Promise<Body> {
  const body = structuredClone(client);
  const deferred = captureDeferredClientRawBody(body);
  applyNoThinkingAlias(body, { claudeFormat: claudeRoute });
  const routed = normalizeReasoningRequest(body);
  const clientBody = deferred.withClientBody((value: Body) => structuredClone(value));
  const translatedBody = await translateRequest(
    sourceFormat,
    targetFormat,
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
    targetFormat,
    credentials: null,
    originModel: model,
    rawBody: routed,
    clientRawRequest: { body: clientBody, headers: new Headers() },
  });
  return sanitizeReasoningEffortForProvider(structuredClone(prepared), provider, model, null);
}

const chat = (extra: Body): Body => ({ messages: MESSAGES, max_tokens: 4000, ...extra });
const responses = (extra: Body): Body => ({
  input: MESSAGES,
  max_output_tokens: 4000,
  ...extra,
});

function jsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// The provider_request the Zed executor posts to cloud.zed.dev/completions (fetch is simulated).
async function zedProviderRequest(body: Body): Promise<Body> {
  clearZedCaches();
  const originalFetch = globalThis.fetch;
  let sent: Body | null = null;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("/client/llm_tokens")) return jsonResponse({ token: "llm-token-abc" });
    if (url.endsWith("/models")) {
      return jsonResponse({ models: [{ id: CLAUDE_MODEL, provider: "anthropic" }] });
    }
    if (url.endsWith("/completions")) {
      sent = JSON.parse(String(init?.body)) as Body;
      return new Response("stop here", { status: 400 });
    }
    throw new Error(`Unexpected fetch: ${url}`);
  }) as typeof fetch;
  try {
    await new ZedHostedExecutor().execute({
      model: CLAUDE_MODEL,
      body,
      stream: true,
      credentials: {
        accessToken: "plaintext-access-token",
        providerSpecificData: { userId: "u1", organizationId: "org-1" },
      },
    } as Parameters<ZedHostedExecutor["execute"]>[0]);
  } finally {
    globalThis.fetch = originalFetch;
    clearZedCaches();
  }
  assert.ok(sent, "the executor posted a completion request");
  return (sent as Body).provider_request as Body;
}

async function assertSameAsNoReasoning(
  label: string,
  build: (extra: Body) => Promise<Body>,
  optOuts: Body[],
  toolVariants: Record<string, Body>
) {
  for (const [toolLabel, tools] of Object.entries(toolVariants)) {
    const expected = await build({ ...tools });
    for (const optOut of optOuts) {
      const actual = await build({ ...optOut, ...tools });
      assert.deepEqual(actual, expected, `${label} ${toolLabel} ${JSON.stringify(optOut)}`);
    }
  }
}

test("AUTO: a Claude-format provider outside the list gets the body of a request with no reasoning", async () => {
  await withAutoMode(async () => {
    for (const provider of ["agentrouter", "cheaperinference"]) {
      await assertSameAsNoReasoning(
        provider,
        (extra) => send(provider, FORMATS.OPENAI, FORMATS.CLAUDE, CLAUDE_MODEL, chat(extra)),
        CHAT_OPT_OUTS,
        CHAT_TOOL_VARIANTS
      );
    }
  });
});

test("AUTO: an OpenAI-format provider outside the list gets the body of a request with no reasoning", async () => {
  await withAutoMode(async () => {
    await assertSameAsNoReasoning(
      "openai-compatible-probe",
      (extra) =>
        send("openai-compatible-probe", FORMATS.OPENAI, FORMATS.OPENAI, "gpt-5", chat(extra)),
      CHAT_OPT_OUTS,
      CHAT_TOOL_VARIANTS
    );
    await assertSameAsNoReasoning(
      "openai-compatible-probe from Responses",
      (extra) =>
        send(
          "openai-compatible-probe",
          FORMATS.OPENAI_RESPONSES,
          FORMATS.OPENAI,
          "gpt-5",
          responses(extra)
        ),
      RESPONSES_OPT_OUTS,
      { "no tools": {}, tools: { tools: RESPONSES_TOOLS } }
    );
  });
});

test("AUTO: a Responses-format provider outside the list gets the body of a request with no reasoning", async () => {
  await withAutoMode(async () => {
    await assertSameAsNoReasoning(
      "openai from Chat",
      (extra) => send("openai", FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, "gpt-5", chat(extra)),
      CHAT_OPT_OUTS,
      CHAT_TOOL_VARIANTS
    );
    await assertSameAsNoReasoning(
      "codex from Responses",
      (extra) =>
        send(
          "codex",
          FORMATS.OPENAI_RESPONSES,
          FORMATS.OPENAI_RESPONSES,
          "gpt-5.1-codex",
          responses(extra)
        ),
      RESPONSES_OPT_OUTS,
      { "no tools": {}, tools: { tools: RESPONSES_TOOLS } }
    );
  });
});

test("AUTO: a disabled thinking object on /v1/messages does not reach a provider outside the list", async () => {
  await withAutoMode(async () => {
    const build = (extra: Body) =>
      send("agentrouter", FORMATS.CLAUDE, FORMATS.CLAUDE, CLAUDE_MODEL, chat(extra), true);
    assert.deepEqual(await build({ thinking: { type: "disabled" } }), await build({}));
  });
});

test("AUTO: Zed hosted and GLM's Anthropic transport get the body of a request with no reasoning", async () => {
  await withAutoMode(async () => {
    await assertSameAsNoReasoning(
      "zed-hosted",
      async (extra) =>
        zedProviderRequest(
          await send("zed-hosted", FORMATS.OPENAI, FORMATS.OPENAI, CLAUDE_MODEL, chat(extra))
        ),
      CHAT_OPT_OUTS,
      CHAT_TOOL_VARIANTS
    );
    await assertSameAsNoReasoning(
      "glm anthropic transport",
      async (extra) =>
        new GlmExecutor("glm").transformForTransport(
          "glm-4.6",
          await send("glm", FORMATS.OPENAI, FORMATS.OPENAI, "glm-4.6", chat(extra)),
          true,
          { apiKey: "glm-key" },
          "anthropic"
        ) as Body,
      CHAT_OPT_OUTS,
      CHAT_TOOL_VARIANTS
    );
  });
});

test("AUTO: a provider in the list still receives the opt-out", async () => {
  await withAutoMode(async () => {
    for (const provider of ["anthropic", "claude"]) {
      for (const [toolLabel, tools] of Object.entries(CHAT_TOOL_VARIANTS)) {
        for (const optOut of CHAT_OPT_OUTS) {
          const prepared = await send(
            provider,
            FORMATS.OPENAI,
            FORMATS.CLAUDE,
            CLAUDE_MODEL,
            chat({ ...optOut, ...tools })
          );
          assert.deepEqual(
            prepared.thinking,
            { type: "disabled" },
            `${provider} ${toolLabel} ${JSON.stringify(optOut)}`
          );
        }
      }
    }
    const messages = await send(
      "anthropic",
      FORMATS.CLAUDE,
      FORMATS.CLAUDE,
      CLAUDE_MODEL,
      chat({ thinking: { type: "disabled" } }),
      true
    );
    assert.deepEqual(messages.thinking, { type: "disabled" }, "anthropic /v1/messages");
    for (const effort of ["none", "off"]) {
      const prepared = await send(
        "deepseek",
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        "deepseek-chat",
        chat({ reasoning_effort: effort })
      );
      assert.equal(prepared.reasoning_effort, "none", `deepseek ${effort}`);
    }
  });
});

// Default mode: Zed hosted translates to Claude with no routed provider, after chatCore. A forced
// tool drops the client's own disabled thinking object there, as before, because Zed hosted is not
// in the list; without a forced tool that object still reaches Zed as it came.
test("default mode: a forced tool drops the client's disabled thinking on Zed hosted", async () => {
  const forcedChoices: Body[] = [
    { tool_choice: { type: "function", function: { name: "lookup" } } },
    { tool_choice: "required" },
  ];
  for (const forced of forcedChoices) {
    for (const extra of [{}, { temperature: 0.5 }, { reasoning_effort: "none" }]) {
      const build = async (thinking: Body) =>
        zedProviderRequest(
          await send(
            "zed-hosted",
            FORMATS.OPENAI,
            FORMATS.OPENAI,
            CLAUDE_MODEL,
            chat({ tools: CHAT_TOOLS, ...forced, ...extra, ...thinking })
          )
        );
      const label = JSON.stringify({ forced, extra });
      assert.deepEqual(await build({ thinking: { type: "disabled" } }), await build({}), label);
    }
  }
  for (const tools of [{}, { tools: CHAT_TOOLS }]) {
    const prepared = await zedProviderRequest(
      await send(
        "zed-hosted",
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        CLAUDE_MODEL,
        chat({ ...tools, thinking: { type: "disabled" } })
      )
    );
    assert.deepEqual(prepared.thinking, { type: "disabled" }, JSON.stringify(tools));
  }
});
