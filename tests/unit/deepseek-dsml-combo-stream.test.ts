import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-dsml-combo-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const alias = "daily-assistant";
const tool = { type: "function", function: { name: "lookup" } };
const invoke =
  '<|DSML|invoke name="lookup">' +
  '<|DSML|parameter name="query" string="true">42</|DSML|parameter>' +
  '<|DSML|parameter name="limit" string="false">2</|DSML|parameter>' +
  "</|DSML|invoke>";

type Delta = {
  content?: string;
  tool_calls?: { index: number; id: string; function: { name: string; arguments: string } }[];
};

type FixtureOptions = {
  provider?: string;
  model?: string;
  tools?: (typeof tool)[];
  toolChoice?: string | { type: "function"; function: { name: string } };
  finish?: string | null;
  responseFormat?: "openai" | "openai-responses";
};

async function readComboMember(
  contents: (string | Delta)[],
  {
    provider = "deepseek",
    model = "deepseek-v4-flash",
    tools = [tool],
    toolChoice = "auto",
    finish = "stop",
    responseFormat = "openai",
  }: FixtureOptions = {}
) {
  const encoder = new TextEncoder();
  const frames = contents.map((content) => ({
    delta: typeof content === "string" ? { content } : content,
    finish_reason: null,
  }));
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const [choice, separator] of [
        ...frames.map((frame) => [frame, "\n\n"] as const),
        ...(finish ? [[{ delta: {}, finish_reason: finish }, ""] as const] : []),
      ]) {
        const payload = {
          id: "chatcmpl-combo-dsml",
          object: "chat.completion.chunk",
          model: alias,
          choices: [{ index: 0, ...choice }],
        };
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}${separator}`));
      }
      controller.close();
    },
  });
  const output = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: responseFormat === "openai" ? "passthrough" : "translate",
        clientResponseFormat: responseFormat,
        targetFormat: "openai",
        sourceFormat: responseFormat,
        provider,
        model,
        body: { model: alias, tools, tool_choice: toolChoice },
      })
    )
  ).text();
  return output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
}

async function throughComboMember(contents: (string | Delta)[], options?: FixtureOptions) {
  const frames = await readComboMember(contents, options);
  const choices: { delta: Delta; finish_reason: string | null }[] = frames.flatMap(
    (frame) => frame.choices ?? []
  );
  return {
    text: choices.map(({ delta }) => delta.content ?? "").join(""),
    calls: choices.flatMap(({ delta }) => delta.tool_calls ?? []),
    finish: choices.map(({ finish_reason }) => finish_reason).filter(Boolean),
  };
}

test("reassembles a declared DSML call from a DeepSeek member behind a combo alias", async () => {
  const example = "Example: `" + invoke + "`\n";
  const envelope = `<|DSML|calls>${invoke}</|DSML|calls>`;
  const output = await throughComboMember([example, "<", ...envelope.slice(1).match(/.{1,7}/g)!]);

  assert.equal(output.calls.length, 1, `expected a structured call, got ${JSON.stringify(output)}`);
  assert.equal(output.calls[0].index, 0);
  assert.ok(output.calls[0].id);
  assert.equal(output.calls[0].function.name, "lookup");
  assert.deepEqual(JSON.parse(output.calls[0].function.arguments), { query: "42", limit: 2 });
  assert.equal(output.text, example);
  assert.deepEqual(output.finish, ["tool_calls"]);
});

test("preserves undeclared, disabled, quoted and unrelated DSML as visible text", async () => {
  const scenarios: [string, Parameters<typeof throughComboMember>[1]][] = [
    [invoke.replace('name="lookup"', 'name="other"'), {}],
    [invoke, { tools: [] }],
    [invoke, { toolChoice: "none" }],
    [invoke, { toolChoice: { type: "function", function: { name: "other" } } }],
    [`Example:\n\`\`\`xml\n${invoke}\n\`\`\``, {}],
    [`Example:\n~~~xml\n${invoke}`, {}],
    [invoke, { provider: "openai", model: "gpt-4o" }],
    [invoke.slice(0, -4), {}],
    [invoke, { finish: "length" }],
    [invoke, { finish: null }],
  ];
  for (const [content, options] of scenarios) {
    const output = await throughComboMember([...content], options);
    // A stream cut with no finish now ends in one error frame instead of a faked `stop`.
    const finish = options?.finish === null ? [] : [options?.finish ?? "stop"];
    assert.deepEqual(output, { text: content, calls: [], finish });
  }
});

test("converts spaced full-width DSML into a Responses API function call", async () => {
  const variant = invoke.replaceAll("|DSML|", "｜｜ DSML ｜｜ ").replaceAll("</", "< / ");
  const events = await readComboMember([...variant], {
    provider: "openai-compatible-remote",
    model: "deepseek-ai/deepseek-v4-flash",
    responseFormat: "openai-responses",
  });
  const calls = events
    .filter(
      (event) => event.type === "response.output_item.done" && event.item.type === "function_call"
    )
    .map((event) => ({ name: event.item.name, args: JSON.parse(event.item.arguments) }));
  assert.deepEqual(calls, [{ name: "lookup", args: { query: "42", limit: 2 } }]);
  assert.equal(events.filter((event) => event.type === "response.completed").length, 1);
});

test("keeps a native tool call as the sole executable call in a mixed stream", async () => {
  const native = { index: 0, id: "call_native", function: { name: "lookup", arguments: "{}" } };
  const output = await throughComboMember([invoke, { tool_calls: [native] }]);
  assert.deepEqual(
    output.calls.map(({ id }) => id),
    [native.id]
  );
  assert.equal(output.text, invoke);
  assert.deepEqual(output.finish, ["tool_calls"]);
});
