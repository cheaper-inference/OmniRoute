import assert from "node:assert/strict";
import test from "node:test";

import {
  buildChatPlaygroundPayload,
  countChatPlaygroundMessageChars,
  createPerplexityOpenAiResponse,
  findOversizedChatPlaygroundMessage,
} from "../../open-sse/executors/chatplayground.ts";
import type { ChatPlaygroundModel } from "../../open-sse/services/chatplaygroundModels.ts";

import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const model: ChatPlaygroundModel = {
  id: "test",
  name: "test",
  modelName: "demo",
  endpoint: "lmsys",
  active: true,
  creditWeight: 1,
  premiumOnly: false,
};

test("payload keeps mixed message positions and defaults non-arrays to an empty list", () => {
  const messages = [null, 4, { content: "ok" }];
  assert.equal(buildChatPlaygroundPayload({ messages }, model).messages, messages);
  for (const body of [null, "plain", { messages: { content: "x" } }]) {
    assert.deepEqual(buildChatPlaygroundPayload(body, model).messages, []);
  }
});

test("multipart content counts only strings and string text fields in UTF-16 units", () => {
  assert.equal(
    countChatPlaygroundMessageChars([
      "ab",
      { text: "😀" },
      null,
      false,
      { text: 8 },
      { image_url: "unused" },
      ["nested"],
    ]),
    4
  );
  assert.equal(countChatPlaygroundMessageChars({ text: "not a list" }), 0);
});

test("the first oversized message keeps its index after ignored and exact-limit content", () => {
  const messages = [
    {},
    { content: ["ab", { text: "cd" }] },
    { content: [null, { text: "abcde" }] },
    { content: "longer" },
  ];
  assert.deepEqual(findOversizedChatPlaygroundMessage(messages, 4), { index: 2, charCount: 5 });
  assert.equal(findOversizedChatPlaygroundMessage(messages, 6), null);
});

test("Perplexity emits byte chunks for content, stop and DONE before closing", async () => {
  const response = createPerplexityOpenAiResponse("demo", "hello", true);
  assert.ok(response.body);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  for (const expected of [/"content":"hello"/, /"finish_reason":"stop"/, /^data: \[DONE\]\n\n$/]) {
    const { value } = await reader.read();
    assert.ok(value instanceof Uint8Array);
    assert.match(decoder.decode(value), expected);
  }
  assert.equal((await reader.read()).done, true);
});
