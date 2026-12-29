// #19862: in operator AUTO mode a provider in config/thinkingDisabledProviders.ts gets the client's
// effort opt-out back after the strip. On a target that is not Claude it goes out as none, the
// value services/deepseekThinking.ts reads as thinking off: an "off" there kept DeepSeek V4
// thinking on (and dropped a forced tool choice), and on the Responses lane it asked for a
// reasoning summary. A call that names no routed provider keeps the client's value.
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
const { applyThinkingBudget, setThinkingBudgetConfig } =
  await import("../../open-sse/services/thinkingBudget.ts");
const { sanitizeReasoningEffortForProvider } =
  await import("../../open-sse/executors/base/reasoningEffort.ts");

type Body = Record<string, unknown>;

const MESSAGES = [{ role: "user", content: "Hello" }];
const FORCED_TOOL: Body = {
  tools: [
    {
      type: "function",
      function: { name: "lookup", parameters: { type: "object", properties: {} } },
    },
  ],
  tool_choice: { type: "function", function: { name: "lookup" } },
};

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  setThinkingBudgetConfig({ mode: "passthrough" });
  coreDb.resetDbInstance();
});

// The Chat route (src/sse/handlers/chat.ts): alias, reasoning fold, translateRequest with the
// routed provider, prepareUpstreamBody and the executor's last effort sanitizer.
async function send(provider: string, target: string, model: string, extra: Body): Promise<Body> {
  const body: Body = {
    model: `${provider}/${model}`,
    messages: MESSAGES,
    max_tokens: 4000,
    ...extra,
  };
  const deferred = captureDeferredClientRawBody(body);
  applyNoThinkingAlias(body, { claudeFormat: false });
  const routed = normalizeReasoningRequest(body);
  const clientBody = deferred.withClientBody((value: Body) => structuredClone(value));
  const translatedBody = await translateRequest(
    FORMATS.OPENAI,
    target,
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
    targetFormat: target,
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

async function withAutoMode(run: () => Promise<void>) {
  setThinkingBudgetConfig({ mode: "auto" });
  try {
    await run();
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
}

const TARGETS: Array<[string, string, string]> = [
  ["deepseek", FORMATS.OPENAI, "deepseek-v4-pro"],
  ["deepseek", FORMATS.OPENAI_RESPONSES, "deepseek-v4-pro"],
  ["xiaomi-mimo", FORMATS.OPENAI, "mimo-v2.5-pro"],
  ["kimi-coding", FORMATS.OPENAI_RESPONSES, "kimi-for-coding"],
  ["kimi-coding-apikey", FORMATS.OPENAI_RESPONSES, "kimi-for-coding"],
  ["anthropic", FORMATS.CLAUDE, "claude-sonnet-4-6"],
];

test("AUTO: an off opt-out leaves like none for every provider in the list", async () => {
  await withAutoMode(async () => {
    for (const [provider, target, model] of TARGETS) {
      for (const tool of [{}, FORCED_TOOL]) {
        const none = await send(provider, target, model, { ...tool, reasoning_effort: "none" });
        for (const off of [
          { reasoning_effort: "off" },
          { reasoning_effort: "OFF" },
          { reasoning: { effort: "off" } },
        ]) {
          const label = `${provider} ${target} ${JSON.stringify(off)} tool=${"tools" in tool}`;
          assert.deepEqual(await send(provider, target, model, { ...tool, ...off }), none, label);
        }
      }
    }
  });
});

test("AUTO: DeepSeek gets reasoning_effort none and keeps a forced tool choice for off", async () => {
  await withAutoMode(async () => {
    const body = await send("deepseek", FORMATS.OPENAI, "deepseek-v4-pro", {
      ...FORCED_TOOL,
      reasoning_effort: "off",
    });
    assert.equal(body.reasoning_effort, "none");
    assert.deepEqual(body.tool_choice, { type: "function", function: { name: "lookup" } });
  });
});

test("AUTO: the Responses lane gets effort none and no reasoning summary for off", async () => {
  await withAutoMode(async () => {
    const body = await send("kimi-coding", FORMATS.OPENAI_RESPONSES, "kimi-for-coding", {
      reasoning_effort: "off",
    });
    assert.deepEqual(body.reasoning, { effort: "none" });
    assert.equal(Object.hasOwn(body, "include"), false);
  });
});

test("AUTO: a call with no routed provider keeps the client's off", async () => {
  await withAutoMode(async () => {
    const result = applyThinkingBudget({ model: "x", reasoning_effort: "off" }) as Body;
    assert.equal(result.reasoning_effort, "off");
  });
});
