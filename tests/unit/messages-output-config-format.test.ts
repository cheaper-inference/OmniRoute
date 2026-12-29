import assert from "node:assert/strict";
import test from "node:test";

import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { detectFormatFromEndpoint } from "../../open-sse/services/provider.ts";
import {
  getThinkingBudgetConfig,
  setThinkingBudgetConfig,
} from "../../open-sse/services/thinkingBudget.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";

const endpoint = "/v1/messages";
const schema = {
  type: "object",
  properties: { status: { type: "string", const: "ready" } },
  required: ["status"],
  additionalProperties: false,
};
const format = { type: "json_schema", schema };
const geminiSchema = {
  type: "object",
  properties: { status: { type: "string", enum: ["ready"] } },
  required: ["status"],
};

test.after(async () => {
  await waitForCallLogSaves(5_000);
  resetDbInstance();
});

function messagesBody(model: string, stream: boolean, fields: Record<string, unknown>) {
  return {
    model,
    max_tokens: 256,
    messages: [{ role: "user", content: "Report the status." }],
    stream,
    ...structuredClone(fields),
  };
}

function translateMessages(
  provider: string,
  model: string,
  stream: boolean,
  fields: Record<string, unknown>
) {
  const body = messagesBody(model, stream, fields);
  const sourceFormat = detectFormatFromEndpoint(body, endpoint);
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider,
    resolvedModel: model,
    sourceFormat,
    apiFormat: undefined,
    customModelTargetFormat: undefined,
    providerSpecificData: undefined,
  });
  return translateRequest(sourceFormat, targetFormat, model, body, stream, null, provider);
}

for (const stream of [false, true]) {
  for (const [field, fields] of [
    ["output_config.format", { output_config: { format, effort: "medium" } }],
    ["output_format", { output_format: format, output_config: { effort: "medium" } }],
  ] as const) {
    test(`/v1/messages maps ${field} to OpenAI Chat (stream=${stream})`, () => {
      const translated = translateMessages(
        "openai-compatible-chat-structured-output",
        "gpt-5.4-nano",
        stream,
        fields
      );
      assert.equal(translated.reasoning_effort, "medium");
      assert.deepEqual(translated.response_format, {
        type: "json_schema",
        json_schema: { name: "structured_output", schema, strict: true },
      });
    });

    test(`/v1/messages maps ${field} to Gemini (stream=${stream})`, () => {
      const translated = translateMessages("gemini", "gemini-3.1-flash-lite", stream, fields);
      assert.equal(translated.generationConfig.responseMimeType, "application/json");
      assert.deepEqual(translated.generationConfig.responseSchema, geminiSchema);
    });
  }
}

test("/v1/messages prefers output_config.format over the legacy alias on a Responses route", () => {
  const translated = translateMessages(
    "openai-compatible-responses-structured-output",
    "gpt-5.4-nano",
    false,
    {
      output_config: { format },
      output_format: { type: "json_schema", schema: { type: "object", properties: {} } },
    }
  );
  assert.deepEqual(translated.text?.format, {
    type: "json_schema",
    name: "structured_output",
    schema,
    strict: true,
  });
});

test("/v1/messages sends a schema with optional properties to OpenAI Chat non-strict", () => {
  const optionalSchema = {
    type: "object",
    properties: { status: { type: "string" }, note: { type: "string" } },
    required: ["status"],
    additionalProperties: false,
  };
  const translated = translateMessages(
    "openai-compatible-chat-structured-output",
    "gpt-5.4-nano",
    false,
    { output_config: { format: { type: "json_schema", schema: optionalSchema } } }
  );
  assert.deepEqual(translated.response_format, {
    type: "json_schema",
    json_schema: { name: "structured_output", schema: optionalSchema, strict: false },
  });
});

const haiku = "claude-haiku-4-5-20251001";
const sonnet = "claude-sonnet-4-6";
const claudeCode = "claude-code/2.1.154";

for (const [name, provider, userAgent, model, fields, mode] of [
  ["Claude OAuth", "claude", "unit-test", haiku, { output_config: { format } }],
  ["Claude Code on Haiku 4.5", "claude", claudeCode, haiku, { output_config: { format } }],
  ["Anthropic API key", "anthropic", "unit-test", haiku, { output_format: format }],
  [
    "Cheaper Inference on Haiku 4.5",
    "cheaperinference",
    "unit-test",
    "claude-haiku-4.5",
    { output_config: { format } },
  ],
  [
    "Cheaper Inference with the legacy output_format",
    "cheaperinference",
    "unit-test",
    "claude-haiku-4.5",
    { output_format: format },
  ],
  [
    "Claude Code with automatic thinking",
    "claude",
    claudeCode,
    sonnet,
    { output_config: { format, effort: "low" } },
    "auto",
  ],
  [
    "Claude Code with a custom budget",
    "claude",
    claudeCode,
    sonnet,
    { output_config: { format }, thinking: { type: "enabled", budget_tokens: 1024 } },
    "custom",
  ],
] as const) {
  test(`/v1/messages sends the schema intact to ${name}`, async (t) => {
    if (mode) {
      const originalConfig = getThinkingBudgetConfig();
      t.after(() => setThinkingBudgetConfig(originalConfig));
      setThinkingBudgetConfig({ mode });
    }
    const body = messagesBody(model, false, fields);
    const requests: Array<{ output_config?: { format?: unknown }; output_format?: unknown }> = [];
    t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
      requests.push(JSON.parse(String(init?.body)));
      return Response.json({
        id: "msg_structured_output",
        type: "message",
        model,
        role: "assistant",
        content: [{ type: "text", text: '{"status":"ready"}' }],
        stop_reason: "end_turn",
        usage: { input_tokens: 3, output_tokens: 6 },
      });
    });

    const result = await handleChatCore({
      body,
      modelInfo: { provider, model, extendedContext: false },
      credentials:
        provider === "claude" ? { accessToken: "sk-ant-oat-fixture" } : { apiKey: "fixture-key" },
      log: { debug() {}, info() {}, warn() {}, error() {} },
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json", "user-agent": userAgent }),
      },
      userAgent,
    });
    assert.equal(result.success, true, JSON.stringify(result.error));
    assert.equal(requests.length, 1);
    assert.deepEqual(requests[0].output_config?.format, format);
    assert.equal(requests[0].output_format, undefined);
  });
}
