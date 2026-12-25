import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("cmd-claude-fallback");
const { buildRequest, handleChat, resetStorage, seedConnection } = harness;
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  await resetStorage();
  await seedConnection("command-code", { apiKey: "sk-test-0000" });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const cliStream = [
  { type: "text-delta", text: "Hello from the fallback" },
  { type: "finish", finishReason: "stop", totalUsage: { inputTokens: 5, outputTokens: 4 } },
]
  .map((event) => `data: ${JSON.stringify(event)}\n\n`)
  .join("");

async function ask(stream: boolean) {
  const paths: string[] = [];
  globalThis.fetch = async (url) => {
    const { pathname } = new URL(String(url));
    paths.push(pathname);
    if (pathname === "/alpha/generate") {
      return new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } });
    }
    return Response.json({ error: { message: "upgrade_required" } }, { status: 403 });
  };
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: "command-code/claude-sonnet-4-6",
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const text = await response.text();
  assert.ok(paths.includes("/alpha/generate"), `fallback not used: ${paths.join(", ")}`);
  return { status: response.status, text };
}

test("a streamed Claude request on the CLI fallback gets a Claude stream", async () => {
  const { status, text } = await ask(true);

  assert.equal(status, 200, text);
  assert.doesNotMatch(text, /Invalid Claude SSE frame/);
  assert.match(text, /event: message_start/);
  assert.match(text, /Hello from the fallback/);
  assert.match(text, /event: message_stop/);
});

test("a non-stream Claude request on the CLI fallback gets a Claude message", async () => {
  const { status, text } = await ask(false);

  assert.equal(status, 200, text);
  const message = JSON.parse(text) as {
    type: string;
    content: Array<{ text?: string }>;
    stop_reason: string;
    usage: { input_tokens: number; output_tokens: number };
  };
  assert.equal(message.type, "message", text);
  assert.equal(message.content[0].text, "Hello from the fallback");
  assert.equal(message.stop_reason, "end_turn");
  assert.deepEqual([message.usage.input_tokens, message.usage.output_tokens], [5, 4]);
});

test("a non-stream Chat request on the fallback of a Claude model keeps its reply", async () => {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } })
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });

  const response = await handleChat(
    buildRequest({
      body: {
        model: "command-code/claude-sonnet-4-6",
        stream: false,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const body = (await response.json()) as {
    choices: Array<{ message: { content: string }; finish_reason: string }>;
    usage: { prompt_tokens: number; completion_tokens: number };
  };

  assert.equal(body.choices[0].message.content, "Hello from the fallback");
  assert.equal(body.choices[0].finish_reason, "stop");
  assert.deepEqual([body.usage.prompt_tokens, body.usage.completion_tokens], [5, 4]);
});

test("a streamed Chat request on the fallback of a Claude model gets the reply", async () => {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } })
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });

  const response = await handleChat(
    buildRequest({
      body: {
        model: "command-code/claude-sonnet-4-6",
        stream: true,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const text = await response.text();

  assert.doesNotMatch(text, /Invalid Claude SSE frame/);
  assert.match(text, /Hello from the fallback/);
  assert.match(text, /"finish_reason":"stop"/);
});
