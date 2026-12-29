import assert from "node:assert/strict";
import test from "node:test";

import { hasMediaBlocks } from "../../../open-sse/services/compression/mediaDetect.ts";

test("media detection stops reading both nested parts and outer messages after a match", () => {
  const unread = {
    get type(): never {
      throw new Error("read past the first media part");
    },
  };
  const message = { content: [{ type: "text", text: "hello" }, { type: "input_audio" }, unread] };
  assert.equal(hasMediaBlocks({ messages: [message, unread] }), true);
});

test("array-like objects are not message or part arrays", () => {
  const arrayLike = { 0: { type: "image" }, length: 1 };
  assert.equal(hasMediaBlocks({ input: arrayLike }), false);
  assert.equal(hasMediaBlocks({ contents: [{ parts: arrayLike }] }), false);
});
