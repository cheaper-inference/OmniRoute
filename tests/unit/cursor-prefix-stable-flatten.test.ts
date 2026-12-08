import test from "node:test";
import assert from "node:assert/strict";

import { CursorExecutor } from "../../open-sse/executors/cursor.ts";
import { flattenMessages } from "../../open-sse/utils/cursorAgentProtobuf.ts";
import { decodeFields } from "../../open-sse/utils/cursorAgentProtobuf/wire.ts";

const FLAG = "CURSOR_PREFIX_STABLE_FLATTEN";
const field = (buf: Buffer, n: number) => decodeFields(buf).find((f) => f.fieldNumber === n)!.bytes;

// The text Cursor receives: Connect frame -> run_request(1) -> action(2) -> user_message_action(1)
// -> user_message(1) -> text(1). This is the real request path (transformRequest).
function sentText(body: Record<string, unknown>): string {
  const frame = Buffer.from(
    new CursorExecutor().transformRequest("composer-2.5", body, false, {}) as Uint8Array
  );
  const run = field(frame.subarray(5), 1);
  const userMessage = field(field(field(run, 2), 1), 1);
  return field(userMessage, 1).toString("utf8");
}

const U1 = { role: "user", content: "hello there" };
const A1 = { role: "assistant", content: "hi" };
const U2 = { role: "user", content: "and now?" };
const A2 = { role: "assistant", content: "sure" };
const U3 = { role: "user", content: "last one" };
const tool = {
  type: "function",
  function: { name: "web_search", description: "Search", parameters: { type: "object" } },
};

test.beforeEach(() => {
  delete process.env[FLAG];
});
test.after(() => {
  delete process.env[FLAG];
});

test("flag off: a growing conversation is not a prefix of the next call (old bytes pinned)", () => {
  const t1 = sentText({ messages: [U1] });
  const t2 = sentText({ messages: [U1, A1, U2] });
  assert.equal(t1, "hello there");
  assert.equal(t2, "User: hello there\n\nAssistant: hi\n\nUser: and now?");
  assert.equal(t2.startsWith(t1), false);
});

test("flag on: three calls, each call is a byte prefix of the next", () => {
  process.env[FLAG] = "true";
  const t1 = sentText({ messages: [U1] });
  const t2 = sentText({ messages: [U1, A1, U2] });
  const t3 = sentText({ messages: [U1, A1, U2, A2, U3] });
  assert.equal(t2, "hello there\n\nAssistant: hi\n\nUser: and now?");
  assert.equal(t3, `${t2}\n\nAssistant: sure\n\nUser: last one`);
  assert.ok(t2.startsWith(t1));
  assert.ok(t3.startsWith(t2));
});

test("flag on: a single-message request has exactly today's bytes", () => {
  const off = sentText({ messages: [U1] });
  process.env[FLAG] = "true";
  assert.equal(sentText({ messages: [U1] }), off);
  assert.equal(
    sentText({ messages: [{ role: "system", content: "be brief" }, U1] }),
    "be brief\n\nhello there"
  );
});

test("flag on: system prompt, tool directive, tool calls and tool results stay a prefix chain", () => {
  process.env[FLAG] = "true";
  const sys = { role: "system", content: "be brief" };
  const call = {
    role: "assistant",
    content: "",
    tool_calls: [{ id: "c1", type: "function", function: { name: "web_search", arguments: "{}" } }],
  };
  const result = { role: "tool", tool_call_id: "c1", content: "found it" };
  const t1 = sentText({ messages: [sys, U1], tools: [tool] });
  const t2 = sentText({ messages: [sys, U1, call, result], tools: [tool] });
  const t3 = sentText({ messages: [sys, U1, call, result, A1, U2], tools: [tool] });
  assert.ok(t1.includes("you MUST issue the actual tool call") && t1.includes("be brief"));
  assert.ok(t2.startsWith(t1));
  assert.ok(t3.startsWith(t2));
  assert.match(t2, /Assistant called tool web_search \(c1\)/);
  assert.match(t2, /Tool result \(c1\): found it/);
});

test("flag on: the transcript stays labeled and unambiguous after the first message", () => {
  process.env[FLAG] = "true";
  const text = sentText({ messages: [U1, A1, U2, A2, U3] });
  const labels = text.split("\n\n").filter((l) => /^(User|Assistant): /.test(l));
  assert.deepEqual(labels, [
    "Assistant: hi",
    "User: and now?",
    "Assistant: sure",
    "User: last one",
  ]);
  assert.ok(text.startsWith("hello there\n\n"));
});

test("flag on: a first message that is not a plain user turn is labeled as before", () => {
  const messages = [A1, U2];
  const off = flattenMessages(messages);
  assert.equal(flattenMessages(messages, { prefixStable: true }), off);
  assert.equal(
    flattenMessages([{ role: "user", content: "" }, A1, U2], { prefixStable: true }),
    flattenMessages([{ role: "user", content: "" }, A1, U2])
  );
});

test("flag on: an output-constraints block is appended last, so it is the one thing that is not a prefix", () => {
  process.env[FLAG] = "true";
  const t1 = sentText({ messages: [U1], max_tokens: 50 });
  const t2 = sentText({ messages: [U1, A1, U2], max_tokens: 50 });
  assert.ok(t1.endsWith("- Keep the answer within about 50 output tokens."));
  assert.equal(t2.startsWith(t1), false);
  assert.ok(t2.startsWith("hello there\n\nAssistant: hi"));
});
