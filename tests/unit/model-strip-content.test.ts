import test from "node:test";
import assert from "node:assert/strict";

import {
  getStripTypesForProviderModel,
  stripIncompatibleMessageContent,
} from "../../open-sse/services/modelStrip.ts";

test("media-only turns get one placeholder and retain message metadata", () => {
  const messages = [
    { role: "user", name: "sender", content: [{ type: "image" }, { type: "audio" }] },
  ];
  const before = structuredClone(messages);
  assert.deepEqual(stripIncompatibleMessageContent(messages, ["image", "audio"]), {
    messages: [
      {
        role: "user",
        name: "sender",
        content: [{ type: "text", text: "[unsupported image/audio content removed]" }],
      },
    ],
    removedParts: 2,
  });
  assert.deepEqual(messages, before);
});

test("filtering counts removals across turns while preserving unrelated and untyped parts", () => {
  const keep = [null, { type: 3 }, { type: "input_audio" }];
  const messages = [
    { content: [...keep, { type: "image_url" }] },
    { content: [{ type: "image" }, { type: "text", text: "end" }] },
  ];
  assert.deepEqual(stripIncompatibleMessageContent(messages, ["image"]), {
    messages: [{ content: keep }, { content: [{ type: "text", text: "end" }] }],
    removedParts: 2,
  });
});

test("unknown provider models leave the original messages untouched", () => {
  const types = getStripTypesForProviderModel("unlisted-provider", "unlisted-model");
  assert.deepEqual(types, []);
  const messages = [{ content: [{ type: "image" }] }];
  const result = stripIncompatibleMessageContent(messages, types);
  assert.equal(result.messages, messages);
  assert.equal(result.removedParts, 0);
  assert.deepEqual(stripIncompatibleMessageContent(null, ["audio"]), {
    messages: null,
    removedParts: 0,
  });
});
