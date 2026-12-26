import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";

// A request with no tools but with tool history gets stub tools derived from that history. The
// tools block is the first cached block, so its order must not depend on where in the history a
// name first appears: a client that compacts its old turns would otherwise reorder it.

type Json = Record<string, unknown>;

const call = (id: string, name: string) => [
  {
    role: "assistant",
    content: null,
    tool_calls: [{ id, type: "function", function: { name, arguments: "{}" } }],
  },
  { role: "tool", tool_call_id: id, content: `${name} result` },
];

// Call N: tool "write_file" is first used before "read_file".
const callN = (): Json[] => [
  { role: "user", content: "start" },
  ...call("c1", "write_file"),
  ...call("c2", "read_file"),
  ...call("c3", "write_file"),
  { role: "user", content: "go on" },
];
// Call N+1: the client compacted the oldest turn and added one turn. Same tool names, but
// "read_file" now appears first.
const callN1 = (): Json[] => [
  { role: "user", content: "start (compacted)" },
  ...call("c2", "read_file"),
  ...call("c3", "write_file"),
  { role: "user", content: "go on" },
  { role: "assistant", content: "done" },
  { role: "user", content: "once more" },
];

const reply = {
  id: "msg_fixture",
  type: "message",
  model: "claude-sonnet-4-6",
  role: "assistant",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

async function upstreamBody(
  context: import("node:test").TestContext,
  messages: Json[]
): Promise<Json> {
  const calls: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(reply);
  });
  const body = { model: "claude-sonnet-4-6", stream: false, max_tokens: 32, messages };
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  return calls[0];
}

const names = (tools: unknown) => (tools as Array<{ name: string }>).map((tool) => tool.name);

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("call N and call N+1 send the same stub tools block when the tool names are the same", async (context) => {
  const first = await upstreamBody(context, callN());
  const second = await upstreamBody(context, callN1());
  assert.equal(names(first.tools).length, 2);
  assert.deepEqual(second.tools, first.tools);
  assert.deepEqual(second.tool_choice, first.tool_choice);
});

test("call N+1 that only appends a turn with a known tool keeps the stub tools block", async (context) => {
  const first = await upstreamBody(context, callN());
  const second = await upstreamBody(context, [
    ...callN(),
    ...call("c4", "read_file"),
    { role: "user", content: "again" },
  ]);
  assert.deepEqual(second.tools, first.tools);
});

test("stub tools are sorted by name whatever order the history first uses them in", () => {
  const stubs = (messages: Json[]) =>
    (openaiToClaudeRequest("claude-sonnet-4-5", { messages }, false) as { tools?: unknown[] })
      .tools;
  const orders = [
    ["c_tool", "a_tool", "b_tool"],
    ["a_tool", "b_tool", "c_tool"],
    ["b_tool", "c_tool", "a_tool"],
  ];
  const results = orders.map((order) =>
    stubs([{ role: "user", content: "x" }, ...order.flatMap((name, i) => call(`id${i}`, name))])
  );
  assert.deepEqual(names(results[0]), ["proxy_a_tool", "proxy_b_tool", "proxy_c_tool"]);
  assert.deepEqual(results[1], results[0]);
  assert.deepEqual(results[2], results[0]);
});

test("a request that declares tools keeps its own tool order and no stubs", () => {
  const out = openaiToClaudeRequest(
    "claude-sonnet-4-5",
    {
      messages: callN(),
      tools: ["zeta", "alpha"].map((name) => ({
        type: "function",
        function: { name, parameters: { type: "object" } },
      })),
    },
    false
  ) as { tools?: unknown[]; tool_choice?: unknown };
  assert.deepEqual(names(out.tools), ["proxy_zeta", "proxy_alpha"]);
  assert.equal(out.tool_choice, undefined);
});
