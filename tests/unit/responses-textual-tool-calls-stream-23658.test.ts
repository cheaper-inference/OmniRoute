import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23658 through the stream entry point: textual tool-call promotion follows the CLIENT's
// tool_choice, not the provider-shaped request body the stream state is built from.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-23658-stream-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const textEncoder = new TextEncoder();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const sse = (event: object) => `data: ${JSON.stringify(event)}\n\n`;
const chatChunk = (delta: object, finish: string | null = null) =>
  sse({
    id: "c1",
    object: "chat.completion.chunk",
    model: "m",
    choices: [{ index: 0, delta, finish_reason: finish }],
    ...(finish ? { usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } } : {}),
  });

const textualCall = (name: string) =>
  `<invoke name="${name}">\n<parameter name="cmd">echo hello</parameter>\n</invoke>`;

// The upstream body as a request adapter left it: tools kept, tool_choice dropped.
const upstreamBody = {
  model: "m",
  messages: [{ role: "user", content: "hi" }],
  tools: [
    { type: "function", function: { name: "exec_command", parameters: { type: "object" } } },
    { type: "function", function: { name: "read_file", parameters: { type: "object" } } },
  ],
};

/**
 * Run a Chat upstream turn that writes one textual tool call through createSSEStream for a
 * Responses client.
 *
 * @param name - The tool name written in the markup.
 * @param clientToolChoice - The client's tool_choice, as the streaming tail passes it.
 * @returns The names of the function_call items emitted, and the visible text.
 */
async function runStream(
  name: string,
  clientToolChoice: unknown,
  body: object = upstreamBody
): Promise<{ calls: string[]; text: string }> {
  const source = new ReadableStream({
    start(controller) {
      controller.enqueue(textEncoder.encode(chatChunk({ content: textualCall(name) })));
      controller.enqueue(textEncoder.encode(chatChunk({}, "stop")));
      controller.enqueue(textEncoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  const stream = createSSEStream({
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    body,
    clientToolChoice,
  });
  const raw = await new Response(source.pipeThrough(stream)).text();
  const calls: string[] = [];
  let text = "";
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(line.slice(6));
    } catch {
      continue;
    }
    if (data.type === "response.output_text.delta") text += String(data.delta);
    const item = data.item as { type?: string; name?: string } | undefined;
    if (data.type === "response.output_item.done" && item?.type === "function_call") {
      calls.push(String(item.name));
    }
  }
  return { calls, text };
}

test('the client\'s tool_choice "none" keeps a textual call as text (#23658)', async () => {
  const { calls, text } = await runStream("exec_command", "none");
  assert.deepEqual(calls, []);
  assert.match(text, /<invoke name="exec_command">[\s\S]*echo hello/);
});

test("the client's forced function limits promotion after an adapter drops the choice (#23658)", async () => {
  const toolChoice = { type: "function", name: "read_file" };
  const other = await runStream("exec_command", toolChoice);
  assert.deepEqual(other.calls, []);
  assert.match(other.text, /<invoke name="exec_command">/);

  const forced = await runStream("read_file", toolChoice);
  assert.deepEqual(forced.calls, ["read_file"]);
});

test("a client without tool_choice promotes any declared tool (#23658)", async () => {
  const { calls, text } = await runStream("exec_command", null);
  assert.deepEqual(calls, ["exec_command"]);
  assert.equal(text, "");
});

test('the client\'s tool_choice "local_shell" promotes only the shell tool (#23658)', async () => {
  // The request translator forces Chat's tool_choice to the "shell" function for local_shell.
  const withShell = {
    ...upstreamBody,
    tools: [
      ...upstreamBody.tools,
      { type: "function", function: { name: "shell", parameters: { type: "object" } } },
    ],
  };
  const other = await runStream("exec_command", { type: "local_shell" }, withShell);
  assert.deepEqual(other.calls, []);
  assert.match(other.text, /<invoke name="exec_command">/);

  const shell = await runStream("shell", { type: "local_shell" }, withShell);
  assert.deepEqual(shell.calls, ["shell"]);
});
