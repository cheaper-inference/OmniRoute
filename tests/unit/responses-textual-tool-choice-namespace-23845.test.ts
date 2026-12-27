import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23845: a request may offer a flat `exec` next to the `exec` of a namespace. A tool call
// written as text must reach the client as the tool it spells, and only when the client's
// tool_choice permits that tool. These tests take the request through its real translation.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-23845-choice-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { openaiResponsesToOpenAIRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");
const { extractRequestToolMetadata } =
  await import("../../open-sse/handlers/chatCore/requestToolIdentity.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const encoder = new TextEncoder();
const parameters = { type: "object", properties: { cmd: { type: "string" } } };
const FLAT = { type: "function", name: "exec", parameters };
const NAMESPACE = {
  type: "namespace",
  name: "ns",
  tools: [{ type: "function", name: "exec", parameters }],
};
// A tool of its own whose name is how a call may spell the `exec` of the namespace.
const DOTTED_FLAT = { type: "function", name: "ns.exec", parameters };
const DEFAULT_NAMESPACE = { ...NAMESPACE, name: "functions" };
const QUALIFIED_FLAT = { type: "function", name: "functions__exec", parameters };
const TOOL_SEARCH = { type: "tool_search", execution: "client" };
const FORCED_FLAT = { type: "function", name: "exec" };
const FORCED_CHILD = { type: "function", name: "exec", namespace: "ns" };
const OTHER_CHILD = {
  type: "namespace",
  name: "ns",
  tools: [{ type: "function", name: "run", parameters }],
};
const allow = (tool: object) => ({ type: "allowed_tools", mode: "auto", tools: [tool] });

const MARKUP: Record<string, (name: string) => string> = {
  "<function=…>": (name) =>
    `<tool_call><function=${name}><parameter=cmd>ls</parameter></function></tool_call>`,
  JSON: (name) => `<tool_call>{"name":"${name}","arguments":{"cmd":"ls"}}</tool_call>`,
};

/**
 * Translate a Responses request and stream a turn that writes one tool call as text.
 *
 * @param tools - The client's tools.
 * @param toolChoice - The client's tool_choice.
 * @param markup - The text the model writes.
 * @param input - The client's input; a history of calls can name tools that are not offered.
 * @returns The tool of the emitted call as `namespace/name` or `name`, "tool_search_call" for a
 *   native tool search, or "text" when the client got the call as text instead.
 */
async function publish(
  tools: object[] | undefined,
  toolChoice: unknown,
  markup: string,
  input: unknown = "hi"
): Promise<string> {
  const body = openaiResponsesToOpenAIRequest(
    "m",
    { model: "m", input, ...(tools ? { tools } : {}), tool_choice: toolChoice },
    true,
    {}
  ) as Record<string, unknown>;
  const { requestToolIdentityMap } = extractRequestToolMetadata(body);
  const chunk = (delta: object, finish: string | null) =>
    encoder.encode(
      `data: ${JSON.stringify({
        id: "c1",
        object: "chat.completion.chunk",
        model: "m",
        choices: [{ index: 0, delta, finish_reason: finish }],
      })}\n\n`
    );
  const source = new ReadableStream({
    start(controller) {
      controller.enqueue(chunk({ content: markup }, null));
      controller.enqueue(chunk({}, "stop"));
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  const stream = createSSEStream({
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    body,
    clientToolChoice: toolChoice ?? null,
    requestToolIdentityMap,
  });
  const raw = await new Response(source.pipeThrough(stream)).text();
  const events = raw
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  const text = events
    .filter((e) => e.type === "response.output_text.delta")
    .map((e) => e.delta)
    .join("");
  const calls = events
    .filter((e) => e.type === "response.output_item.done")
    .filter((e) => ["function_call", "tool_search_call"].includes(e.item.type))
    .map(({ item }) =>
      item.namespace ? `${item.namespace}/${item.name}` : item.name || item.type
    );
  assert.ok(calls.length <= 1, "at most one call");
  if (calls.length === 1) {
    assert.equal(text, "", "a call that runs leaves no text");
    return calls[0];
  }
  // A JSON call comes back as an <invoke> block, a <function=…> call as the model wrote it. A
  // request that offers no tools gets every text unchanged.
  if (markup.includes("<function=") || !tools?.length) assert.equal(text, markup);
  else assert.match(text, new RegExp(`${JSON.parse(markup.slice(11, -12)).name}[^]*ls`));
  return "text";
}

for (const [label, tools, toolChoice, expected] of [
  [
    "without a choice",
    [FLAT, NAMESPACE],
    undefined,
    { exec: "exec", ns__exec: "ns/exec", "ns.exec": "ns/exec" },
  ],
  [
    "when the flat tool is forced",
    [FLAT, NAMESPACE],
    FORCED_FLAT,
    { exec: "exec", ns__exec: "text", "ns.exec": "text" },
  ],
  [
    "when the namespaced tool is forced",
    [FLAT, NAMESPACE],
    FORCED_CHILD,
    { exec: "text", ns__exec: "ns/exec", "ns.exec": "ns/exec" },
  ],
  [
    "when only the flat tool is allowed",
    [FLAT, NAMESPACE],
    allow(FORCED_FLAT),
    { exec: "exec", ns__exec: "text", "ns.exec": "text" },
  ],
  [
    "when only the namespaced tool is allowed",
    [FLAT, NAMESPACE],
    allow(FORCED_CHILD),
    { ns__exec: "ns/exec", "ns.exec": "ns/exec" },
  ],
  [
    // The request forces no tool it offers, so no call runs, however the model spells it.
    "when a dotted name that is not offered is forced",
    [FLAT, OTHER_CHILD],
    { type: "function", name: "ns.exec" },
    { exec: "text", ns__run: "text", "ns.exec": "text" },
  ],
  [
    "when the namespaced tool is forced next to a flat tool with its dotted name",
    [DOTTED_FLAT, NAMESPACE],
    FORCED_CHILD,
    { ns__exec: "ns/exec", "ns.exec": "text" },
  ],
  [
    "when only the namespaced tool is allowed next to a flat tool with its dotted name",
    [DOTTED_FLAT, NAMESPACE],
    allow(FORCED_CHILD),
    { ns__exec: "ns/exec" },
  ],
  [
    "when the flat tool with the dotted name of a namespaced tool is forced",
    [DOTTED_FLAT, NAMESPACE],
    { type: "function", name: "ns.exec" },
    { ns__exec: "text", "ns.exec": "ns.exec" },
  ],
  [
    // The default namespace keeps the bare name, so the qualified one is another tool.
    "when a tool of the default namespace is forced next to a flat tool with its qualified name",
    [QUALIFIED_FLAT, DEFAULT_NAMESPACE],
    { ...FORCED_CHILD, namespace: "functions" },
    { exec: "functions/exec", "functions.exec": "functions/exec", functions__exec: "text" },
  ],
  [
    "when the flat tool with the qualified name of a default namespace tool is forced",
    [QUALIFIED_FLAT, DEFAULT_NAMESPACE],
    { type: "function", name: "functions__exec" },
    { exec: "text", "functions.exec": "text", functions__exec: "functions__exec" },
  ],
  [
    "when both that flat tool and the default namespace tool are allowed",
    [QUALIFIED_FLAT, DEFAULT_NAMESPACE],
    {
      ...allow({ ...FORCED_CHILD, namespace: "functions" }),
      tools: [
        { ...FORCED_CHILD, namespace: "functions" },
        { type: "function", name: "functions__exec" },
      ],
    },
    { exec: "functions/exec", functions__exec: "functions__exec" },
  ],
  [
    // The request translator forces the flat tool upstream when the namespace does not offer it.
    "when the namespace does not offer the forced tool",
    [FLAT, OTHER_CHILD],
    FORCED_CHILD,
    { exec: "exec", ns__run: "text", "ns.exec": "exec" },
  ],
  [
    "when the forced tool is in the default namespace",
    [FLAT],
    { ...FORCED_CHILD, namespace: "functions" },
    { exec: "exec", "functions.exec": "exec" },
  ],
  [
    "when the request has no flat tool of that name",
    [NAMESPACE],
    FORCED_CHILD,
    { exec: "ns/exec", ns__exec: "ns/exec", "ns.exec": "ns/exec" },
  ],
  [
    "when the request offers the native tool search",
    [FLAT, TOOL_SEARCH],
    undefined,
    { exec: "exec", tool_search: "tool_search_call", "functions.tool_search": "tool_search_call" },
  ],
  [
    "when another tool than the native tool search is forced",
    [FLAT, TOOL_SEARCH],
    FORCED_FLAT,
    { exec: "exec", tool_search: "text" },
  ],
] as Array<[string, object[], unknown, Record<string, string>]>) {
  for (const [form, markup] of Object.entries(MARKUP)) {
    test(`a textual ${form} call reaches the tool it names ${label} (#23845)`, async () => {
      const published: Record<string, string> = {};
      for (const name of Object.keys(expected)) {
        published[name] = await publish(tools, toolChoice, markup(name));
      }
      assert.deepEqual(published, expected);
    });
  }
}

const HISTORY = [
  { role: "user", content: "hi" },
  { type: "function_call", call_id: "c1", name: "exec", namespace: "ns", arguments: "{}" },
  { type: "function_call_output", call_id: "c1", output: "ok" },
];

for (const [form, markup] of Object.entries(MARKUP)) {
  test(`a textual ${form} call to a tool known only from history stays text (#23845)`, async () => {
    for (const tools of [undefined, [], [OTHER_CHILD]]) {
      for (const name of ["ns.exec", "ns__exec", "exec"]) {
        const label = `${name} with ${JSON.stringify(tools)}`;
        assert.equal(await publish(tools, undefined, markup(name), HISTORY), "text", label);
      }
    }
    // The same history does not hold back a tool that the request offers again.
    assert.equal(await publish([NAMESPACE], undefined, markup("ns.exec"), HISTORY), "ns/exec");
  });
}

// The translation makes the names of these tools, so the client's tools[] does not have them.
for (const [name, tool, published] of [
  ["tool_search", TOOL_SEARCH, "tool_search_call"],
  ["shell", { type: "local_shell" }, "functions/shell"],
] as const) {
  const history = [
    { role: "user", content: "hi" },
    { type: "function_call", call_id: "c1", name, namespace: "functions", arguments: "{}" },
    { type: "function_call_output", call_id: "c1", output: "ok" },
  ];
  for (const [form, markup] of Object.entries(MARKUP)) {
    test(`history does not hold back a textual ${form} call to ${tool.type} (#23845)`, async () => {
      for (const tools of [[tool], [FLAT, tool]]) {
        const label = JSON.stringify(tools);
        assert.equal(await publish(tools, undefined, markup(name), history), published, label);
      }
      // Without the tool in the request, the same history does not offer it.
      for (const tools of [undefined, [], [FLAT]]) {
        const label = JSON.stringify(tools);
        assert.equal(await publish(tools, undefined, markup(name), history), "text", label);
      }
    });
  }
}
