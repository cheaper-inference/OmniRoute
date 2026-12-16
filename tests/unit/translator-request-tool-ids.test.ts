import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { ensureToolCallIds } from "../../open-sse/translator/helpers/toolCallHelper.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { antigravityToOpenAIRequest } from "../../open-sse/translator/request/antigravity-to-openai.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const output = "result ".repeat(2048);
const followUp = { role: "user", content: "Continue" };

function assertStableHistory(t: TestContext, before: unknown[], after: unknown[]) {
  const previous = Buffer.from(JSON.stringify(before));
  const replayed = Buffer.from(JSON.stringify(after.slice(0, before.length)));
  let matched = 0;
  while (matched < previous.length && previous[matched] === replayed[matched]) matched++;
  t.diagnostic(`Replayed history matched ${matched}/${previous.length} bytes`);
  assert.equal(matched, previous.length);
  assert.equal(replayed.length, previous.length);
  assert.equal(after.length, before.length + 1);
}

function assistant(...ids: (string | undefined)[]) {
  return {
    role: "assistant",
    tool_calls: ids.map((id) => ({ id, function: { name: "lookup", arguments: "{}" } })),
  };
}

function tool(tool_call_id?: string, content = "ok") {
  return { role: "tool", tool_call_id, content };
}

test("Antigravity replays parallel calls with stable IDs and reserves explicit IDs", (t) => {
  const contents = [
    { role: "user", parts: [{ text: "Look up both" }] },
    {
      role: "model",
      parts: [
        { functionCall: { name: "lookup", args: {} } },
        { functionCall: { name: "lookup", args: {}, id: "call_gemini_0" } },
      ],
    },
    {
      role: "user",
      parts: [
        { functionResponse: { name: "lookup", response: { result: output } } },
        { functionResponse: { name: "lookup", id: "call_gemini_0", response: { result: "ok" } } },
      ],
    },
  ];
  const before = antigravityToOpenAIRequest("gpt-4o", { request: { contents } }, false).messages;
  const after = antigravityToOpenAIRequest(
    "gpt-4o",
    { contents: [...contents, { role: "user", parts: [{ text: "Continue" }] }] },
    false
  ).messages;

  assertStableHistory(t, before, after);
  const calls = before[1].tool_calls as { id: string }[];
  assert.notEqual(calls[0].id, "call_gemini_0");
  assert.equal(calls[1].id, "call_gemini_0");
  assert.deepEqual(
    before.slice(2).map((m) => m.tool_call_id),
    calls.map((call) => call.id)
  );
  assert.equal(before[2].content, JSON.stringify(output));
});

for (const short of [false, true]) {
  const provider = short ? "mistral" : "openai";
  test(`${provider} keeps normalized history stable through both translation passes`, (t) => {
    const messages = [
      { role: "user", content: "Look up both" },
      assistant(undefined, "call_legacy"),
      tool("call_legacy", output),
      tool(),
    ];
    const translate = (history: unknown[]) =>
      translateRequest(
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        short ? "mistral-large-latest" : "gpt-4o",
        { messages: structuredClone(history) },
        false,
        null,
        provider,
        null,
        { normalizeToolCallId: short }
      ).messages;

    const before = translate(messages);
    const after = translate([...messages, followUp]);
    assertStableHistory(t, before, after);
    const [first, second] = before[1].tool_calls;
    assert.notEqual(first.id, second.id);
    assert.equal(before[2].tool_call_id, second.id);
    assert.equal(before[2].content, output);
    assert.equal(before[3].tool_call_id, first.id);
    if (!short) assert.equal(second.id, "call_legacy");
    assert.deepEqual(translate(before), before);
  });

  test(`${provider} reserves later explicit calls and orphan references before filling gaps`, () => {
    const generate = (...results: ReturnType<typeof tool>[]) => {
      const call = assistant(undefined);
      ensureToolCallIds({ messages: [call, ...results] }, { use9CharId: short });
      return call.tool_calls[0].id;
    };
    const candidate = generate();
    assert.ok(candidate);
    const orphan = tool(candidate);
    assert.notEqual(generate(orphan), candidate);
    assert.equal(orphan.tool_call_id, candidate);

    const calls = assistant(undefined, candidate, undefined);
    const next = assistant(undefined);
    const explicit = tool(candidate);
    const messages = [calls, tool(), explicit, tool(), next, tool()];
    ensureToolCallIds({ messages }, { use9CharId: short });
    const ids = [...calls.tool_calls, ...next.tool_calls].map((call) => call.id);
    assert.equal(ids[1], candidate);
    assert.equal(explicit.tool_call_id, candidate);
    assert.equal(new Set(ids).size, 4);
    for (const id of ids) {
      assert.ok(id);
      assert.match(id, short ? /^[a-zA-Z0-9]{9}$/ : /^call_/);
    }
  });
}

test("Mistral keeps valid IDs and pairs remapped calls with out-of-order results", () => {
  const calls = assistant("keepIt123", "call_too_long", " ");
  const [missing, remapped, explicit] = [tool(), tool("call_too_long"), tool("keepIt123")];
  const body = { messages: [calls, missing, remapped, explicit] };
  ensureToolCallIds(body, { use9CharId: true });
  const [first, second, third] = calls.tool_calls;
  assert.equal(first.id, "keepIt123");
  assert.equal(explicit.tool_call_id, first.id);
  assert.equal(remapped.tool_call_id, second.id);
  assert.equal(missing.tool_call_id, third.id);
  const snapshot = structuredClone(body);
  assert.deepEqual(ensureToolCallIds(body, { use9CharId: true }), snapshot);
});

test("Claude replays missing IDs without editing shared content or unrelated references", (t) => {
  const call = { type: "tool_use", id: undefined, name: "lookup", input: {} };
  const result = { type: "tool_result", tool_use_id: undefined, content: output };
  const orphan = { type: "tool_result", tool_use_id: "unknown", content: "unrelated" };
  const translate = (extend: boolean) => {
    const assistant = { role: "assistant", content: [call] };
    const user = { role: "user", content: [orphan, result] };
    const messages = [assistant, user, ...(extend ? [followUp] : [])];
    ensureToolCallIds({ messages });
    assert.ok(assistant.content[0].id);
    assert.equal(user.content[1].tool_use_id, assistant.content[0].id);
    assert.equal(user.content[0], orphan);
    return messages;
  };

  assertStableHistory(t, translate(false), translate(true));
  assert.equal(call.id, undefined);
  assert.equal(result.tool_use_id, undefined);
});

test("Mistral separates duplicate IDs within a turn and keeps each result in call order", () => {
  const calls = assistant("Keep12345", "Keep12345", "long_call_id", "long_call_id");
  const results = [
    tool("Keep12345"),
    tool("long_call_id"),
    tool("Keep12345"),
    tool("long_call_id"),
  ];
  ensureToolCallIds({ messages: [calls, ...results] }, { use9CharId: true });
  const ids = calls.tool_calls.map((call) => call.id);
  assert.equal(ids[0], "Keep12345");
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(
    results.map((result) => result.tool_call_id),
    [ids[0], ids[2], ids[1], ids[3]]
  );
});

test("Claude reserves explicit IDs on both calls and results across turns", () => {
  const call = { type: "tool_use", id: undefined, name: "lookup", input: {} };
  const generated = { role: "assistant", content: [call] };
  ensureToolCallIds({ messages: [generated] });
  const candidate = generated.content[0].id;
  assert.ok(candidate);

  for (const later of [
    { role: "user", content: [{ type: "tool_result", tool_use_id: candidate, content: "later" }] },
    { role: "assistant", content: [{ ...call, id: candidate }] },
  ]) {
    const first = { role: "assistant", content: [call] };
    const snapshot = structuredClone(later);
    ensureToolCallIds({ messages: [first, later] });
    assert.notEqual(first.content[0].id, candidate);
    assert.deepEqual(later, snapshot);
  }
});
