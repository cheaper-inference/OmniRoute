/**
 * #22824: reasoning_opaque is copied to the client from any upstream that sends it, not only
 * GitHub Copilot. The x-omniroute-strip-reasoning header must remove it with the other
 * reasoning fields.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-strip-opaque-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { translateNonStreamingClientResponse } =
  await import("../../open-sse/handlers/chatCore/nonStreamingClientTranslate.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type TranslateInput = Parameters<typeof translateNonStreamingClientResponse>[0];
type Message = Record<string, unknown>;

function translate(clientHeaders: Record<string, string>): Message {
  const result = translateNonStreamingClientResponse({
    responseBody: {
      id: "chatcmpl-openrouter-opaque",
      object: "chat.completion",
      created: 1,
      model: "deepseek/deepseek-v4",
      choices: [
        {
          index: 0,
          finish_reason: "stop",
          message: {
            role: "assistant",
            content: "done",
            reasoning_content: "thinking",
            reasoning_opaque: "b3BhcXVlLXN0YXRl",
          },
        },
      ],
    },
    responsePayloadFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI,
    provider: "openrouter",
    model: "deepseek/deepseek-v4",
    requestBody: {},
    clientRequestBody: {},
    responseToolNameMap: null,
    reasoningCacheScope: null,
    clientHeaders,
    phase: "final",
  } as unknown as TranslateInput) as unknown as Record<string, unknown>;
  const body = result.response as { choices: Array<{ message: Message }> };
  return body.choices[0].message;
}

test("the strip-reasoning header removes reasoning_opaque from a non-Copilot response", () => {
  const message = translate({ "x-omniroute-strip-reasoning": "true" });
  assert.equal(message.content, "done");
  assert.equal(message.reasoning_content, undefined);
  assert.equal(message.reasoning_opaque, undefined);
});

test("without the header, a non-Copilot response keeps its reasoning_opaque", () => {
  const message = translate({});
  assert.equal(message.reasoning_opaque, "b3BhcXVlLXN0YXRl");
});
