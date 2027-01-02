// AI Horde takes message content only as a plain string (`requiresPlainStringContent`), also
// when the request comes in through /v1/responses.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("aihorde-string-content");
const { POST } = await import("../../src/app/api/v1/responses/route.ts");
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await h.cleanup();
});

async function sentContents(input: unknown) {
  await h.resetStorage();
  let contents: unknown[] = [];
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    const body = JSON.parse(String(init.body ?? "{}"));
    if (body.messages) contents = body.messages.map((m: { content: unknown }) => m.content);
    return h.buildOpenAIResponse("ok", body.model);
  }) as typeof fetch;
  const response = await POST(
    h.buildRequest({
      url: "http://localhost/v1/responses",
      body: { model: "aihorde/aphrodite/some-model", stream: false, input },
    })
  );
  assert.equal(response.status, 200, await response.text());
  return contents;
}

test("a plain string input reaches AI Horde as a string", async () => {
  assert.deepEqual(await sentContents("hello"), ["hello"]);
});

test("a turn with several text parts reaches AI Horde as one string", async () => {
  const contents = await sentContents([
    {
      role: "user",
      content: [
        { type: "input_text", text: "first" },
        { type: "input_text", text: "second" },
      ],
    },
  ]);
  assert.deepEqual(contents, ["first\nsecond"]);
});
