import assert from "node:assert/strict";
import test from "node:test";

import { stripIncompatibleMessageContent } from "../../open-sse/services/modelStrip.ts";

test("arrays carrying message or part properties stay opaque", () => {
  const arrayMessage = Object.assign([], { content: [{ type: "image" }] });
  const arrayPart = Object.assign([], { type: "image" });
  const messages = [null, 42, arrayMessage, { content: [arrayPart, { type: "image" }] }];
  assert.deepEqual(stripIncompatibleMessageContent(messages, ["image"]), {
    messages: [null, 42, arrayMessage, { content: [arrayPart] }],
    removedParts: 1,
  });
});

test("filtering a custom type preserves frozen inputs and unrelated entries", () => {
  const keep = Object.freeze({ type: "image_url" });
  const content = Object.freeze([{ type: "custom" }, keep]);
  const message = Object.freeze({ role: "user", content });
  const result = stripIncompatibleMessageContent(Object.freeze([message]), ["custom"]);
  assert.deepEqual(result, { messages: [{ role: "user", content: [keep] }], removedParts: 1 });
  assert.equal(message.content.length, 2);
});
