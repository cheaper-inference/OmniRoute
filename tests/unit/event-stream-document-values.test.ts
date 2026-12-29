import assert from "node:assert/strict";
import test from "node:test";

import { parseJsonDocumentBehindEventStream } from "../../open-sse/handlers/chatCore/nonStreamingJsonDocument.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("a later message choice identifies a complete document despite invalid siblings", () => {
  const body = { choices: [null, 1, [], { message: [] }, { message: { content: "ok" } }] };
  const raw = JSON.stringify(body) + "data: [DONE]";
  assert.deepEqual(parseJsonDocumentBehindEventStream(raw, FORMATS.CLAUDE), {
    body,
    format: FORMATS.OPENAI,
  });
  assert.deepEqual(parseJsonDocumentBehindEventStream(raw, FORMATS.CLOVA), {
    body,
    format: FORMATS.CLOVA,
  });
});

test("deltas, arrays and scalar values do not qualify as message objects", () => {
  for (const choices of [
    null,
    { message: {} },
    [null, "text", { delta: { content: "partial" } }, { message: [] }, { message: false }],
  ]) {
    assert.equal(
      parseJsonDocumentBehindEventStream(JSON.stringify({ choices }), FORMATS.OPENAI),
      null
    );
  }
});

test("invalid choices leave other document formats and structured errors detectable", () => {
  for (const [body, format] of [
    [{ choices: [null], object: "response", output: [] }, FORMATS.OPENAI_RESPONSES],
    [{ choices: [{}], type: "message", content: [] }, FORMATS.CLAUDE],
    [{ choices: [], error: { message: "failed" } }, FORMATS.GEMINI],
  ] as const) {
    assert.deepEqual(parseJsonDocumentBehindEventStream(JSON.stringify(body), FORMATS.GEMINI), {
      body,
      format,
    });
  }
});
