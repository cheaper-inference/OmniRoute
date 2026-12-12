import test from "node:test";
import assert from "node:assert/strict";
import type { StreamCompletePayload } from "../../open-sse/utils/streamCompletePayload.ts";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { geminiToOpenAIResponse } =
  await import("../../open-sse/translator/response/gemini-to-openai.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(resetDbInstance);

const enc = new TextEncoder();

type Part = Record<string, unknown>;
type ChatChunk = {
  choices?: Array<{ finish_reason?: string | null; delta?: { tool_calls?: unknown[] } }>;
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
};
const gemini = (
  parts: Part[],
  finishReason?: string,
  usageMetadata = { promptTokenCount: 8, candidatesTokenCount: 4, totalTokenCount: 12 }
) => ({
  candidates: [
    {
      index: 0,
      content: { role: "model", parts },
      ...(finishReason ? { finishReason } : {}),
    },
  ],
  modelVersion: "gemini-2.5-pro",
  responseId: "rid_abc123",
  usageMetadata,
});

const initialUsage = { promptTokenCount: 7, candidatesTokenCount: 2, totalTokenCount: 9 };

// Gemini upstream -> Chat Completions client, through the real stream transform.
async function geminiToChat(
  chunks: unknown[],
  onComplete?: (payload: StreamCompletePayload) => void
): Promise<ChatChunk[]> {
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks)
        controller.enqueue(enc.encode(`data: ${JSON.stringify(chunk)}\n\n`));
      controller.close();
    },
  });
  const text = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "gemini",
        sourceFormat: "openai",
        provider: "gemini",
        model: "gemini-2.5-pro",
        onComplete,
      })
    )
  ).text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)));
}

const finishes = (chunks: ChatChunk[]) =>
  chunks.map((c) => c.choices?.[0]?.finish_reason).filter(Boolean);

test("a repeated Gemini STOP chunk gives a chat client one finish_reason chunk", async () => {
  const out = await geminiToChat([gemini([{ text: "a" }]), gemini([], "STOP"), gemini([], "STOP")]);
  assert.deepEqual(finishes(out), ["stop"]);
  assert.equal(out.filter((chunk) => chunk.usage).length, 1);
});

test("a repeated Gemini finish after a tool call keeps one tool_calls finish", async () => {
  const call = { functionCall: { name: "lookup", args: { q: "x" } } };
  const out = await geminiToChat([gemini([call], "STOP"), gemini([], "STOP")]);
  assert.deepEqual(finishes(out), ["tool_calls"]);
  const calls = out.flatMap((c) => c.choices?.[0]?.delta?.tool_calls ?? []);
  assert.equal(calls.length, 1);
});

test("a single Gemini STOP chunk still ends with one finish_reason and usage", async () => {
  const out = await geminiToChat([gemini([{ text: "a" }]), gemini([], "STOP")]);
  assert.deepEqual(finishes(out), ["stop"]);
  const finish = out.find((c) => c.choices?.[0]?.finish_reason);
  assert.equal(finish?.usage?.prompt_tokens, 8);
});

test("translator: the finish chunk is emitted once per stream state", () => {
  const state: Record<string, unknown> = { toolCalls: new Map() };
  const first = geminiToOpenAIResponse(gemini([{ text: "a" }], "STOP"), state) as ChatChunk[];
  const second = geminiToOpenAIResponse(gemini([], "STOP"), state) as ChatChunk[] | null;
  assert.equal(finishes(first).length, 1);
  assert.equal(finishes(second ?? []).length, 0);
  assert.equal(
    (second ?? []).some((chunk) => chunk.usage?.prompt_tokens === 8),
    true,
    "the usage of the repeated chunk is still forwarded"
  );
  const fresh = geminiToOpenAIResponse(gemini([{ text: "a" }], "STOP"), {
    toolCalls: new Map(),
  }) as ChatChunk[];
  assert.equal(finishes(fresh).length, 1);
});

test("translator: a repeated finish without usage metadata emits no chunk", () => {
  const state = { toolCalls: new Map() };
  geminiToOpenAIResponse(gemini([{ text: "a" }], "STOP"), state);
  const repeated = { ...gemini([], "STOP"), usageMetadata: undefined };
  assert.equal(geminiToOpenAIResponse(repeated, state), null);
});

test("a repeated Gemini STOP delivers updated usage in a Chat usage-only chunk", async () => {
  const out = await geminiToChat([
    gemini([{ text: "hello world" }], "STOP", initialUsage),
    gemini([], "STOP"),
  ]);
  assert.deepEqual(finishes(out), ["stop"]);
  assert.equal(out.find((chunk) => chunk.choices?.[0]?.finish_reason)?.usage?.total_tokens, 9);
  const last = out.at(-1);
  assert.deepEqual(last?.choices, []);
  assert.equal(last?.usage?.prompt_tokens, 8);
  assert.equal(last?.usage?.completion_tokens, 4);
  assert.equal(last?.usage?.total_tokens, 12);
});

test("a repeated Gemini STOP chunk that carries the usage still reaches the call-log usage", async () => {
  let usage: ChatChunk["usage"];
  let loggedUsage: ChatChunk["usage"];
  const withUsage = gemini([], "STOP");
  await geminiToChat(
    [gemini([{ text: "hello world" }], "STOP", initialUsage), withUsage],
    (payload) => {
      usage = payload.usage as ChatChunk["usage"];
      loggedUsage = (payload.callLogResponseBody as Pick<ChatChunk, "usage"> | undefined)?.usage;
    }
  );
  assert.equal(usage?.prompt_tokens, 8);
  assert.equal(usage?.completion_tokens, 4);
  assert.equal(usage?.total_tokens, 12);
  assert.equal(loggedUsage?.prompt_tokens, 8);
  assert.equal(loggedUsage?.completion_tokens, 4);
  assert.equal(loggedUsage?.total_tokens, 12);
});
