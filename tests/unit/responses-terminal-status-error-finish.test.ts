import test from "node:test";
import assert from "node:assert/strict";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { finalizeResponsesTerminalStatus } =
  await import("../../open-sse/translator/helpers/responsesTerminalStatus.ts");

const enc = new TextEncoder();

type Chunk = Record<string, unknown>;
const chunk = (delta: Chunk, finish: string | null = null): Chunk => ({
  id: "c1",
  object: "chat.completion.chunk",
  created: 1,
  model: "gpt-4.1",
  choices: [{ index: 0, delta, finish_reason: finish }],
});

// Chat Completions upstream -> Responses client, through the real stream transform.
async function chatToResponses(frames: Array<Chunk | string>): Promise<Chunk[]> {
  const source = new ReadableStream({
    start(controller) {
      for (const frame of frames) {
        const data = typeof frame === "string" ? frame : JSON.stringify(frame);
        controller.enqueue(enc.encode(`data: ${data}\n\n`));
      }
      controller.close();
    },
  });
  const text = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "openai",
        sourceFormat: "openai-responses",
        provider: "openai",
        model: "gpt-4.1",
      })
    )
  ).text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)) as Chunk);
}

const TERMINALS = ["response.completed", "response.incomplete", "response.failed"];
const terminals = (events: Chunk[]) => events.filter((e) => TERMINALS.includes(String(e.type)));

test("chat finish_reason error with no error object ends in one response.failed", async () => {
  const events = await chatToResponses([
    chunk({ role: "assistant", content: "x" }),
    chunk({}, "error"),
    "[DONE]",
  ]);
  const ends = terminals(events);
  assert.deepEqual(
    ends.map((e) => e.type),
    ["response.failed"]
  );
  const response = ends[0].response as Record<string, unknown>;
  assert.equal(response.status, "failed");
  const error = response.error as Record<string, unknown>;
  assert.equal(typeof error.message, "string");
  assert.equal(typeof error.code, "string");
});

test("chat finish_reason stop still ends in response.completed", async () => {
  const events = await chatToResponses([
    chunk({ role: "assistant", content: "x" }),
    chunk({}, "stop"),
    "[DONE]",
  ]);
  const ends = terminals(events);
  assert.deepEqual(
    ends.map((e) => e.type),
    ["response.completed"]
  );
  assert.equal((ends[0].response as Record<string, unknown>).status, "completed");
});

test("finalizeResponsesTerminalStatus maps finish_reason error to failed", () => {
  const response: Record<string, unknown> = { status: "completed", error: null };
  assert.equal(finalizeResponsesTerminalStatus(response, "error"), "response.failed");
  assert.equal(response.status, "failed");
  assert.equal(typeof (response.error as Record<string, unknown>).message, "string");
});

test("finalizeResponsesTerminalStatus keeps an error object the caller already set", () => {
  const error = { code: "rate_limit_exceeded", message: "slow down" };
  const response: Record<string, unknown> = { status: "failed", error };
  assert.equal(finalizeResponsesTerminalStatus(response, "error"), "response.failed");
  assert.equal(response.error, error);
});

test("finalizeResponsesTerminalStatus keeps length, content_filter, stop and upstream error", () => {
  const length: Record<string, unknown> = { status: "completed" };
  assert.equal(finalizeResponsesTerminalStatus(length, "length"), "response.incomplete");
  assert.deepEqual(length.incomplete_details, { reason: "max_output_tokens" });
  const filtered: Record<string, unknown> = { status: "completed" };
  assert.equal(finalizeResponsesTerminalStatus(filtered, "content_filter"), "response.incomplete");
  const stop: Record<string, unknown> = { status: "completed" };
  assert.equal(finalizeResponsesTerminalStatus(stop, "stop"), "response.completed");
  assert.equal(stop.status, "completed");
  assert.equal(finalizeResponsesTerminalStatus({}, "stop", true), "response.failed");
});
