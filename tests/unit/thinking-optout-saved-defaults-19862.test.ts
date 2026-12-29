// #19862: a saved model default of thinking "disabled" still reaches a provider outside
// config/thinkingDisabledProviders.ts when the Chat no-think/ alias carried the effort opt-out,
// as on the release branch. The opt-out gate drops only a disabled the translation produced.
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

type Body = Record<string, unknown>;

const MODEL = "claude-sonnet-4-6";
const OUTSIDE = "anthropic-compatible-test";

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  setThinkingBudgetConfig({ mode: "passthrough" });
  coreDb.resetDbInstance();
});

// The Chat route (src/sse/handlers/chat.ts) with the routed model's saved request defaults.
async function sendChat(provider: string, client: Body, savedThinking?: string): Promise<Body> {
  const body = structuredClone(client);
  const deferred = captureDeferredClientRawBody(body);
  applyNoThinkingAlias(body, { claudeFormat: false });
  const routed = normalizeReasoningRequest(body);
  const clientBody = deferred.withClientBody((value: Body) => structuredClone(value));
  const translatedBody = await translateRequest(
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    MODEL,
    structuredClone({ ...routed, model: MODEL }),
    false,
    null,
    provider
  );
  const prepared = await prepareUpstreamBody({
    translatedBody,
    modelToCall: MODEL,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: MODEL,
    rawBody: routed,
    clientRawRequest: { body: clientBody, headers: new Headers() },
    modelRequestDefaultsById: savedThinking
      ? new Map([[MODEL, { thinking: savedThinking }]])
      : undefined,
  });
  return sanitizeReasoningEffortForProvider(structuredClone(prepared), provider, MODEL, null);
}

const chat = (provider: string, alias: boolean, extra: Body = {}): Body => ({
  model: `${alias ? "no-think/" : ""}${provider}/${MODEL}`,
  messages: [{ role: "user", content: "Hello" }],
  max_tokens: 4000,
  ...extra,
});

for (const mode of ["auto", "passthrough", "adaptive"]) {
  test(`${mode}: a saved disabled default reaches an unverified provider under the no-think/ alias`, async () => {
    setThinkingBudgetConfig({ mode });
    try {
      const body = await sendChat(OUTSIDE, chat(OUTSIDE, true), "disabled");
      assert.deepEqual(body, {
        model: MODEL,
        max_tokens: 4000,
        stream: false,
        messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
        thinking: { type: "disabled" },
      });
    } finally {
      setThinkingBudgetConfig({ mode: "passthrough" });
    }
  });
}

test("the no-think/ alias with no saved default still sends no thinking field to an unverified provider", async () => {
  setThinkingBudgetConfig({ mode: "auto" });
  try {
    const body = await sendChat(OUTSIDE, chat(OUTSIDE, true));
    assert.equal(body.thinking, undefined);
    assert.equal(body.reasoning_effort, undefined);
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
});

test("a client effort opt-out keeps the saved default out, so an unverified provider gets no thinking field", async () => {
  const body = await sendChat(
    OUTSIDE,
    chat(OUTSIDE, false, { reasoning_effort: "none" }),
    "disabled"
  );
  assert.equal(body.thinking, undefined);
});

test("a verified provider keeps the saved disabled default under the no-think/ alias", async () => {
  const body = await sendChat("anthropic", chat("anthropic", true), "disabled");
  assert.deepEqual(body.thinking, { type: "disabled" });
});
