import test from "node:test";
import assert from "node:assert/strict";

const { openaiToClaudeRequest, openaiToClaudeRequestForAntigravity } =
  await import("../../open-sse/translator/request/openai-to-claude.ts");

type Out = {
  tools: Array<{ name: string }>;
  tool_choice: { name: string };
  messages: Array<{ content?: unknown }>;
  _toolNameMap: Map<string, string>;
};
const WIRE_NAME = /^[a-zA-Z0-9_-]{1,64}$/;
const LONG = "n".repeat(64);
const tool = (name: string) => ({
  type: "function",
  function: { name, description: "d", parameters: { type: "object", properties: {} } },
});
const call = (id: string, name: string) => ({
  id,
  type: "function",
  function: { name, arguments: "{}" },
});
const request = (name: string) => ({
  messages: [
    { role: "user", content: "hi" },
    { role: "assistant", content: null, tool_calls: [call("call_1", name)] },
    { role: "tool", tool_call_id: "call_1", content: "ok" },
  ],
  tools: [tool(name)],
  tool_choice: { type: "function", function: { name } },
});
type Block = { type?: string; name?: string };
const toolUseNames = (messages: Array<{ content?: unknown }>) =>
  messages
    .flatMap((m) => (Array.isArray(m.content) ? (m.content as Block[]) : []))
    .filter((b) => b.type === "tool_use")
    .map((b) => b.name);

for (const name of ["srv.get", "mcp__a.b/c", LONG, "x".repeat(200)]) {
  test(`tool name ${name.slice(0, 12)}(${name.length}) is legal on the Claude wire everywhere`, () => {
    const out = openaiToClaudeRequest("claude-sonnet-4-5", request(name), false) as unknown as Out;
    const wire = out.tools[0].name;
    assert.match(wire, WIRE_NAME);
    assert.deepEqual(toolUseNames(out.messages), [wire], "history tool_use uses the same name");
    assert.equal(out.tool_choice.name, wire, "forced tool uses the same name");
    assert.equal(out._toolNameMap.get(wire), name, "response side can restore the original");
  });
}

test("the same name always gets the same wire name, and different names differ", () => {
  const a = openaiToClaudeRequest("m", request("srv.get"), false) as unknown as Out;
  const b = openaiToClaudeRequest("m", request("srv.get"), false) as unknown as Out;
  const c = openaiToClaudeRequest("m", request("srv_get"), false) as unknown as Out;
  assert.equal(a.tools[0].name, b.tools[0].name);
  assert.notEqual(a.tools[0].name, c.tools[0].name);
});

test("a name that is already legal keeps the plain proxy_ prefix", () => {
  const out = openaiToClaudeRequest("m", request("read_file"), false) as unknown as Out;
  assert.equal(out.tools[0].name, "proxy_read_file");
  assert.equal(out._toolNameMap.get("proxy_read_file"), "read_file");
  assert.deepEqual(toolUseNames(out.messages), ["proxy_read_file"]);
  assert.equal(out.tool_choice.name, "proxy_read_file");
});

test("Antigravity gets the client's original names back", () => {
  for (const name of ["srv.get", LONG, "read_file"]) {
    const out = openaiToClaudeRequestForAntigravity("m", request(name), false) as unknown as Out;
    assert.equal(out.tools[0].name, name);
    assert.deepEqual(toolUseNames(out.messages), [name]);
    assert.equal(out.tool_choice.name, name);
  }
});

test("a Claude reply that calls the hashed wire name comes back with the client's original name", async () => {
  const { claudeToOpenAIResponse } =
    await import("../../open-sse/translator/response/claude-to-openai.ts");
  const out = openaiToClaudeRequest("m", request("srv.get"), false) as unknown as Out;
  const wire = out.tools[0].name;
  const state: Record<string, unknown> = { toolCalls: new Map(), toolNameMap: out._toolNameMap };
  const chunks = [
    { type: "message_start", message: { id: "m1", model: "m", role: "assistant" } },
    {
      type: "content_block_start",
      index: 0,
      content_block: { type: "tool_use", id: "t1", name: wire, input: {} },
    },
    {
      type: "content_block_delta",
      index: 0,
      delta: { type: "input_json_delta", partial_json: "{}" },
    },
    { type: "content_block_stop", index: 0 },
  ];
  const names = chunks
    .flatMap((chunk) => claudeToOpenAIResponse(chunk, state) ?? [])
    .flatMap(
      (c: { choices?: Array<{ delta?: { tool_calls?: unknown[] } }> }) =>
        c.choices?.[0]?.delta?.tool_calls ?? []
    )
    .map((tc: { function?: { name?: string } }) => tc.function?.name)
    .filter(Boolean);
  assert.deepEqual(names, ["srv.get"]);
});
