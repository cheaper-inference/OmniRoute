import assert from "node:assert/strict";
import test from "node:test";

import {
  M365ConversationStore,
  m365ReplyFingerprint,
} from "../../open-sse/executors/m365Protocol/conversations.ts";

const ids = { conversationId: "conversation", sessionId: "session" };
const next = { role: "user", content: "next" };

test("mixed message parts preserve image identity and normalize multipart reply text", () => {
  const store = new M365ConversationStore();
  const user = (url: string) => ({
    role: "user",
    content: [null, { text: "describe" }, { image_url: { url } }, false],
  });
  store.commit(
    "scope",
    [user("one")],
    ids,
    m365ReplyFingerprint({ text: "a picture", calls: [] }),
    1
  );
  const reply = { role: "assistant", content: [{ text: "a" }, null, [], { text: "picture" }] };
  assert.equal(store.claim("scope", [user("two"), reply, next]), null);
  assert.deepEqual(store.claim("scope", [user("one"), reply, next])?.delta, [next]);
});

test("tool call history keeps function arguments and echoed call order", () => {
  const store = new M365ConversationStore();
  const history = (args: string) => ({
    role: "assistant",
    tool_calls: [null, { id: "old", function: { name: "lookup", arguments: args } }],
  });
  store.commit(
    "scope",
    [history("1")],
    ids,
    m365ReplyFingerprint({ text: "", calls: [{ id: "a" }, { id: "b" }] }),
    2
  );
  const reply = { role: "assistant", tool_calls: [{ id: "a" }, { id: "b" }] };
  assert.equal(store.claim("scope", [history("2"), reply, next]), null);
  assert.equal(
    store.claim("scope", [
      history("1"),
      { ...reply, tool_calls: [...reply.tool_calls].reverse() },
      next,
    ]),
    null
  );
  assert.deepEqual(store.claim("scope", [history("1"), reply, next]), {
    ids,
    delta: [next],
    turns: 2,
  });
});
