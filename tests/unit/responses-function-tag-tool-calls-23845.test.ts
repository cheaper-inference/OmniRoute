import test from "node:test";
import assert from "node:assert/strict";

import { initState } from "../../open-sse/translator/index.ts";
import { extractXmlInvokeBlocks } from "../../open-sse/translator/helpers/xmlToolCalls.ts";
import { openaiToOpenAIResponsesResponse } from "../../open-sse/translator/response/openai-responses.ts";
import { mergeHistoricalToolIdentities } from "../../open-sse/translator/request/openai-responses/historyToolIdentity.ts";

// #23845: a model that writes `<tool_call><function=NAME><parameter=KEY>…` into
// delta.content must reach a Responses client as a function_call item, but only for a tool
// the request declared, and never for an example inside Markdown code.

type Json = Record<string, unknown>;
type Event = { event: string; data: Json };
type Item = { type?: string; name?: string; arguments?: string; input?: string };
type RunOptions = {
  finish?: string;
  schemas?: Map<string, Json>;
  toolCalls?: Json[];
  /** More request metadata for the translator state. */
  request?: Json;
};

const USAGE = { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
const FENCE = "```";
const COMPACT =
  "<tool_call><function=control_probe><parameter=marker>a</parameter></function></tool_call>";
const MULTILINE =
  "<tool_call>\n<function=control_probe>\n<parameter=marker>\na\n</parameter>\n</function>\n</tool_call>";

/** The JSON body of `<tool_call>`, which the translator converted before #23845. */
const jsonCall = (name: string, marker: unknown = "a") =>
  `<tool_call>${JSON.stringify({ name, arguments: { marker } })}</tool_call>`;

const jsonBlock = (body: string) => `<tool_call>${body}</tool_call>`;

/**
 * Stream content chunks through the Chat -> Responses translator for a request that
 * declares `control_probe` and `write_file`.
 *
 * @param contents - The delta.content of each chunk, in order.
 * @param options - Finish reason, tool schemas and structured calls of the last chunk.
 * @returns The visible text, the function_call items of the terminal event, and the inputs of its
 *   custom tool calls and the arguments of its native tool searches when it has any.
 */
function run(
  contents: string[],
  { finish = "stop", schemas, toolCalls, request }: RunOptions = {}
) {
  const state = initState("openai-responses") as Json;
  state.declaredToolNames = new Set(["control_probe", "write_file"]);
  if (schemas) state.toolSchemas = schemas;
  Object.assign(state, request);
  const events: Event[] = [];
  const feed = (delta: Json, finishReason: string | null) => {
    const chunk = {
      id: "c1",
      object: "chat.completion.chunk",
      model: "m",
      choices: [{ index: 0, delta, finish_reason: finishReason }],
      ...(finishReason ? { usage: USAGE } : {}),
    };
    events.push(...((openaiToOpenAIResponsesResponse(chunk, state) ?? []) as Event[]));
  };
  for (const content of contents) feed({ content }, null);
  feed(toolCalls ? { tool_calls: toolCalls } : {}, finish);

  const text = events
    .filter((e) => e.event === "response.output_text.delta")
    .map((e) => String(e.data.delta))
    .join("");
  const terminal = events.find((e) =>
    ["response.completed", "response.incomplete"].includes(e.event)
  );
  assert.ok(terminal, "the stream ends with a terminal event");
  const output = (terminal.data.response as { output: Item[] }).output;
  const calls = output
    .filter((item) => item.type === "function_call")
    .map((item) => ({ name: item.name, args: JSON.parse(String(item.arguments)) }));
  const inputs = output.filter((item) => item.type === "custom_tool_call").map((i) => i.input);
  const searches = output
    .filter((item) => item.type === "tool_search_call")
    .map((item) => item.arguments);
  return {
    text,
    calls,
    ...(inputs.length > 0 ? { inputs } : {}),
    ...(searches.length > 0 ? { searches } : {}),
  };
}

const PROBE_CALL = [{ name: "control_probe", args: { marker: "a" } }];

for (const [label, markup] of [
  ["on one line", COMPACT],
  ["over several lines", MULTILINE],
]) {
  test(`a declared <function=…> call written ${label} becomes a function_call (#23845)`, () => {
    assert.deepEqual(run([markup]), { text: "", calls: PROBE_CALL });
  });

  test(`a <function=…> call written ${label} can be cut at any character (#23845)`, () => {
    for (let cut = 1; cut < markup.length; cut++) {
      const result = run([markup.slice(0, cut), markup.slice(cut)]);
      assert.deepEqual(result, { text: "", calls: PROBE_CALL }, `cut at ${cut}`);
    }
    assert.deepEqual(run([...markup]), { text: "", calls: PROBE_CALL }, "one character per chunk");
  });
}

test("text around several <function=…> calls is kept (#23845)", () => {
  const second = COMPACT.replace(">a<", ">b<");
  const { text, calls } = run([`Checking.\n${COMPACT}\n${second}\nDone.`]);
  assert.equal(text, "Checking.\n\n\nDone.");
  assert.deepEqual(
    calls.map((call) => call.args.marker),
    ["a", "b"]
  );
});

test("a call without parameters becomes a function_call with empty arguments (#23845)", () => {
  const { calls } = run(["<tool_call>\n<function=control_probe>\n</function>\n</tool_call>"]);
  assert.deepEqual(calls, [{ name: "control_probe", args: {} }]);
});

for (const [label, head, tail] of [
  [
    "text after the function tag",
    "<tool_call><function=write_file>oops ",
    "</function></tool_call>",
  ],
  [
    "a broken tool name",
    "<tool_call><function=write file><parameter=content>",
    "</parameter></function></tool_call>",
  ],
  ["no function tag", "<tool_call>oops ", "</tool_call>"],
  [
    "a parameter that is never closed",
    "<tool_call><function=write_file><parameter=content>",
    "</function></tool_call>",
  ],
  [
    "text after the last tag of the function",
    "<tool_call><function=write_file><parameter=content>",
    "</parameter></function>oops</tool_call>",
  ],
  [
    "another broken block in it",
    `<tool_call>oops <tool_call>oops ${COMPACT} ${COMPACT}</tool_call> `,
    "</tool_call>",
  ],
]) {
  test(`no call runs inside or after a block with ${label} (#23845)`, () => {
    for (const quoted of ["a", "x </tool_call> y", "x <tool_call> y"]) {
      const inner = COMPACT.replace(">a<", `>${quoted}<`);
      const source = `${head}${inner} and ${MULTILINE} and ${COMPACT}${tail} ${COMPACT}`;
      assert.deepEqual(run([source]), { text: source, calls: [] });
      assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
    }
  });
}

test("a call before a broken block still runs (#23845)", () => {
  const broken = `<tool_call>oops ${COMPACT} ${COMPACT}</tool_call>`;
  const calls = [{ name: "control_probe", args: { marker: "a" } }];
  assert.deepEqual(run([COMPACT + broken]), { text: broken, calls });
});

test("a long open parameter is read once, not again for every quoted block (#23845)", () => {
  const chunk = "<tool_call>{}</tool_call>";
  const timeFor = (count: number, startsOver: boolean) => {
    const state: { _openCallProgress?: unknown } = {};
    const head = "<tool_call><function=control_probe><parameter=marker>";
    extractXmlInvokeBlocks(head, state, () => true);
    const start = performance.now();
    for (let i = 0; i < count; i++) {
      if (startsOver) state._openCallProgress = undefined;
      extractXmlInvokeBlocks(chunk, state, () => true);
    }
    const elapsed = performance.now() - start;
    const end = "</parameter></function></tool_call>";
    const { toolCalls } = extractXmlInvokeBlocks(end, state, () => true);
    assert.equal(toolCalls[0].args.marker, chunk.repeat(count));
    return elapsed;
  };
  timeFor(200, false);
  timeFor(200, true);
  // Two runs in one process, so a busy machine slows both. Reading on is 9 to 60 times faster.
  assert.ok(timeFor(2000, false) * 2 < timeFor(2000, true));
});

test("an unfinished call holds its text once, not again for every parameter (#23845)", () => {
  // A copied value keeps the whole text it was cut from: 1 MB of parameters held over 500 MB.
  const state: { _openCallProgress?: unknown } = {};
  const quoted = `<tool_call>{}</tool_call>${"x".repeat(100)}`;
  extractXmlInvokeBlocks("<tool_call><function=write_file>", state, () => true);
  for (const name of ["first", "second", "third"]) {
    extractXmlInvokeBlocks(`<parameter=${name}>${quoted}</parameter>`, state, () => true);
  }
  assert.ok(state._openCallProgress, "the scan continues where it stopped");
  assert.doesNotMatch(JSON.stringify(state._openCallProgress), /first|second|third|xxx/);
  const { toolCalls } = extractXmlInvokeBlocks("</function></tool_call>", state, () => true);
  assert.deepEqual({ ...toolCalls[0].args }, { first: quoted, second: quoted, third: quoted });
});

test("a parameter keeps its indentation and may contain tool-call tags (#23845)", () => {
  const content = '  if (a < b) {\n    log("<tool_call>{}</tool_call></function>");\n  }\n';
  const { text, calls } = run([
    `<tool_call>\n<function=write_file>\n<parameter=path>\na.ts\n</parameter>\n` +
      `<parameter=content>\n${content}\n</parameter>\n</function>\n</tool_call>`,
  ]);
  assert.equal(text, "");
  assert.deepEqual(calls, [{ name: "write_file", args: { path: "a.ts", content } }]);
});

for (const [label, content] of [
  ["a whole call", `Example: ${COMPACT} Done.`],
  ["several calls", `1: ${COMPACT} 2: ${MULTILINE}`],
  ["a JSON call that quotes closing tags", `See ${jsonCall("read", "</parameter></function>")}.`],
  ["a JSON call that quotes an opening tag", `See ${jsonCall("read", "<parameter=x>")}.`],
  ["a JSON call that quotes a call", `See ${jsonCall("read", `x ${COMPACT} y`)}.`],
  ["a JSON call that quotes a pair of tags", jsonCall("read", "<tool_call>example</tool_call>")],
  ["a JSON call that quotes one opening tag", `See ${jsonCall("read", "<tool_call>")}.`],
  ["a JSON call that quotes one closing tag", `See ${jsonCall("read", '\\"</tool_call>\\')}.`],
  ["a JSON list", `See <tool_call>[{"name":"</tool_call>"}]</tool_call>.`],
  ["other JSON values", ["[]", '"a"', "1", "true", " null "].map(jsonBlock).join(" and ")],
  ["a call without parameters", "<tool_call>\n<function=read>\n</function>\n</tool_call>"],
  ["a call that quotes a call", `1 ${COMPACT.replace(">a<", `>2 ${COMPACT} two<`)} one`],
  [
    "a call with two parameters",
    COMPACT.replace("</function>", "<parameter=q>b</parameter></function>"),
  ],
]) {
  test(`a parameter may quote ${label} (#23845)`, () => {
    const source =
      `<tool_call><function=write_file><parameter=content>${content}</parameter>` +
      `<parameter=path>a.md</parameter></function></tool_call>`;
    const expected = { text: "", calls: [{ name: "write_file", args: { content, path: "a.md" } }] };
    assert.deepEqual(run([source]), expected);
    assert.deepEqual(run([...source]), expected, "one character per chunk");
  });
}

for (const [label, content] of [
  ["a closing tag", 'const CLOSE = "</tool_call>";'],
  ["an opening tag", "Start with <tool_call> and a name."],
  ["closing tags before a call", `</function></tool_call>${COMPACT}`],
  ["a call without its last tag", `${COMPACT.replace("</tool_call>", "")} more`],
  ["an unclosed parameter", `Not ${COMPACT.replace("</parameter>", "")} but this.`],
]) {
  test(`a call stays text when a parameter holds ${label} without its pair (#23845)`, () => {
    const source =
      `<tool_call><function=write_file><parameter=content>${content}</parameter>` +
      `<parameter=path>a.md</parameter></function></tool_call>`;
    assert.deepEqual(run([source]), { text: source, calls: [] });
    assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
  });
}

for (const [label, open] of [
  ["an unclosed parameter", "a</function></tool_call>"],
  ["an unclosed parameter and function", "a</tool_call>"],
  ["an unclosed parameter and an opening tag in it", "a <tool_call> b</function></tool_call>"],
  ["only an opening tag in its parameter", "see <tool_call> here</tool_call>"],
  [
    "an unclosed parameter and half a call in it",
    "a <tool_call><function=x> b</function></tool_call>",
  ],
  ["an unclosed parameter and half a JSON call in it", 'a <tool_call>{"b</function></tool_call>'],
  ["only an opening tag in quotes in its parameter", 'see "<tool_call>" here</tool_call>'],
  ["only an opening tag before a bracket", "see <tool_call>[ here</tool_call>"],
]) {
  test(`a call with ${label} does not take later text as its value (#23845)`, () => {
    const broken = `<tool_call><function=write_file><parameter=content>${open}`;
    const closers = "</parameter></function></tool_call>";
    for (const later of [
      `then close with ${closers} as usual`,
      jsonCall("control_probe", `x ${closers} y`),
      `TOOL_CALL control_probe {"marker":"x ${closers} y"}`,
      COMPACT.replace(">a<", `>x ${closers} y<`),
    ]) {
      const source = `${broken} ${later}`;
      assert.deepEqual(run([source]), { text: source, calls: [] });
      assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
    }
    const probe = `TOOL_CALL control_probe: ${JSON.stringify({ marker: closers })}`;
    const expected = {
      text: `${broken} `,
      calls: [{ name: "control_probe", args: { marker: closers } }],
    };
    assert.deepEqual(run([`${broken} ${probe}`]), expected);
    assert.deepEqual(run([...`${broken} `, probe]), expected, "one character per chunk");
  });
}

for (const [label, content] of [
  ["neither JSON nor a call", "Wrap it in <tool_call>...</tool_call> tags."],
  ["broken JSON", '<tool_call>{"name":"read"</tool_call>'],
  ["JSON with a tag outside its strings", '<tool_call>{"a":<tool_call>1</tool_call>}</tool_call>'],
  ["JSON with a line break in a string", '<tool_call>{"a":"<tool_call>\n"}</tool_call>'],
  ["a call with text between its tags", COMPACT.replace("<parameter", "oops <parameter")],
  ["a call without its </function>", COMPACT.replace("</function>", "")],
]) {
  test(`a call stays text when a parameter quotes a block that is ${label} (#23845)`, () => {
    const source =
      `<tool_call><function=write_file><parameter=content>${content}</parameter>` +
      `<parameter=path>a.md</parameter></function></tool_call>`;
    assert.deepEqual(run([source]), { text: source, calls: [] });
    assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
  });
}

test("a call quoted in a parameter that is never closed is not run (#23845)", () => {
  const source = `<tool_call><function=write_file><parameter=content>Example: ${COMPACT} Done.`;
  assert.deepEqual(run([source]), { text: source, calls: [] });
  assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
});

test("parameter values take the types the tool declares (#23845)", () => {
  const properties = {
    count: { type: "integer" },
    force: { type: "boolean" },
    names: { type: "array", items: { type: "string" } },
    note: { type: "string" },
  };
  const schemas = new Map<string, Json>([["control_probe", { type: "object", properties }]]);
  const values = { count: "3", force: "true", names: '["x","y"]', note: "7" };
  const params = Object.entries(values).map(([k, v]) => `<parameter=${k}>\n${v}\n</parameter>\n`);
  const { calls } = run(
    [`<tool_call>\n<function=control_probe>\n${params.join("")}</function>\n</tool_call>`],
    { schemas }
  );
  assert.deepEqual(calls[0].args, { count: 3, force: true, names: ["x", "y"], note: "7" });
});

test("a call to an undeclared tool stays in the text, unchanged and in place (#23845)", () => {
  const undeclared = MULTILINE.replace("control_probe", "read");
  const source = `Before.\n${undeclared}\nAfter.`;
  assert.deepEqual(run([source]), { text: source, calls: [] });
  assert.deepEqual(run([...source]), { text: source, calls: [] });
});

test("a declared call written inside an undeclared one is not run (#23845)", () => {
  const source = `<tool_call><function=read><parameter=path>${COMPACT}</parameter></function></tool_call>`;
  assert.deepEqual(run([source]), { text: source, calls: [] });
});

for (const [label, source] of [
  ["a fence", `Example:\n${FENCE}xml\n${MULTILINE}\n${FENCE}\nThat is the format.`],
  ["a tilde fence", `Example:\n~~~\n${MULTILINE}\n~~~\n`],
  ["a longer fence that holds a shorter one", `${FENCE}\`\n${FENCE}\n${COMPACT}\n${FENCE}\`\n`],
  ["a quoted fence", `> ${FENCE}\n> ${COMPACT}\n> ${FENCE}\n`],
  ["a fence with CR line ends", `Example:\r~~~\r${COMPACT}\r~~~\r`],
  ["a fence with CRLF line ends", `${FENCE}xml\r\n${COMPACT}\r\n${FENCE}\r\n`],
  ["a fence on a bullet line", `- ${FENCE}xml\n  ${COMPACT}\n  ${FENCE}\n`],
  ["a fence on a numbered line", `1. ${FENCE}xml\n   ${COMPACT}\n   ${FENCE}\n`],
  ["a fence after a closing marker with text", `~~~\n~~~ no close\n${COMPACT}\n~~~\n`],
  [
    "a fence after a closing marker with text far along the line",
    `~~~\n~~~${" ".repeat(253)}no close\n${COMPACT}\n~~~\n`,
  ],
  ["a fence that holds an indented marker", `${FENCE}\n    ${FENCE}\n${COMPACT}\n${FENCE}\n`],
  ["a fence opened right after a quoted one", `> ${FENCE}\n> x\n${FENCE}\n${COMPACT}\n${FENCE}\n`],
  ["a fence longer than the start of a line", `${"~".repeat(300)}\n${"~".repeat(256)}\n${COMPACT}`],
  ["a fence after a list item's own closing indent", `- ${FENCE}\n      ${FENCE}\n  ${COMPACT}\n`],
  ["a fence in a quoted list", `> - ${FENCE}\n>   ${COMPACT}\n>   ${FENCE}\n`],
  [
    "a span that goes on past a fence-like line",
    `See \`x\n    ${FENCE}\n    ${FENCE}\n${COMPACT}\``,
  ],
  ["a fence that a marker with a non-breaking space does not close", `~~~\n~~~\u00a0\n${COMPACT}`],
  ["a fence with a line separator in its first line", `~~~a\u2028b\n${COMPACT}\n~~~\n`],
  ["an inline code span", `Write \`${COMPACT}\` to call it.`],
  ["a span of two backticks", `Write \`\`${COMPACT}\`\` to call it.`],
  ["a span that holds a shorter run", `Write \`\` \` ${COMPACT} \`\` to call it.`],
  ["a span over two lines", `Write \`this:\n${COMPACT}\` to call it.`],
  ["a span after an escaped backtick", `Use \\\` or \`${COMPACT}\` here.`],
]) {
  test(`an example inside ${label} stays text (#23845)`, () => {
    assert.deepEqual(run([source]), { text: source, calls: [] });
    assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
  });
}

test("a call after a closed fence or code span is still converted (#23845)", () => {
  const prose = `Run \`ls\` like this:\n${FENCE}sh\nls\n${FENCE}\n`;
  assert.deepEqual(run([prose, MULTILINE]), { text: prose, calls: PROBE_CALL });
  assert.deepEqual(run([...(prose + MULTILINE)]), { text: prose, calls: PROBE_CALL });
});

for (const [label, prose] of [
  ["a fence on a bullet line", `- ${FENCE}xml\n  x\n  ${FENCE}\n`],
  ["a fence with CRLF line ends", `${FENCE}xml\r\nx\r\n${FENCE}\r\n`],
  ["a fence closed deeper in its list item", `- ${FENCE}xml\n  x\n    ${FENCE}\n`],
  ["a quoted fence that ends with the quote", `> ${FENCE}\n> x\n`],
  ["a fence that ends with its list item", `- ${FENCE}\n  x\n\n`],
  ["a stray backtick in an earlier list item", "- Type ` now.\n- "],
  ["a stray backtick in a heading", "# Type ` now\n"],
  ["a span of two backticks", "Run ``a ` b`` now. "],
  ["a span over two lines", "Run `a\nb` now. "],
  ["an escaped backtick", "Type \\` now. "],
  ["a stray backtick in an earlier paragraph", "Type ` now.\n\n"],
]) {
  test(`a call after ${label} is converted (#23845)`, () => {
    assert.deepEqual(run([prose + COMPACT]), { text: prose, calls: PROBE_CALL });
    assert.deepEqual(run([...(prose + COMPACT)]), { text: prose, calls: PROBE_CALL });
  });
}

test("a code span right after a call does not hide the next call (#23845)", () => {
  const source = `\`x\`${COMPACT}\`y\` ${COMPACT.replace(">a<", ">b<")}`;
  const { text, calls } = run([source]);
  assert.equal(text, "`x``y` ");
  assert.equal(calls.length, 2);
});

for (const [label, broken] of [
  ["an unclosed parameter", COMPACT.replace("</parameter>", "")],
  ["an unclosed parameter and function", COMPACT.replace("</parameter></function>", "")],
]) {
  test(`${label} does not swallow the next call (#23845)`, () => {
    const calls = [{ name: "control_probe", args: { marker: "b" } }];
    for (const next of [
      jsonCall("control_probe", "b"),
      '<invoke name="control_probe"><parameter name="marker">b</parameter></invoke>',
      'TOOL_CALL control_probe: {"marker":"b"}',
    ]) {
      const source = `${broken} then ${next}`;
      const expected = { text: `${broken} then `, calls };
      assert.deepEqual(run([source]), expected);
      // The TOOL_CALL form is only recognized when it arrives in one chunk.
      const rest = next.startsWith("<") ? [...next] : [next];
      assert.deepEqual(run([...`${broken} then `, ...rest]), expected, "one character per chunk");
    }
    const source = `${broken} then ${COMPACT}`;
    assert.deepEqual(run([source]), { text: source, calls: [] }, "it may be a part of the first");
    assert.deepEqual(run([...source]), { text: source, calls: [] });
  });
}

test("a broken call is not completed by a later call that quotes a closing tag (#23845)", () => {
  const broken = COMPACT.replace("control_probe", "write_file").replace("</parameter>", "");
  const later = COMPACT.replace(">a<", ">x </tool_call> y<");
  const expected = { text: `${broken} ${later}`, calls: [] };
  assert.deepEqual(run([`${broken} ${later}`]), expected);
  assert.deepEqual(run([...`${broken} ${later}`]), expected, "one character per chunk");
});

for (const [label, source] of [
  ["text between the tags", COMPACT.replace("<parameter", "oops <parameter")],
  ["an empty tool name", COMPACT.replace("control_probe", "")],
  ["a missing </function>", COMPACT.replace("</function>", "")],
  ["an unfinished body", COMPACT.slice(0, COMPACT.indexOf("</parameter>"))],
  [
    "a declared call inside a broken one",
    `<tool_call><function=read>oops ${COMPACT}</function></tool_call>`,
  ],
  [
    "an <invoke> block inside a broken one",
    '<tool_call><function=read>oops <invoke name="control_probe"></invoke></function></tool_call>',
  ],
]) {
  test(`markup with ${label} is delivered as text (#23845)`, () => {
    assert.deepEqual(run([source]), { text: source, calls: [] });
    assert.deepEqual(run([...source]), { text: source, calls: [] }, "one character per chunk");
  });
}

test("a truncated turn delivers the call as the model wrote it, in place (#23845)", () => {
  const second = COMPACT.replace(">a<", ">b<");
  for (const source of [MULTILINE, `Before ${COMPACT} between\n${second} after`]) {
    const expected = { text: source, calls: [] };
    assert.deepEqual(run([source], { finish: "length" }), expected);
    assert.deepEqual(run([...source], { finish: "length" }), expected, "one character per chunk");
  }
});

test("a parameter named __proto__ reaches the tool (#23845)", () => {
  const { calls } = run([COMPACT.replace("marker", "__proto__")]);
  assert.equal(JSON.stringify(calls[0].args), '{"__proto__":"a"}');
});

test("a structured call is recognized under another spelling of the tool name (#23845)", () => {
  const fn = { name: "control_probe", arguments: '{"marker":"a"}' };
  const toolCalls = [{ index: 0, id: "call_1", type: "function", function: fn }];
  const prefixed = COMPACT.replace("control_probe", "functions.control_probe");
  const options = { toolCalls, finish: "tool_calls" };
  assert.deepEqual(run([prefixed], options), { text: "", calls: PROBE_CALL });
  const other = run([prefixed.replace(">a<", ">b<")], options);
  assert.deepEqual(
    other.calls.map((call) => call.args.marker),
    ["a", "b"],
    "different arguments are a different call"
  );
});

test("a <function=…> copy of a structured call is not emitted twice (#23845)", () => {
  const fn = { name: "control_probe", arguments: '{"marker":"a"}' };
  const toolCalls = [{ index: 0, id: "call_1", type: "function", function: fn }];
  assert.deepEqual(run([MULTILINE], { toolCalls, finish: "tool_calls" }).calls, PROBE_CALL);
});

const EXEC = COMPACT.replace("control_probe", "ns__exec");
const NAMESPACED = new Map([["ns__exec", { namespace: "ns", name: "exec" }]]);

test("a prefixed copy of a structured namespaced call is not emitted twice (#23845)", () => {
  const fn = { name: "ns__exec", arguments: '{"marker":"a"}' };
  const result = run([EXEC.replace("ns__exec", "functions.ns__exec")], {
    toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
    finish: "tool_calls",
    request: { declaredToolNames: new Set(["ns__exec"]), requestToolIdentityMap: NAMESPACED },
  });
  assert.deepEqual(result, { text: "", calls: [{ name: "exec", args: { marker: "a" } }] });
});

test("a prefixed JSON copy of a structured namespaced call is not emitted twice (#23845)", () => {
  const fn = { name: "ns__exec", arguments: '{"marker":"a"}' };
  const { calls } = run([jsonCall("functions.ns__exec")], {
    toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
    finish: "tool_calls",
    request: { declaredToolNames: new Set(["ns__exec"]), requestToolIdentityMap: NAMESPACED },
  });
  assert.deepEqual(calls, [{ name: "exec", args: { marker: "a" } }]);
});

test("a copy of a structured call whose index was reused is not emitted twice (#23845)", () => {
  const call = (id: string, marker: string) => ({
    index: 0,
    id,
    type: "function",
    function: { name: "control_probe", arguments: JSON.stringify({ marker }) },
  });
  for (const copy of [COMPACT, jsonCall("control_probe")]) {
    const { calls } = run([copy], {
      toolCalls: [call("call_1", "a"), call("call_2", "z")],
      finish: "tool_calls",
    });
    assert.deepEqual(
      calls.map((c) => c.args.marker),
      ["a", "z"]
    );
  }
});

test("a custom tool does not get the same input twice (#23845)", () => {
  const request = { customToolNames: new Set(["control_probe"]) };
  const patch = "*** Begin Patch\n+a\n*** End Patch";
  const sent = (textual: string, structured: Json) => {
    const fn = { name: "control_probe", arguments: JSON.stringify(structured) };
    return run([textual], {
      toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
      finish: "tool_calls",
      request,
    });
  };
  const tags = (input: string, more = "") =>
    COMPACT.replace("marker>a<", `input>${input}<`).replace("</function>", `${more}</function>`);
  const json = (args: Json) =>
    jsonBlock(JSON.stringify({ name: "control_probe", arguments: args }));
  const note = "<parameter=note>n</parameter>";
  // The client gets only the input, so a field next to it does not make another call.
  for (const [textual, structured] of [
    [tags(patch), { input: patch }],
    [tags(patch, note), { input: patch }],
    [tags(patch), { input: patch, note: "n" }],
    [json({ input: patch, note: "n" }), { input: patch }],
  ] as Array<[string, Json]>) {
    assert.deepEqual(sent(textual, structured), { text: "", calls: [], inputs: [patch] });
  }
  const other = sent(tags("other", note), { input: patch, note: "n" });
  assert.deepEqual(other, { text: "", calls: [], inputs: [patch, "other"] });
});

test("a copy with another spelling of a number is not emitted twice (#23845)", () => {
  const number = { type: "object", properties: { marker: { type: "number" } } };
  for (const schemas of [undefined, new Map<string, Json>([["control_probe", number]])]) {
    for (const [written, sent] of [
      ["1.0", "1"],
      ["1e3", "1000"],
      ["7", "7"],
    ]) {
      const fn = { name: "control_probe", arguments: `{"marker":${sent}}` };
      const { text, calls } = run([COMPACT.replace(">a<", `>${written}<`)], {
        toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
        finish: "tool_calls",
        schemas,
      });
      assert.equal(text, "");
      assert.deepEqual(calls, [{ name: "control_probe", args: { marker: Number(sent) } }]);
    }
  }
});

test("calls with different lists or objects are different calls (#23845)", () => {
  for (const [written, sent] of [
    [{ value: "a" }, { value: "b" }],
    [["a,b"], ["a", "b"]],
    [{ value: "1" }, { value: 1 }],
  ]) {
    const fn = { name: "control_probe", arguments: JSON.stringify({ marker: sent }) };
    const { text, calls } = run([jsonCall("control_probe", written)], {
      toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
      finish: "tool_calls",
    });
    assert.equal(text, "");
    assert.deepEqual(
      calls.map((call) => call.args.marker),
      [sent, written]
    );
  }
});

test("a copy is recognized after the tab repair of the models that need it (#23845)", () => {
  const args = JSON.stringify({ marker: "a\\tb" });
  const { text, calls } = run([COMPACT.replace(">a<", ">a\\tb<")], {
    toolCalls: [
      {
        index: 0,
        id: "call_1",
        type: "function",
        function: { name: "control_probe", arguments: args },
      },
    ],
    finish: "tool_calls",
    request: { model: "gpt-5.6-luna" },
  });
  assert.equal(text, "");
  assert.deepEqual(calls, [{ name: "control_probe", args: { marker: "a\tb" } }]);
});

test("a JSON call that differs only in the type of a value is neither run nor lost (#23845)", () => {
  const fn = { name: "control_probe", arguments: '{"marker":1}' };
  const { text, calls } = run([jsonCall("functions.control_probe", "1")], {
    toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
    finish: "tool_calls",
  });
  assert.deepEqual(calls, [{ name: "control_probe", args: { marker: 1 } }]);
  assert.match(text, /functions\.control_probe/);
});

/** One JSON call written as text next to a structured call, each with raw argument JSON. */
function runJsonNextTo(textual: string, structured: string) {
  const fn = { name: "control_probe", arguments: structured };
  return run([`<tool_call>{"name":"control_probe","arguments":${textual}}</tool_call>`], {
    toolCalls: [{ index: 0, id: "call_1", type: "function", function: fn }],
    finish: "tool_calls",
  });
}

test("a JSON call whose string only parses to the same number still runs (#23845)", () => {
  const { text, calls } = runJsonNextTo('{"marker":"1.0"}', '{"marker":1}');
  assert.equal(text, "");
  assert.deepEqual(
    calls.map((call) => call.args),
    [{ marker: 1 }, { marker: "1.0" }]
  );
});

test("an object and the same object as a string are not run twice (#23845)", () => {
  const asObject = '{"marker":{"a":1,"b":2}}';
  const asString = JSON.stringify({ marker: '{"a":1,"b":2}' });
  const inOtherOrder = '{"marker":{"b":2,"a":1}}';
  for (const [textual, structured] of [
    [asObject, asString],
    [asString, asObject],
    [inOtherOrder, asString],
    [asString, inOtherOrder],
  ]) {
    const { text, calls } = runJsonNextTo(textual, structured);
    assert.equal(calls.length, 1);
    assert.match(text, /control_probe/);
  }
});

test("deeply nested arguments can be compared with a structured call (#23845)", () => {
  const nested = (value: number) => `{"marker":${"[".repeat(2048)}${value}${"]".repeat(2048)}}`;
  const sent = (textual: string, structured: string) =>
    runJsonNextTo(textual, structured).calls.map((call) => JSON.stringify(call.args));
  assert.deepEqual(sent(nested(1), nested(1)), [nested(1)]);
  assert.deepEqual(sent(nested(1), nested(2)), [nested(2), nested(1)]);
});

test("a line that only starts like a closing fence keeps the fence open in any chunks (#23845)", () => {
  const long = "~".repeat(256);
  const source = `${long}\n${long} ~\n${COMPACT}\n${long}\n`;
  for (let cut = 255; cut < 262; cut++) {
    const at = long.length + 1 + cut;
    const chunks = [source.slice(0, at), source.slice(at)];
    assert.deepEqual(run(chunks), { text: source, calls: [] }, `cut after ${cut}`);
  }
});

/**
 * Stream Chat deltas and list what a client receives, by item and by delta.
 *
 * @param deltas - The delta of each chunk, in order.
 * @param finish - The finish reason, or null for a stream that ends without one.
 * @param request - More request metadata for the translator state.
 * @returns The items of the terminal event, the deltas as they arrived, and the deltas that had
 *   arrived before the turn ended.
 */
function runInOrder(deltas: Json[], finish: string | null = "stop", request: Json = {}) {
  const state = initState("openai-responses") as Json;
  Object.assign(state, { declaredToolNames: new Set(["control_probe"]) }, request);
  const events: Event[] = [];
  const feed = (delta: Json, finishReason: string | null) => {
    const choices = [{ index: 0, delta, finish_reason: finishReason }];
    const chunk = { id: "c1", object: "chat.completion.chunk", model: "m", choices };
    const usage = finishReason ? { usage: USAGE } : {};
    events.push(...(openaiToOpenAIResponsesResponse({ ...chunk, ...usage }, state) as Event[]));
  };
  const arrived = () =>
    events.flatMap(({ event, data }) => {
      if (event === "response.output_text.delta") return [`text ${data.delta}`];
      if (event === "response.refusal.delta") return [`refusal ${data.delta}`];
      if (event === "response.reasoning_summary_text.delta") return [`reasoning ${data.delta}`];
      const item = data.item as Item | undefined;
      const isCall = event === "response.output_item.added" && item?.type === "function_call";
      return isCall ? [`call ${item.name}`] : [];
    });
  for (const delta of deltas) feed(delta, null);
  const live = arrived();
  if (finish) feed({}, finish);
  else events.push(...(openaiToOpenAIResponsesResponse(null, state) as Event[]));

  const added = events.filter((e) => e.event === "response.output_item.added");
  const indexes = added.map((e) => e.data.output_index);
  assert.equal(new Set(indexes).size, indexes.length, "every item has its own index");
  const done = events.filter((e) => e.event === "response.output_item.done");
  assert.equal(done.length, added.length, "every item that opens also closes");

  const terminal = events[events.length - 1].data.response as { output: Json[] };
  const items = terminal.output.map((item) => {
    if (item.type === "function_call") return `call ${item.name}`;
    const parts = (item.content ?? item.summary) as Array<{ text?: string; refusal?: string }>;
    const isRefusal = parts.some((part) => part.refusal !== undefined);
    const messageKind = isRefusal ? "refusal" : "text";
    const kind = item.type === "message" ? messageKind : String(item.type);
    return `${kind} ${parts.map((part) => part.text ?? part.refusal).join("")}`;
  });
  return { items, arrived: arrived(), live };
}

const LATER = { reasoning_content: "later" };
const THINK_TAGS = { parseTextualReasoningTags: true };

for (const [label, later, request] of [
  ["reasoning", [{ reasoning_content: "la" }, { reasoning_content: "ter" }], {}],
  ["reasoning in <think> tags", [{ content: "<think>la" }, { content: "ter</think>" }], THINK_TAGS],
] as Array<[string, Json[], Json]>) {
  test(`${label} after a textual call stays after the text before it (#23845)`, () => {
    const deltas = [{ content: COMPACT }, { content: " After" }, ...later];
    const ran = runInOrder(deltas, "stop", request);
    const order = ["text  After", "reasoning later", "call control_probe"];
    assert.deepEqual(ran.items, order);
    assert.deepEqual(ran.arrived, order);
    for (const finish of ["length", null]) {
      const cutOff = runInOrder(deltas, finish, request);
      assert.deepEqual(cutOff.items, [`text ${COMPACT} After`, "reasoning later"]);
      assert.deepEqual(cutOff.arrived, cutOff.items);
    }
  });
}

test("text and reasoning in turns after a textual call keep their order (#23845)", () => {
  const deltas = [
    { reasoning_content: "first" },
    { content: `Before ${COMPACT} one` },
    { reasoning_content: "second" },
    { content: " two" },
    { reasoning_content: "third", content: ` three ${COMPACT.replace(">a<", ">b<")}` },
    { reasoning_content: "fourth" },
  ];
  assert.deepEqual(runInOrder(deltas).items, [
    "reasoning first",
    "text Before  one",
    "reasoning second",
    "text  two",
    "reasoning third",
    "text  three ",
    "reasoning fourth",
    "call control_probe",
    "call control_probe",
  ]);
  assert.deepEqual(runInOrder(deltas, "length").items, [
    "reasoning first",
    `text Before ${COMPACT} one`,
    "reasoning second",
    "text  two",
    "reasoning third",
    `text  three ${COMPACT.replace(">a<", ">b<")}`,
    "reasoning fourth",
  ]);
});

test("reasoning right after a textual call that stays text comes after it (#23845)", () => {
  assert.deepEqual(runInOrder([{ content: COMPACT }, LATER], "length").items, [
    `text ${COMPACT}`,
    "reasoning later",
  ]);
  assert.deepEqual(runInOrder([{ content: COMPACT }, LATER]).items, [
    "reasoning later",
    "call control_probe",
  ]);
});

test("a structured call or a refusal still follows the reasoning before it (#23845)", () => {
  const call = { name: "control_probe", arguments: '{"marker":"b"}' };
  const structured = { tool_calls: [{ index: 0, id: "s1", type: "function", function: call }] };
  const held = [{ content: COMPACT }, { content: " After" }, LATER];
  const textualCall = "call control_probe";

  const refused = runInOrder([...held, { refusal: "No." }]);
  assert.deepEqual(refused.live, ["reasoning later", "refusal No."]);
  assert.deepEqual(refused.items, ["reasoning later", "refusal No.", "text  After", textualCall]);

  const called = runInOrder([...held, structured]);
  assert.deepEqual(called.live, ["reasoning later"]);
  assert.deepEqual(called.items, ["reasoning later", textualCall, "text  After", textualCall]);

  const thinking = [{ content: "<think>one" }, structured, { content: "two</think> After" }];
  const interrupted = runInOrder([{ content: COMPACT }, ...thinking], "stop", THINK_TAGS);
  assert.deepEqual(interrupted.items, [
    "reasoning one",
    textualCall,
    "reasoning two",
    "text  After",
    textualCall,
  ]);
});

test("a JSON call without a usable name stays text (#23845)", () => {
  const names = ["0", "1", "false", "true", "null", '""', '{"a":1}', '["control_probe"]'];
  for (const body of [...names.map((name) => `{"name":${name},"arguments":{}}`), "{}"]) {
    const markup = `<tool_call>${body}</tool_call>`;
    for (const finish of ["stop", "length", null]) {
      const ran = runInOrder([{ content: `Before ${markup} after` }], finish);
      assert.deepEqual(ran.items, [`text Before ${markup} after`]);
    }
  }
  const other = '<tool_call>{"name":"","tool_name":"control_probe"}</tool_call>';
  assert.deepEqual(runInOrder([{ content: other }]).items, ["call control_probe"]);
});

test("reasoning is not held without a textual call (#23845)", () => {
  const undeclared = COMPACT.replace("control_probe", "read");
  const { live } = runInOrder([{ content: `Text ${undeclared}` }, LATER]);
  assert.deepEqual(live, [`text Text ${undeclared}`, "reasoning later"]);
});

test("callers that do not know the request's tools still get the markup as text (#23845)", () => {
  assert.deepEqual(extractXmlInvokeBlocks(MULTILINE, {}), { cleaned: MULTILINE, toolCalls: [] });
});

for (const [form, markup] of [
  [
    "<function=…>",
    "<tool_call><function=functions.tool_search><parameter=query>mail</parameter></function></tool_call>",
  ],
  ["JSON", '<tool_call>{"name":"tool_search","arguments":{"query":"mail"}}</tool_call>'],
]) {
  const request = {
    declaredToolNames: new Set(["tool_search"]),
    toolSearchToolNames: new Set(["tool_search"]),
  };
  const structured = (query: string) => [
    {
      index: 0,
      id: "call_1",
      type: "function",
      function: { name: "tool_search", arguments: JSON.stringify({ query }) },
    },
  ];

  test(`a textual ${form} copy of a native tool search does not search twice (#23845)`, () => {
    const result = run([markup], { finish: "tool_calls", toolCalls: structured("mail"), request });
    assert.deepEqual(result, { text: "", calls: [], searches: [{ query: "mail" }] });
  });

  test(`a textual ${form} tool search that differs from a structured one also runs (#23845)`, () => {
    const result = run([markup], { finish: "tool_calls", toolCalls: structured("chat"), request });
    assert.deepEqual(result, {
      text: "",
      calls: [],
      searches: [{ query: "chat" }, { query: "mail" }],
    });
  });
}

test("without a readable tool list only the current names of the ledger may run (#23845)", () => {
  // A provider-shaped body can hide the declared names, so the ledger is all that is left.
  const requestToolIdentityMap = new Map([["ns__run", { namespace: "ns", name: "run" }]]);
  const input = [{ type: "function_call", call_id: "c1", name: "exec", namespace: "ns" }];
  mergeHistoricalToolIdentities(requestToolIdentityMap, input, [], []);
  assert.deepEqual([...requestToolIdentityMap.keys()], ["ns__run", "ns__exec"]);

  const request = { declaredToolNames: null, requestToolIdentityMap };
  const call = (name: string) => COMPACT.replace("control_probe", name);
  assert.deepEqual(run([call("ns.run")], { request }).calls, [
    { name: "run", args: { marker: "a" } },
  ]);
  for (const name of ["ns.exec", "ns__exec", "exec"]) {
    assert.deepEqual(run([call(name)], { request }), { text: call(name), calls: [] }, name);
  }
});
