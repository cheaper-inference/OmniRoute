import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// What OmniRoute records when a Claude model of Command Code answers from the CLI endpoint: the
// executor translates that answer, and the outer request alone does the bookkeeping.
const harness = await createChatPipelineHarness("cmd-claude-accounting");
const { buildRequest, getLatestCallLog, handleChat, resetStorage, seedConnection, waitFor } =
  harness;
const history = await import("../../src/lib/usage/usageHistory.ts");
const originalFetch = globalThis.fetch;

const MODEL = "claude-sonnet-4-6";
const KEY = `${MODEL} (command-code)`;

test.beforeEach(async () => {
  await resetStorage();
  history.clearPendingRequests();
  await seedConnection("command-code", { apiKey: "sk-test-0000" });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  history.clearPendingRequests();
  await harness.cleanup();
});

type CliEvent = Record<string, unknown>;

const finish: CliEvent = {
  type: "finish",
  finishReason: "stop",
  totalUsage: {
    inputTokens: 100,
    outputTokens: 20,
    inputTokenDetails: { cacheReadTokens: 60, cacheWriteTokens: 30 },
    outputTokenDetails: { reasoningTokens: 7 },
  },
};
const answer: CliEvent[] = [{ type: "text-delta", text: "Hello from the fallback" }, finish];

/** The Messages endpoint refuses, the CLI endpoint answers with `events`. */
async function ask(stream: boolean, events: CliEvent[], extra: Record<string, unknown> = {}) {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(""))
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: `command-code/${MODEL}`,
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: "Say hello." }],
        ...extra,
      },
    })
  );
  const text = await response.text().catch((error: Error) => `stream failed: ${error.message}`);
  return { status: response.status, text };
}

test("a non-stream Claude client keeps the reasoning count in the call log", async () => {
  const { status, text } = await ask(false, answer);
  assert.equal(status, 200, text);
  assert.equal(JSON.parse(text).usage.output_tokens_details?.thinking_tokens, 7, text);

  const log = await waitFor(getLatestCallLog, 10_000);
  assert.ok(log, "the call log was not written");
  assert.deepEqual([log.tokens.in, log.tokens.out, log.tokens.reasoning], [100, 20, 7]);
});

for (const stream of [false, true]) {
  test(`a Claude client gets a thinking block only when it asked for one (stream: ${stream})`, async () => {
    const events = [{ type: "reasoning-delta", text: "They want a greeting." }, ...answer];

    const plain = await ask(stream, events);
    assert.equal(plain.status, 200, plain.text);
    assert.match(plain.text, /Hello from the fallback/);
    assert.doesNotMatch(plain.text, /They want a greeting/);

    const thinking = await ask(stream, events, {
      max_tokens: 4096,
      thinking: { type: "enabled", budget_tokens: 1024 },
    });
    assert.equal(thinking.status, 200, thinking.text);
    assert.match(thinking.text, /"type":"thinking"/);
    assert.match(thinking.text, /They want a greeting/);
  });
}

test("a streamed answer ends only its own pending request", async () => {
  // Another request for the same model is still running.
  history.trackPendingRequest(MODEL, "command-code", null, true);
  assert.equal(history.getPendingRequests().byModel[KEY], 1);

  const { status, text } = await ask(true, answer);
  assert.equal(status, 200, text);
  assert.match(text, /Hello from the fallback/);

  assert.equal(history.getPendingRequests().byModel[KEY], 1);
});

test("a stream that the translation refuses is recorded as a failure and leaves no pending row", async () => {
  history.trackPendingRequest(MODEL, "command-code", null, true);

  // No text and no tool call: the translated Claude stream has no content block.
  const { text } = await ask(true, [finish]);
  assert.doesNotMatch(text, /event: message_stop/);

  const log = await waitFor(getLatestCallLog, 10_000);
  assert.ok(log, "the failure was not recorded");
  assert.ok(log.status >= 500, `${log.status} ${text}`);
  assert.equal(history.getPendingRequests().byModel[KEY], 1);
  assert.deepEqual(Object.keys(history.getPendingRequests().byAccount), []);
});
