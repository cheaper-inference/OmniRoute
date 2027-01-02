import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerStream } from "../../bin/cli/commands/stream.mjs";

function setup(t: TestContext, body: ReadableStream<Uint8Array>) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const program = new Command().exitOverride().option("--output <format>");
  registerStream(program);
  t.mock.method(globalThis, "fetch", async () => new Response(body));
  let output = "";
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  return { program, read: () => output };
}

test("stream reassembles UTF-8 and SSE lines and resumes after malformed JSON", async (t) => {
  const events = [
    { delta: "Café " },
    { type: "response.in_progress" },
    { output_text: { delta: "🌍" } },
  ];
  const lines = [
    ": keepalive",
    "event: response.output_text.delta",
    "data: " + JSON.stringify(events[0]),
    "data: {invalid",
    "data: " + JSON.stringify(events[1]),
    "data: " + JSON.stringify(events[2]),
    "data: [DONE]",
    "",
  ];
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const byte of new TextEncoder().encode(lines.join("\r\n\r\n"))) {
        controller.enqueue(Uint8Array.of(byte));
      }
      controller.close();
    },
  });
  const { program, read } = setup(t, body);
  const listeners = process.listeners("SIGINT");
  await program.parseAsync(["stream", "hello", "--responses-api", "--output", "json"], {
    from: "user",
  });
  const result = JSON.parse(read());
  assert.deepEqual(result.chunks, events);
  assert.equal(result.content, "Café 🌍");
  assert.deepEqual(process.listeners("SIGINT"), listeners);
});

test("stream propagates a reader failure and removes its interrupt handler", async (t) => {
  const failure = new Error("interrupted stream");
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(failure);
    },
  });
  const { program, read } = setup(t, body);
  const listeners = process.listeners("SIGINT");
  await assert.rejects(
    program.parseAsync(["stream", "hello", "--output", "json"], { from: "user" }),
    failure
  );
  assert.deepEqual(process.listeners("SIGINT"), listeners);
  assert.equal(read(), "");
});
