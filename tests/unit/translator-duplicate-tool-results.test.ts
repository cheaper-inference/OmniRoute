import test from "node:test";
import assert from "node:assert/strict";

// DeepSeek answers HTTP 400 "Duplicate value for 'tool_call_id'" when two tool messages answer the
// same call. Retries, resumed sessions and compaction can replay a result. The second result for a
// call is dropped; the first one is kept. A later call that reuses the id (some local servers send
// one constant id) is a new call and keeps its own result.
const { stripOrphanedToolResults } =
  await import("../../open-sse/translator/helpers/toolCallHelper.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Msg = Record<string, unknown>;

const user = (content: string): Msg => ({ role: "user", content });
const asst = (...ids: string[]): Msg => ({
  role: "assistant",
  content: null,
  tool_calls: ids.map((id) => ({
    id,
    type: "function",
    function: { name: "read_file", arguments: "{}" },
  })),
});
const tool = (id: string, content: string): Msg => ({ role: "tool", tool_call_id: id, content });
const toolPairs = (messages: Msg[]) =>
  messages.filter((m) => m.role === "tool").map((m) => `${m.tool_call_id}=${m.content}`);

test("a second result for the same call id is dropped and the first is kept", () => {
  const out = stripOrphanedToolResults({
    messages: [user("go"), asst("c1"), tool("c1", "first"), tool("c1", "replayed"), user("next")],
  });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["c1=first"]);
  assert.equal((out.messages as Msg[]).length, 4);
});

test("a duplicate result after an interleaved user message is dropped too", () => {
  const out = stripOrphanedToolResults({
    messages: [user("go"), asst("c1"), tool("c1", "first"), user("steer"), tool("c1", "replayed")],
  });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["c1=first"]);
});

test("DeepSeek request path: the upstream body carries one result per call id", () => {
  const body = {
    model: "deepseek-chat",
    messages: [
      user("go"),
      asst("c1", "c2"),
      tool("c1", "a"),
      tool("c2", "b"),
      tool("c1", "a again"),
    ],
  };
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    "deepseek-chat",
    body,
    false,
    null,
    "deepseek"
  ) as { messages: Msg[] };
  assert.deepEqual(toolPairs(out.messages), ["c1=a", "c2=b"]);
});

test("a later call that reuses the id keeps its own result", () => {
  const messages = [
    user("go"),
    asst("call_0"),
    tool("call_0", "one"),
    asst("call_0"),
    tool("call_0", "two"),
    user("next"),
  ];
  const out = stripOrphanedToolResults({ messages });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["call_0=one", "call_0=two"]);
});

test("a replayed result is dropped, and a later call with the same id keeps its result", () => {
  const out = stripOrphanedToolResults({
    messages: [
      user("go"),
      asst("call_0"),
      tool("call_0", "one"),
      tool("call_0", "replayed one"),
      asst("call_0"),
      tool("call_0", "two"),
    ],
  });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["call_0=one", "call_0=two"]);
});

test("two calls with the same id in one turn keep both results", () => {
  const out = stripOrphanedToolResults({
    messages: [user("go"), asst("call_0", "call_0"), tool("call_0", "one"), tool("call_0", "two")],
  });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["call_0=one", "call_0=two"]);
});

test("a history with one result per call is returned unchanged (same body, same messages)", () => {
  const body = {
    messages: [user("go"), asst("c1", "c2"), tool("c1", "a"), tool("c2", "b"), user("next")],
  };
  const before = body.messages;
  const out = stripOrphanedToolResults(body);
  assert.equal(out, body);
  assert.equal(out.messages, before);
});

test("running the cleanup twice gives the same messages as running it once", () => {
  const once = stripOrphanedToolResults({
    messages: [user("go"), asst("c1"), tool("c1", "first"), tool("c1", "replayed")],
  });
  const snapshot = JSON.stringify(once.messages);
  assert.equal(JSON.stringify(stripOrphanedToolResults(once).messages), snapshot);
});

// A result that arrives after the next assistant turn is not hoisted, so the missing-result fix
// has already put an empty placeholder next to the call. The real result must win over it.
test("a delayed real result replaces the empty placeholder next to its call", () => {
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    "deepseek-chat",
    {
      model: "deepseek-chat",
      messages: [
        user("go"),
        asst("c1"),
        { role: "assistant", content: "meanwhile" },
        tool("c1", "the real output"),
        user("next"),
      ],
    },
    false,
    null,
    "deepseek"
  ) as { messages: Msg[] };
  assert.deepEqual(toolPairs(out.messages), ["c1=the real output"]);
  const callAt = out.messages.findIndex((m) => Array.isArray(m.tool_calls));
  assert.equal(out.messages[callAt + 1].role, "tool", "the result stays next to its call");
  assert.equal(out.messages[callAt + 1].content, "the real output");
});

test("a delayed real result replaces a placeholder only; a real first result still wins", () => {
  const out = stripOrphanedToolResults({
    messages: [
      user("go"),
      asst("c1"),
      tool("c1", "first"),
      { role: "assistant", content: "meanwhile" },
      tool("c1", "replayed"),
    ],
  });
  assert.deepEqual(toolPairs(out.messages as Msg[]), ["c1=first"]);
});

test("an empty repeat never replaces an empty placeholder or a real result", () => {
  const withPlaceholder = stripOrphanedToolResults({
    messages: [user("go"), asst("c1"), tool("c1", ""), tool("c1", "")],
  });
  assert.deepEqual(toolPairs(withPlaceholder.messages as Msg[]), ["c1="]);
});

// The cleanup only looks at OpenAI `role: "tool"` messages. A Claude `tool_result` block that repeats
// an id is left alone (the Claude translator reconciles those), and the changelog says so.
test("Claude tool_result blocks that repeat an id are not deduplicated by this cleanup", () => {
  const messages = [
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "c1", name: "read_file", input: {} }],
    },
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "c1", content: "first" },
        { type: "tool_result", tool_use_id: "c1", content: "replayed" },
      ],
    },
  ];
  const body = { messages };
  const out = stripOrphanedToolResults(body);
  assert.equal(out, body);
  assert.equal(((out.messages as Msg[])[1].content as unknown[]).length, 2);
});
