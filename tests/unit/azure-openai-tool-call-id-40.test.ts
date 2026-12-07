import assert from "node:assert/strict";
import test from "node:test";

import { AzureOpenAIExecutor } from "../../open-sse/executors/azure-openai.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";

// Azure OpenAI and OpenAI Chat Completions answer a longer tool-call id with
// `Invalid 'messages[N].tool_calls[0].id': string too long. Expected a string with maximum
// length 40, but got a string with length 41 instead.` Ids minted elsewhere (Gemini, Cursor,
// Claude-translated history) are longer than that.

type ToolCall = { id: string; type: string; function: { name: string; arguments: string } };
type Message = {
  role: string;
  content?: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
};
type ChatBody = { model: string; messages: Message[]; stream: boolean };

const VALID_ID = /^[A-Za-z0-9_-]+$/;
const ID_41 = `call_${"a".repeat(36)}`;
const ID_50 = `call_${"b".repeat(45)}`;
const ID_86 = `call_${"c".repeat(81)}`;

function toolCall(id: string, name = "lookup"): ToolCall {
  return { id, type: "function", function: { name, arguments: "{}" } };
}

function request(messages: Message[]): ChatBody {
  return { model: "gpt-4o", messages, stream: false };
}

function transformAzure(body: ChatBody): ChatBody {
  return new AzureOpenAIExecutor().transformRequest("gpt-4o", body, false, {
    apiKey: "test-key",
  } as never) as ChatBody;
}

function pair(id: string): Message[] {
  return [
    { role: "assistant", content: null, tool_calls: [toolCall(id)] },
    { role: "tool", tool_call_id: id, content: "result" },
  ];
}

test("azure-openai: ids over 40 characters are shortened to 40 or fewer and stay paired", () => {
  for (const id of [ID_41, ID_50, ID_86]) {
    const out = transformAzure(request(pair(id)));
    const callId = out.messages[0].tool_calls?.[0].id ?? "";
    assert.ok(callId.length <= 40, `${id.length} -> ${callId.length}`);
    assert.match(callId, VALID_ID);
    assert.notEqual(callId, id);
    assert.equal(out.messages[1].tool_call_id, callId);
  }
});

test("azure-openai: ids of 40 characters or fewer are left untouched", () => {
  const id40 = `call_${"d".repeat(35)}`;
  assert.equal(id40.length, 40);
  const out = transformAzure(request([...pair("call_short_1"), ...pair(id40)]));
  assert.equal(out.messages[0].tool_calls?.[0].id, "call_short_1");
  assert.equal(out.messages[1].tool_call_id, "call_short_1");
  assert.equal(out.messages[2].tool_calls?.[0].id, id40);
  assert.equal(out.messages[3].tool_call_id, id40);
});

test("azure-openai: the same id maps to the same short id in every message and every request", () => {
  const body = request([...pair(ID_50), ...pair(ID_50)]);
  const first = transformAzure(body);
  const ids = [
    first.messages[0].tool_calls?.[0].id,
    first.messages[1].tool_call_id,
    first.messages[2].tool_calls?.[0].id,
    first.messages[3].tool_call_id,
  ];
  assert.equal(new Set(ids).size, 1);
  assert.equal(transformAzure(body).messages[0].tool_calls?.[0].id, ids[0]);
});

test("azure-openai: a tool result before its call still matches", () => {
  const out = transformAzure(
    request([
      { role: "tool", tool_call_id: ID_50, content: "result first" },
      { role: "assistant", content: null, tool_calls: [toolCall(ID_50)] },
    ])
  );
  assert.equal(out.messages[0].tool_call_id, out.messages[1].tool_calls?.[0].id);
  assert.notEqual(out.messages[0].tool_call_id, ID_50);
});

test("azure-openai: ids that share their first 40 characters stay distinct", () => {
  const shared = `call_${"z".repeat(60)}`;
  const firstId = `${shared}x`;
  const secondId = `${shared}y`;
  const out = transformAzure(
    request([
      { role: "assistant", content: null, tool_calls: [toolCall(firstId), toolCall(secondId)] },
      { role: "tool", tool_call_id: firstId, content: "first" },
      { role: "tool", tool_call_id: secondId, content: "second" },
    ])
  );
  const [first, second] = (out.messages[0].tool_calls ?? []).map(({ id }) => id);
  assert.equal(firstId.slice(0, 40), secondId.slice(0, 40));
  assert.notEqual(first, second);
  assert.ok(first.length <= 40 && second.length <= 40);
  assert.equal(out.messages[1].tool_call_id, first);
  assert.equal(out.messages[2].tool_call_id, second);
});

test("azure-openai: unsafe characters are stripped from the kept prefix", () => {
  const out = transformAzure(
    request([
      { role: "assistant", content: null, tool_calls: [toolCall(`toolu:01/${"x".repeat(60)}`)] },
    ])
  );
  const id = out.messages[0].tool_calls?.[0].id ?? "";
  assert.ok(id.length <= 40);
  assert.match(id, VALID_ID);
  assert.ok(id.startsWith("toolu01"));
});

test("azure-openai: the caller's message objects are not mutated", () => {
  const body = request(pair(ID_86));
  const snapshot = structuredClone(body);
  const out = transformAzure(body);
  assert.notEqual(out.messages[0].tool_calls?.[0].id, ID_86);
  assert.deepEqual(body, snapshot);
});

test("azure-openai: the shortened ids reach the wire", async () => {
  const bodies: ChatBody[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    bodies.push(JSON.parse(String(init.body ?? "{}")));
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof globalThis.fetch;
  try {
    await new AzureOpenAIExecutor().execute({
      model: "gpt-4o",
      body: request(pair(ID_50)),
      stream: false,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://my-resource.openai.azure.com" },
      },
    } as never);
  } finally {
    globalThis.fetch = original;
  }
  assert.equal(bodies.length, 1);
  const callId = bodies[0].messages[0].tool_calls?.[0].id ?? "";
  assert.ok(callId.length > 0 && callId.length <= 40);
  assert.equal(bodies[0].messages[1].tool_call_id, callId);
});

test("openai keeps its 64-character rule and other providers are not normalized", () => {
  const run = (provider: string, id: string) =>
    new DefaultExecutor(provider).transformRequest(
      "gpt-4o",
      request(pair(id)),
      false,
      null
    ) as ChatBody;
  for (const provider of ["openai", "openrouter", "azure-ai"]) {
    const out = run(provider, ID_50);
    assert.equal(out.messages[0].tool_calls?.[0].id, ID_50, provider);
    assert.equal(out.messages[1].tool_call_id, ID_50, provider);
  }
  const long = run("openai", ID_86);
  assert.equal(long.messages[0].tool_calls?.[0].id?.length, 64);
  assert.equal(long.messages[1].tool_call_id, long.messages[0].tool_calls?.[0].id);
});
