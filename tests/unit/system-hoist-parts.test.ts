import assert from "node:assert/strict";
import test from "node:test";

import { hoistLeadingSystemMessage } from "../../open-sse/translator/helpers/strictSystemHoist.ts";

test("strict system merging preserves metadata and text order across mixed parts", () => {
  const first = { role: "system", name: "initial", content: [{ type: "text", text: "one" }] };
  const user = { role: "user", content: "hello" };
  const later = {
    role: "system",
    content: [
      null,
      [],
      "ignored",
      { type: "image", text: "skip" },
      { type: "text", text: 2 },
      { type: "text", text: "three" },
    ],
  };
  const merged = hoistLeadingSystemMessage([first, user, later], "mimo");
  assert.deepEqual(merged, [{ ...first, content: "one\n2\nthree" }, user]);
  assert.equal(merged[1], user);
  assert.deepEqual(first.content, [{ type: "text", text: "one" }]);
});

test("no-op system merging retains the caller's message array", () => {
  const messages = [
    { role: "user", content: "hello" },
    { role: "system", content: [{ type: "text", text: "later" }] },
  ];
  assert.equal(hoistLeadingSystemMessage(messages, null), messages);
  const compliant = [...messages].reverse();
  assert.equal(hoistLeadingSystemMessage(compliant, "mimo"), compliant);
});

test("system text blocks merge in order without changing the original messages", () => {
  const leading = { role: "system", name: "context", content: [{ type: "text", text: "first" }] };
  const user = { role: "user", content: "hello" };
  const messages = [
    leading,
    user,
    {
      role: "system",
      content: [
        { type: "text", text: "second" },
        null,
        { type: "image", text: "ignored" },
        { type: "text", text: "third" },
      ],
    },
    { role: "system", content: null },
    { role: "system", content: [{ type: "text" }] },
    { role: "system", content: "last" },
  ];
  const before = structuredClone(messages);
  assert.deepEqual(hoistLeadingSystemMessage(messages, "xiaomi-mimo"), [
    { ...leading, content: "first\nsecond\nthird\nlast" },
    user,
  ]);
  assert.deepEqual(messages, before);
});

test("an empty strict-provider conversation keeps its original list", () => {
  const messages: Parameters<typeof hoistLeadingSystemMessage>[0] = [];
  assert.strictEqual(hoistLeadingSystemMessage(messages, "xiaomi-mimo"), messages);
});
