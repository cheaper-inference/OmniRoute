/**
 * #23854 — ChatGPT can refuse a turn inside a 200 stream, right after the opening events. While
 * nothing useful was sent, the gate must answer 429, so that another account can take the turn.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { ensureStreamReadiness } from "../../open-sse/utils/streamReadiness.ts";

const CODE = "subscription_sharing_usage_limit_exceeded";
const SENTENCE =
  "The ChatGPT user has reached their Subscription Sharing usage limit. Ask the user to try again after their usage limit resets or use an API key instead.";
const encoder = new TextEncoder();

function event(type: string, payload: Record<string, unknown> = {}): string {
  return `event: ${type}\ndata: ${JSON.stringify({ type, ...payload })}\n\n`;
}

const created = event("response.created", { response: { id: "resp_1", status: "in_progress" } });
const inProgress = event("response.in_progress", {
  response: { id: "resp_1", status: "in_progress" },
});
const failed = (error: Record<string, unknown>) =>
  event("response.failed", { response: { id: "resp_1", status: "failed", error } });
const refusal = failed({ type: "invalid_request_error", code: CODE, message: SENTENCE });
const reasoning = event("response.output_item.added", {
  output_index: 0,
  item: { id: "rs_1", type: "reasoning", summary: [] },
});
const text = (delta: string) => event("response.output_text.delta", { item_id: "msg_1", delta });

/** A stream that sends the chunks at once and, unless `open`, ends. */
function upstream(chunks: string[], open = false) {
  let controller!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      controller = c;
      for (const chunk of chunks) c.enqueue(encoder.encode(chunk));
      if (!open) c.close();
    },
  });
  const response = new Response(body, { headers: { "content-type": "text/event-stream" } });
  return {
    response,
    send: (chunk: string) => controller.enqueue(encoder.encode(chunk)),
    end: () => controller.close(),
    fail: (reason: unknown) => controller.error(reason),
  };
}

const OPTIONS = { timeoutMs: 5_000, provider: "chatgpt", planRefusalProbeMs: 1_000 };

for (const [name, chunks] of [
  ["after response.created", [created, refusal]],
  ["after two opening events", [created, inProgress, refusal]],
  ["as the first event", [refusal]],
  ["split across chunks", [created, refusal.slice(0, 90), refusal.slice(90)]],
  ["without a final blank line", [created, refusal.trimEnd()]],
  ["with the sentence and no code", [created, failed({ message: SENTENCE })]],
  ["as an error event", [created, event("error", { code: CODE, message: SENTENCE })]],
  ["as a first error event", [event("error", { error: { message: SENTENCE } })]],
] as Array<[string, string[]]>) {
  test(`the plan refusal ${name} becomes a 429`, async () => {
    const result = await ensureStreamReadiness(upstream(chunks).response, OPTIONS);

    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.response.status, 429);
    assert.equal(result.type, "rate_limit_error");
    assert.equal(result.upstreamFailure, true);
    assert.equal(result.reason, SENTENCE);
  });
}

test("opening events that echo long instructions do not hide the refusal", async () => {
  const long = event("response.created", { response: { instructions: "x".repeat(200_000) } });
  const result = await ensureStreamReadiness(upstream([long, refusal]).response, OPTIONS);

  assert.equal(result.ok, false);
});

test("the first event after the opening ones is handed over at once", async () => {
  const source = upstream([created, inProgress, reasoning], true);
  const startedAt = Date.now();
  const result = await ensureStreamReadiness(source.response, {
    ...OPTIONS,
    planRefusalProbeMs: 60_000,
  });

  assert.equal(result.ok, true);
  assert.ok(Date.now() - startedAt < 900, "reasoning must not wait for the probe to expire");
  source.send(text("hello"));
  source.end();
  assert.equal(await result.response.text(), created + inProgress + reasoning + text("hello"));
});

test("a slow turn is handed over when the probe expires and loses no byte", async () => {
  const source = upstream([created], true);
  const result = await ensureStreamReadiness(source.response, {
    ...OPTIONS,
    planRefusalProbeMs: 20,
  });

  assert.equal(result.ok, true);
  source.send(text("late"));
  source.end();
  assert.equal(await result.response.text(), created + text("late"));
});

test("a client that leaves during the wait ends the request as disconnected", async () => {
  const source = upstream([created], true);
  const client = new AbortController();
  const pending = ensureStreamReadiness(source.response, { ...OPTIONS, signal: client.signal });
  await new Promise((resolve) => setTimeout(resolve, 20));
  client.abort();
  source.fail(client.signal.reason);
  const result = await pending;

  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "client_disconnected");
  assert.equal(result.response.status, 499);
});

test("a client that left before the wait ran out ends the request as disconnected", async () => {
  const source = upstream([created], true);
  const client = new AbortController();
  const pending = ensureStreamReadiness(source.response, {
    ...OPTIONS,
    planRefusalProbeMs: 40,
    signal: client.signal,
  });
  await new Promise((resolve) => setTimeout(resolve, 5));
  // The event is read, and the wait is over by the time the gate looks at the clock again.
  client.abort();
  source.send(inProgress);
  const until = Date.now() + 60;
  while (Date.now() < until);
  const result = await pending;

  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "client_disconnected");
  assert.equal(result.response.status, 499);
});

for (const [name, chunk, ends] of [
  ["in a chunk", refusal, false],
  ["at the end of the stream", refusal.trimEnd(), true],
] as Array<[string, string, boolean]>) {
  test(`a refusal read ${name} after the client left ends the request as disconnected`, async () => {
    const source = upstream([created], true);
    const client = new AbortController();
    const pending = ensureStreamReadiness(source.response, { ...OPTIONS, signal: client.signal });
    await new Promise((resolve) => setTimeout(resolve, 20));
    client.abort();
    source.send(chunk);
    if (ends) source.end();
    const result = await pending;

    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "client_disconnected");
    assert.equal(result.response.status, 499);
  });
}

test("an upstream that drops during the wait is handed over with its error", async () => {
  const source = upstream([created], true);
  const pending = ensureStreamReadiness(source.response, OPTIONS);
  await new Promise((resolve) => setTimeout(resolve, 20));
  source.fail(new Error("socket hang up"));
  const result = await pending;

  assert.equal(result.ok, true);
  await assert.rejects(result.response.text(), /socket hang up/);
});

for (const [name, chunks] of [
  ["a turn that ends after the opening event", [created]],
  ["another failure", [created, failed({ code: "server_error", message: "Synthetic failure" })]],
  ["an answer that quotes the sentence", [created, text(SENTENCE)]],
] as Array<[string, string[]]>) {
  test(`${name} is passed on unchanged`, async () => {
    const result = await ensureStreamReadiness(upstream(chunks).response, OPTIONS);

    assert.equal(result.ok, true);
    assert.equal(await result.response.text(), chunks.join(""));
  });
}

test("without the probe the refusal still goes through, as the empty-turn retry expects", async () => {
  const result = await ensureStreamReadiness(upstream([created, refusal]).response, {
    timeoutMs: 5_000,
    provider: "chatgpt",
  });

  assert.equal(result.ok, true);
  assert.equal(await result.response.text(), created + refusal);
});
