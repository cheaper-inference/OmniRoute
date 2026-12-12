import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { selectNativeClaudeEffort } from "../../open-sse/handlers/chatCore/claudeEffortVariant.ts";
import { computeRequestHash } from "../../open-sse/services/requestDedup.ts";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { addCustomModel } = await import("../../src/lib/db/models.ts");

const thinking = { type: "adaptive", display: "summarized", block_binding: "none" };
const format = {
  type: "json_schema",
  schema: { type: "object", properties: {}, additionalProperties: false },
};

async function capture(
  t: TestContext,
  provider: string,
  model: string,
  overrides: Record<string, unknown> = {},
  resolveModel = false,
  extraHeaders: Record<string, string> = {},
  unavailableModel?: string,
  credentials = provider === "claude" ? { accessToken: "test-token" } : { apiKey: "test-key" }
) {
  const body = {
    model: `${provider}/${model}`,
    max_tokens: 2048,
    stream: false,
    messages: [{ role: "user", content: "Reply with an empty JSON object." }],
    thinking,
    output_config: { format },
    ...overrides,
  };
  const sent: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (url: URL | string, init?: RequestInit) => {
    assert.match(new URL(url).pathname, /\/v1\/messages$/);
    const request = JSON.parse(String(init?.body));
    sent.push(request);
    if (request.model === unavailableModel) {
      return Response.json(
        {
          type: "error",
          error: { type: "not_found_error", message: `model: ${unavailableModel}` },
        },
        { status: 404 }
      );
    }
    return Response.json({
      id: "msg_test",
      type: "message",
      role: "assistant",
      model: sent.at(-1)?.model,
      content: [{ type: "text", text: "{}" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  });
  const modelInfo = resolveModel
    ? await getModelInfo(body.model)
    : { provider, model, extendedContext: false, resolvedThinkingEffort: undefined };
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo,
    credentials,
    clientRawRequest: {
      endpoint: "/v1/messages",
      body,
      headers: new Headers({
        "anthropic-beta": "thinking-binding-controls-2026-08-01",
        ...extraHeaders,
      }),
    },
  } as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.response.status, 200, await result.response.text());
  assert.equal(sent.length, unavailableModel ? 2 : 1);
  return { body: sent[0], fallback: sent[1], effort: modelInfo.resolvedThinkingEffort };
}

test.after(async () => {
  try {
    await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  } finally {
    resetDbInstance();
  }
});

test("native Claude sends the stripped base and requested effort with the original adaptive fields", async (t) => {
  const sent = await capture(t, "claude", "claude-sonnet-5-medium");
  assert.equal(sent.body.model, "claude-sonnet-5");
  assert.deepEqual(sent.body.thinking, thinking);
  assert.deepEqual(sent.body.output_config, { format, effort: "medium" });
  assert.equal(sent.body.reasoning_effort, undefined);
});

test("native Anthropic sends effort already resolved by the model registry", async (t) => {
  const sent = await capture(t, "anthropic", "claude-opus-4.8-xhigh", {}, true);
  assert.equal(sent.effort, "xhigh");
  assert.equal(sent.body.model, "claude-opus-4.8");
  assert.deepEqual(sent.body.thinking, thinking);
  assert.deepEqual(sent.body.output_config, { format, effort: "xhigh" });
  assert.equal(sent.body.reasoning_effort, undefined);
});

for (const [provider, model] of [
  ["claude", "claude-opus-4-8"],
  ["anthropic", "claude-opus-4.6"],
] as const) {
  test(`native ${provider} preserves registry-supported max on ${model}`, async (t) => {
    const sent = await capture(t, provider, `${model}-max`, {}, true);
    assert.equal(sent.effort, "max");
    assert.equal(sent.body.model, model);
    assert.deepEqual(sent.body.output_config, { format, effort: "max" });
  });
}

for (const [provider, model] of [
  ["claude", "claude-sonnet-5-high"],
  ["anthropic", "claude-opus-4.8-max"],
] as const) {
  test(`native ${provider} forwards the exact custom ID ${model} literally`, async (t) => {
    await addCustomModel(provider, model, "Synthetic literal tier");
    const sent = await capture(t, provider, model, {}, true);
    assert.equal(sent.effort, undefined);
    assert.equal(sent.body.model, model);
    assert.deepEqual(sent.body.output_config, { format });
  });
}

test("a native suffix preserves explicit output_config: null even with adaptive thinking", async (t) => {
  const sent = await capture(t, "claude", "claude-sonnet-5-low", { output_config: null });
  assert.equal(sent.body.output_config, null);
  assert.deepEqual(sent.body.thinking, thinking);
});

test("native Anthropic applies high effort to explicitly adaptive Claude 4.6", async (t) => {
  const sent = await capture(t, "anthropic", "claude-opus-4.6-high");
  assert.deepEqual(sent.body.output_config, { format, effort: "high" });
  assert.deepEqual(sent.body.thinking, thinking);
});

for (const [label, effort, expectedEffort] of [
  ["format only", undefined, "low"],
  ["with explicit effort", "high", "high"],
] as const) {
  test(`native Anthropic preserves hoisted system output_config (${label})`, async (t) => {
    const sent = await capture(
      t,
      "anthropic",
      "claude-opus-4.6-low",
      {
        output_config: undefined,
        messages: [
          { role: "system", content: [], output_config: { format, effort } },
          { role: "user", content: "Reply with an empty JSON object." },
        ],
      },
      false,
      { "x-app": "cli" }
    );
    assert.deepEqual(sent.body.output_config, { format, effort: expectedEffort });
    assert.deepEqual(sent.body.thinking, thinking);
  });
}

test("blank top-level effort does not shadow a native explicit effort", async (t) => {
  const sent = await capture(t, "anthropic", "claude-sonnet-5-low", {
    reasoning_effort: "",
    output_config: { format, effort: "high" },
  });
  assert.deepEqual(sent.body.output_config, { format, effort: "high" });
});

test("the native Claude header override still takes precedence over a suffix", async (t) => {
  const sent = await capture(t, "claude", "claude-sonnet-5-low", {}, false, {
    "x-app": "cli",
    "x-omniroute-effort": "medium",
  });
  assert.deepEqual(sent.body.output_config, { format, effort: "medium" });
});

test("Claude OAuth honors an effort override even without a CLI header", async (t) => {
  const sent = await capture(
    t,
    "claude",
    "claude-sonnet-5-low",
    {},
    false,
    { "x-omniroute-effort": "medium" },
    undefined,
    { accessToken: "sk-ant-oat-test" }
  );
  assert.deepEqual(sent.body.output_config, { format, effort: "medium" });
});

test("non-CLI Claude effort and thinking headers do not veto a suffix", async (t) => {
  const sent = await capture(t, "claude", "claude-sonnet-5-low", {}, true, {
    "x-omniroute-effort": "medium",
    "x-omniroute-thinking": "off",
  });
  assert.deepEqual(sent.body.output_config, { format, effort: "low" });
  assert.deepEqual(sent.body.thinking, thinking);
});

for (const [label, requestedThinking] of [
  ["omitted", undefined],
  ["null", null],
  ["invalid", [thinking]],
  ["adaptive with a manual budget", { type: "adaptive", budget_tokens: 1024 }],
  ["manual", { type: "enabled", budget_tokens: 1024 }],
  ["disabled", { type: "disabled" }],
] as const) {
  test(`effort suffix does not change ${label} thinking on a model that accepts manual budgets`, async (t) => {
    const sent = await capture(t, "anthropic", "claude-opus-4.6-high", {
      thinking: requestedThinking,
    });
    assert.deepEqual(sent.body.output_config, { format });
    assert.deepEqual(sent.body.thinking, requestedThinking);
  });
}

for (const model of [
  "claude-sonnet-4-6-xhigh",
  "claude-sonnet-5-5-max",
  "claude-opus-4-8-unregistered-max",
  "claude-opus-4-5-20251101-high",
  "claude-unregistered-high",
  "claude-sonnet-5-unregistered-high",
]) {
  test(`native Claude does not inject a non-advertised effort for ${model}`, async (t) => {
    const sent = await capture(t, "claude", model);
    assert.deepEqual(sent.body.output_config, { format });
    assert.deepEqual(sent.body.thinking, thinking);
  });
}

test("the selected Claude effort is not sent to a different fallback model", async (t) => {
  const sent = await capture(
    t,
    "claude",
    "claude-sonnet-5-xhigh",
    {},
    true,
    { "x-omniroute-allow-cross-version-fallback": "true" },
    "claude-sonnet-5"
  );
  assert.equal(sent.body.model, "claude-sonnet-5");
  assert.deepEqual(sent.body.output_config, { format, effort: "xhigh" });
  assert.equal(sent.fallback.model, "claude-sonnet-4-6");
  assert.deepEqual(sent.fallback.output_config, { format });
});

test("native Claude selections that change wire effort do not deduplicate together", () => {
  const provider = "claude";
  const model = "claude-sonnet-5";
  const body = { model: `${provider}/${model}`, messages: [], thinking };
  const hash = (effort: string) => {
    const nativeClaudeEffort = selectNativeClaudeEffort({
      provider,
      model,
      effort,
      body,
      translatedBody: body,
    });
    assert.deepEqual(nativeClaudeEffort, { model, effort });
    return computeRequestHash(body, "tenant", { nativeClaudeEffort });
  };
  assert.notEqual(hash("low"), hash("high"));
  assert.notEqual(hash("high"), computeRequestHash(body, "tenant", {}));
});
