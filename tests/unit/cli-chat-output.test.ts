import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerChat } from "../../bin/cli/commands/chat.mjs";

async function chat(t: TestContext, response: Response, ...args: string[]) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const program = new Command().exitOverride().option("--output <format>").option("--quiet");
  registerChat(program);
  t.mock.method(globalThis, "fetch", async () => response);
  let output = "";
  const write = t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  try {
    await program.parseAsync(["chat", "hello", "--no-history", "--quiet", ...args], {
      from: "user",
    });
    return output;
  } finally {
    write.mock.restore();
  }
}

test("chat reconstructs split completion events and stops at the done marker", async (t) => {
  const delta = (content: string) =>
    "data: " + JSON.stringify({ choices: [{ delta: { content } }] }) + "\n\n";
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      const encoder = new TextEncoder();
      const first = delta("first");
      controller.enqueue(encoder.encode(": ping\n" + first.slice(0, 12)));
      controller.enqueue(
        encoder.encode(
          first.slice(12) +
            "data: invalid\n\n" +
            delta(" second") +
            "data: [DONE]\n\n" +
            delta("ignored")
        )
      );
      controller.close();
    },
  });
  assert.equal(await chat(t, new Response(body), "--stream"), "first second\n");
});

test("chat ends a completion stream cleanly when only role metadata arrives before EOF", async (t) => {
  const response = new Response('data: {"choices":[{"delta":{"role":"assistant"}}]}\n\n');
  assert.equal(await chat(t, response, "--stream"), "\n");
});

test("chat uses flat Responses text and preserves reported zero usage in Markdown", async (t) => {
  const response = Response.json({
    model: "sample",
    output: [],
    output_text: "answer",
    usage: { total_tokens: 0 },
  });
  const output = await chat(t, response, "--responses-api", "--output", "markdown");
  assert.match(output, /^# Response\n\nanswer\n\n## Metadata/);
  assert.ok(output.includes("- Model: sample"));
  assert.ok(output.includes('- Usage: {"total_tokens":0}'));
});
