import test from "node:test";
import assert from "node:assert/strict";
import { extractXmlInvokeBlocks } from "../../open-sse/translator/helpers/xmlToolCalls.ts";

test("complete mixed tool formats preserve text and tool order", () => {
  const result = extractXmlInvokeBlocks(
    'before<invoke name="first"><parameter name="x"> value </parameter></invoke>' +
      '<tool_call>{"tool_name":"second","parameters":{"count":2}}</tool_call>' +
      'TOOL_CALL third: {"nested":{"text":"brace } and \\"quote\\""}}after',
    {}
  );
  assert.equal(result.cleaned, "beforeafter");
  assert.deepEqual(
    result.toolCalls.map(({ name, args }) => ({ name, args })),
    [
      { name: "first", args: { x: "value" } },
      { name: "second", args: { count: 2 } },
      { name: "third", args: { nested: { text: 'brace } and "quote"' } } },
    ]
  );
  assert.match(result.toolCalls[0].id, /^toolu_xml_\d+_0$/);
  assert.match(result.toolCalls[2].id, /^toolu_txt_\d+_2$/);
});

test("incomplete bodies are buffered and consumed once on the next chunk", () => {
  for (const [first, second] of [
    ['<invoke name="tool"><parameter name="x">', "v</parameter></invoke>tail"],
    ['<tool_call>{"name":"tool","arguments":', '{"x":"v"}}</tool_call>tail'],
    ['TOOL_CALL tool: {"x":', '"v"}tail'],
  ]) {
    const state: { _xmlInvokeBuffer?: string } = {};
    assert.deepEqual(extractXmlInvokeBlocks("prefix" + first, state), {
      cleaned: "prefix",
      toolCalls: [],
    });
    assert.equal(state._xmlInvokeBuffer, first);
    const result = extractXmlInvokeBlocks(second, state);
    assert.equal(result.cleaned, "tail");
    assert.equal(result.toolCalls.length, 1);
    assert.deepEqual(result.toolCalls[0].args, { x: "v" });
    assert.equal(state._xmlInvokeBuffer, "");
  }
});

test("malformed complete JSON remains visible and string arguments are decoded", () => {
  const malformed = "<tool_call>{bad}</tool_call> TOOL_CALL bad: {bad}";
  assert.deepEqual(extractXmlInvokeBlocks(malformed, {}), { cleaned: malformed, toolCalls: [] });
  const payload = JSON.stringify({ name: "tool", arguments: JSON.stringify({ flag: true }) });
  const result = extractXmlInvokeBlocks(`<tool_call>${payload}</tool_call>`, {});
  assert.deepEqual(result.toolCalls[0].args, { flag: true });
});

test("ATEM and ANTHML invoke dialects are recognized", () => {
  const atem =
    "<atem:function_calls>\n" +
    '<atem:invoke name="exec_command">\n' +
    '<atem:parameter name="cmd">echo hello</atem:parameter>\n' +
    "</atem:invoke>\n" +
    "</atem:function_calls>";
  const antml =
    "<antml:function_calls>\n" +
    '<antml:invoke name="read_file">\n' +
    '<antml:parameter name="path">/tmp/x</antml:parameter>\n' +
    "</antml:invoke>\n" +
    "</antml:function_calls>";
  const result = extractXmlInvokeBlocks(`before${atem}middle${antml}after`, {});
  assert.equal(result.cleaned, "beforemiddleafter");
  assert.deepEqual(
    result.toolCalls.map(({ name, args }) => ({ name, args })),
    [
      { name: "exec_command", args: { cmd: "echo hello" } },
      { name: "read_file", args: { path: "/tmp/x" } },
    ]
  );
});

test("prefixed invoke bodies split across chunks are buffered", () => {
  const state: { _xmlInvokeBuffer?: string } = {};
  const first = '<atem:invoke name="tool"><atem:parameter name="x">';
  const second = "v</atem:parameter></atem:invoke>tail";
  assert.deepEqual(extractXmlInvokeBlocks("prefix" + first, state), {
    cleaned: "prefix",
    toolCalls: [],
  });
  assert.equal(state._xmlInvokeBuffer, first);
  const result = extractXmlInvokeBlocks(second, state);
  assert.equal(result.cleaned, "tail");
  assert.equal(result.toolCalls.length, 1);
  assert.deepEqual(result.toolCalls[0].args, { x: "v" });
  assert.equal(state._xmlInvokeBuffer, "");
});

test("function_calls tags without an invoke block stay in the text", () => {
  for (const text of [
    "Use <function_calls> to wrap calls.",
    "<function_calls>not a call</function_calls>",
    "The <atem:function_calls> envelope is optional.",
    "Close it with </function_calls> when done.",
  ]) {
    assert.deepEqual(extractXmlInvokeBlocks(text, {}), { cleaned: text, toolCalls: [] });
  }
});

test("an envelope split across chunks is dropped around its invoke", () => {
  const state: { _xmlInvokeBuffer?: string; _xmlEnvelopeOpen?: boolean } = {};
  assert.deepEqual(extractXmlInvokeBlocks("prefix<function_calls>\n", state), {
    cleaned: "prefix",
    toolCalls: [],
  });
  const call = extractXmlInvokeBlocks(
    '<invoke name="tool"><parameter name="x">v</parameter></invoke>\n',
    state
  );
  assert.equal(call.cleaned, "");
  assert.deepEqual(
    call.toolCalls.map(({ name, args }) => ({ name, args })),
    [{ name: "tool", args: { x: "v" } }]
  );
  assert.deepEqual(extractXmlInvokeBlocks("</function_calls>tail", state), {
    cleaned: "tail",
    toolCalls: [],
  });
});

test("envelope tags inside tool arguments are kept", () => {
  const inner = "<function_calls>keep</function_calls>";
  const payload = JSON.stringify({ name: "write_file", arguments: { content: inner } });
  for (const text of [
    `<tool_call>${payload}</tool_call>`,
    `<invoke name="write_file"><parameter name="content">${inner}</parameter></invoke>`,
    `TOOL_CALL write_file: ${JSON.stringify({ content: inner })}`,
  ]) {
    const result = extractXmlInvokeBlocks(text, {});
    assert.equal(result.toolCalls.length, 1);
    assert.deepEqual(result.toolCalls[0].args, { content: inner });
  }
});

test("prose spacing around a wrapping envelope is kept", () => {
  const result = extractXmlInvokeBlocks(
    'Hello <function_calls><invoke name="x"><parameter name="a">b</parameter></invoke></function_calls> world',
    {}
  );
  assert.equal(result.cleaned, "Hello  world");
  assert.deepEqual(
    result.toolCalls.map(({ name, args }) => ({ name, args })),
    [{ name: "x", args: { a: "b" } }]
  );
});

test("an invoke opener cut by a chunk boundary is held until it completes", () => {
  const state: { _xmlInvokeBuffer?: string; _xmlEnvelopeOpen?: boolean } = {};
  assert.deepEqual(extractXmlInvokeBlocks("before<atem:invoke", state), {
    cleaned: "before",
    toolCalls: [],
  });
  const result = extractXmlInvokeBlocks(
    ' name="read"><atem:parameter name="path">/x</atem:parameter></atem:invoke>after',
    state
  );
  assert.equal(result.cleaned, "after");
  assert.deepEqual(
    result.toolCalls.map(({ name, args }) => ({ name, args })),
    [{ name: "read", args: { path: "/x" } }]
  );
});

test("envelope tags cut by chunk boundaries do not leak", () => {
  const state: { _xmlInvokeBuffer?: string; _xmlEnvelopeOpen?: boolean } = {};
  const chunks = [
    "before<atem:function_",
    'calls><atem:invoke name="tool"><atem:parameter name="x">v</atem:parameter></atem:invoke></atem:function_',
    "calls>after",
  ];
  const results = chunks.map((chunk) => extractXmlInvokeBlocks(chunk, state));
  assert.deepEqual(
    results.map((r) => r.cleaned),
    ["before", "", "after"]
  );
  assert.deepEqual(
    results.flatMap((r) => r.toolCalls).map(({ name, args }) => ({ name, args })),
    [{ name: "tool", args: { x: "v" } }]
  );
  assert.equal(state._xmlInvokeBuffer, "");
});
