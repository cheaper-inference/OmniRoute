import test from "node:test";
import assert from "node:assert/strict";

// A Cloud Code client parses every SSE `data:` payload as protobuf-JSON and
// ends the turn on its own last candidate. `buildStreamErrorChunks()`
// special-cases Responses and Claude clients, then falls back to an OpenAI
// `chat.completion.chunk` terminated by `data: [DONE]`. For `/v1/antigravity`
// that fallback is unparseable: the unknown object is ignored and `[DONE]`
// aborts the turn with `proto: syntax error (line 1:1): unexpected token [`.

const { buildStreamErrorChunks } = await import("../../open-sse/utils/streamHandler.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

function decode(chunks: Uint8Array[]): string {
  return chunks.map((chunk) => new TextDecoder().decode(chunk)).join("");
}

test("antigravity stream error frame is a Google error object with no [DONE]", () => {
  const text = decode(
    buildStreamErrorChunks("upstream failed", 429, FORMATS.ANTIGRAVITY) as Uint8Array[]
  );

  assert.match(text, /^data: \{.*\}\r?\n\r?\n$/);
  assert.doesNotMatch(text, /\[DONE\]/);
  assert.doesNotMatch(text, /chat\.completion\.chunk/);
  const payload = JSON.parse(text.replace(/^data:\s*/, "").trim());
  assert.deepEqual(payload, {
    error: {
      code: 429,
      message: "upstream failed",
      status: "RESOURCE_EXHAUSTED",
    },
  });
});

test("antigravity stream error frame maps status codes to Google RPC statuses", () => {
  const cases: Array<[number, string]> = [
    [400, "INVALID_ARGUMENT"],
    [401, "UNAUTHENTICATED"],
    [403, "PERMISSION_DENIED"],
    [502, "UNAVAILABLE"],
    [503, "UNAVAILABLE"],
    [504, "DEADLINE_EXCEEDED"],
    [500, "INTERNAL"],
  ];

  for (const [statusCode, expected] of cases) {
    const text = decode(
      buildStreamErrorChunks("failed", statusCode, FORMATS.ANTIGRAVITY) as Uint8Array[]
    );
    const payload = JSON.parse(text.replace(/^data:\s*/, "").trim());
    assert.equal(payload.error.code, statusCode);
    assert.equal(payload.error.status, expected);
    assert.ok(!text.includes("[DONE]"));
  }
});

test("OpenAI stream error frame keeps chat.completion.chunk and [DONE]", () => {
  const text = decode(buildStreamErrorChunks("upstream failed", 502, null) as Uint8Array[]);

  assert.match(text, /"finish_reason":\s*"error"/);
  assert.match(text, /data: \[DONE\]/);
});
