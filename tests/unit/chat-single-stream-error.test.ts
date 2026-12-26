/**
 * When the provider failed in the middle of an answer, a Chat client got two errors: the
 * provider's own, and one the pipe wrote because no finish_reason or [DONE] had passed. The second
 * replaced the cause (a 429 became a 502). /v1beta reads the same Chat stream, so it got both too.
 * The client must get the provider's error once, then the [DONE] that ends a Chat stream.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chat-single-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");
const { createClientTerminalWatcher } = await import("../../open-sse/utils/streamTerminal.ts");
const { transformOpenAISSEToGeminiSSE } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const DONE = "data: [DONE]\n\n";
const data = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const chat = (delta: unknown, finish: string | null = null) =>
  data({
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta, finish_reason: finish }],
  });
const event = (payload: { type: string } & Record<string, unknown>) =>
  `event: ${payload.type}\n${data(payload)}`;

const CHAT_TEXT = chat({ role: "assistant", content: "partial" });
const LIMITED = { message: "slow down", type: "rate_limit_error", code: "rate_limit_exceeded" };
const BEFORE_THE_ERROR: Record<string, string> = {
  text: CHAT_TEXT,
  "the role alone": chat({ role: "assistant", content: "" }),
  "an unfinished tool call": chat({
    role: "assistant",
    tool_calls: [{ index: 0, id: "t1", type: "function", function: { name: "f", arguments: "{" } }],
  }),
};
const CLAUDE_START = event({
  type: "message_start",
  message: { id: "msg_1", type: "message", role: "assistant", content: [] },
});
const CLAUDE_TEXT =
  CLAUDE_START +
  event({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }) +
  event({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "partial" } });

/** Runs the whole path to the client and counts what the pipe reports on its own. */
async function run(options: Record<string, unknown>, parts: Array<string | Error>) {
  let failures = 0;
  let pipeErrors = 0;
  const pending = [...parts];
  const source = new ReadableStream<Uint8Array>({
    async pull(controller) {
      // One part per turn, so the readiness check does not see the whole stream at once.
      await new Promise((resolve) => setTimeout(resolve, 1));
      const part = pending.shift();
      if (part === undefined) controller.close();
      else if (part instanceof Error) controller.error(part);
      else controller.enqueue(new TextEncoder().encode(part));
    },
  });
  const stream = createSSEStream({
    provider: "test-provider",
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    onFailure: () => {
      failures++;
      return false;
    },
    ...options,
  } as never);
  const client = createStreamController({
    provider: "test-provider",
    model: "m",
    clientResponseFormat: options.sourceFormat,
    onError: () => {
      pipeErrors++;
      return true;
    },
  } as never);
  const response = new Response(source, { headers: { "content-type": "text/event-stream" } });
  const text = await new Response(pipeWithDisconnect(response, stream, client)).text();
  return { text, errors: errorsOf(text), failures, pipeErrors };
}

function errorsOf(text: string): Array<Record<string, unknown>> {
  return text
    .split("\n")
    .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice("data:".length)) as { error?: Record<string, unknown> })
    .flatMap((payload) => (payload.error ? [payload.error] : []));
}

const sameFormat = (client: string, parts: Array<string | Error>) =>
  run({ mode: "passthrough", sourceFormat: client, clientResponseFormat: client }, parts);
const fromClaude = (parts: string[]) =>
  run({ mode: "translate", targetFormat: FORMATS.CLAUDE, sourceFormat: FORMATS.OPENAI }, parts);

/** The Chat stream ends with the only error and one [DONE], and the failure is recorded once. */
function assertOneError(result: Awaited<ReturnType<typeof run>>, error: Record<string, unknown>) {
  assert.deepEqual(result.errors, [error], result.text);
  assert.ok(result.text.endsWith(data({ error }) + DONE), result.text);
  assert.equal(result.text.split(DONE).length, 2, "exactly one [DONE]");
  assert.equal(result.failures, 1);
  assert.equal(result.pipeErrors, 0, "the pipe must not report a second failure");
}

/** What the /v1beta route sends for a Chat stream. */
async function asGemini(text: string) {
  const response = new Response(text, { headers: { "content-type": "text/event-stream" } });
  return errorsOf(await transformOpenAISSEToGeminiSSE(response, "m").text());
}

for (const [name, before] of Object.entries(BEFORE_THE_ERROR)) {
  test(`an OpenAI-format provider that fails after ${name} sends Chat one error and [DONE]`, async () => {
    const result = await sameFormat(FORMATS.OPENAI, [before, data({ error: LIMITED })]);
    assertOneError(result, LIMITED);
    assert.deepEqual(await asGemini(result.text), [
      { code: 429, message: "slow down", status: "RESOURCE_EXHAUSTED" },
    ]);
  });
}

test("the provider's own [DONE] after its error does not bring a second one", async () => {
  assertOneError(
    await sameFormat(FORMATS.OPENAI, [CHAT_TEXT, data({ error: LIMITED }), DONE]),
    LIMITED
  );
});

for (const [name, before] of Object.entries({
  text: CLAUDE_TEXT,
  "the role alone": CLAUDE_START,
})) {
  test(`an invalid Claude frame after ${name} sends Chat one error and [DONE]`, async () => {
    // A stop forged inside a ping: the name and the type disagree.
    const forged = `event: ping\n${data({ type: "message_stop" })}`;
    const result = await fromClaude([before, forged]);
    assertOneError(result, {
      message: "Invalid Claude SSE frame",
      type: "server_error",
      code: "invalid_sse_payload",
    });
    assert.equal((await asGemini(result.text)).length, 1);
  });
}

test("a provider error that already carries [DONE] is left as it is", async () => {
  const result = await fromClaude([
    CLAUDE_TEXT,
    event({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } }),
  ]);
  assert.equal(result.errors.length, 1, result.text);
  assert.equal(result.text.split(DONE).length, 2);
});

test("a broken connection with no error before it still gets the pipe's error and [DONE]", async () => {
  const lost = () => new TypeError("terminated");
  // An empty error object is not a failure, so it does not stand in for the real one.
  for (const parts of [[CHAT_TEXT], [CHAT_TEXT, data({ error: {} })]]) {
    const result = await sameFormat(FORMATS.OPENAI, [...parts, lost()]);
    assert.equal(result.errors.length, 1, result.text);
    assert.equal(result.errors[0].message, "terminated");
    assert.ok(result.text.endsWith(DONE), result.text);
    assert.equal(result.pipeErrors, 1);
  }
});

test("clients that do not use [DONE] do not get one after an error", async () => {
  const claude = await sameFormat(FORMATS.CLAUDE, [
    CLAUDE_TEXT,
    event({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } }),
  ]);
  assert.equal(claude.errors.length, 1, claude.text);
  assert.doesNotMatch(claude.text, /\[DONE\]/);
});

test("only a Chat error that nothing followed counts as an ending on an error", () => {
  const error = data({ error: LIMITED });
  const endsOnError = (text: string, format: string = FORMATS.OPENAI) => {
    const watcher = createClientTerminalWatcher(format);
    watcher.note(text);
    return watcher.endedOnError();
  };
  assert.equal(endsOnError(""), false);
  assert.equal(endsOnError(CHAT_TEXT), false);
  assert.equal(endsOnError(CHAT_TEXT + error), true);
  assert.equal(endsOnError(error + CHAT_TEXT), false, "the answer went on");
  assert.equal(endsOnError(error + DONE), false, "the stream already ended");
  assert.equal(endsOnError(error + 'data: {"unfinished'), false, "[DONE] would join that line");
  for (const format of [
    FORMATS.CLAUDE,
    FORMATS.OPENAI_RESPONSES,
    FORMATS.ANTIGRAVITY,
    FORMATS.GEMINI,
  ])
    assert.equal(endsOnError(error, format), false, format);
});
