import test from "node:test";
import assert from "node:assert/strict";

const { claudeToOpenAIResponse } =
  await import("../../open-sse/translator/response/claude-to-openai.ts");
const { initState } = await import("../../open-sse/translator/index.ts");

type Chunk = {
  usage?: {
    prompt_tokens: number;
    prompt_tokens_details?: { cached_tokens?: number };
  };
};

// The terminal chunk with usage is built at message_stop. A real stream serializes each chunk at
// once; snapshot so later state changes cannot alias it.
function run(events: unknown[]): Chunk[] {
  const state = initState("claude");
  return events.flatMap((event) => {
    const out = claudeToOpenAIResponse(event, state) as Chunk[] | null;
    return out ? (JSON.parse(JSON.stringify(out)) as Chunk[]) : [];
  });
}

const start = (usage: Record<string, number>) => ({
  type: "message_start",
  message: { id: "msg_1", model: "claude-test", usage },
});

test("message_delta that repeats input_tokens without cache fields keeps the cache read in prompt_tokens", () => {
  const out = run([
    start({ input_tokens: 10, cache_read_input_tokens: 1000, output_tokens: 1 }),
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn" },
      usage: { input_tokens: 10, output_tokens: 50 },
    },
    { type: "message_stop" },
  ]);
  const usage = out.at(-1)?.usage;
  assert.equal(usage?.prompt_tokens_details?.cached_tokens, 1000);
  assert.equal(usage?.prompt_tokens, 1010);
});

test("a message_delta that carries its own cache read is not added twice", () => {
  const out = run([
    start({ input_tokens: 10, cache_read_input_tokens: 1000, output_tokens: 1 }),
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn" },
      usage: { input_tokens: 10, cache_read_input_tokens: 1000, output_tokens: 50 },
    },
    { type: "message_stop" },
  ]);
  const usage = out.at(-1)?.usage;
  assert.equal(usage?.prompt_tokens_details?.cached_tokens, 1000);
  assert.equal(usage?.prompt_tokens, 1010);
});

test("a stream without any cache read reports prompt_tokens as before", () => {
  const out = run([
    start({ input_tokens: 10, output_tokens: 1 }),
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn" },
      usage: { input_tokens: 10, output_tokens: 50 },
    },
    { type: "message_stop" },
  ]);
  const usage = out.at(-1)?.usage;
  assert.equal(usage?.prompt_tokens, 10);
  assert.equal(usage?.prompt_tokens_details?.cached_tokens, undefined);
});
