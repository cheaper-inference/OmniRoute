import test from "node:test";
import assert from "node:assert/strict";

const { openaiToOpenAIResponsesResponse } =
  await import("../../open-sse/translator/response/openai-responses.ts");
const { initState } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Ev = { event: string; data: { delta?: string; item_id?: string; output_index?: number } };

// Run content deltas through the Chat to Responses stream translator, then a finish chunk.
function run(model: string, contents: string[], finish: "stop" | null = "stop"): Ev[] {
  const state = initState(FORMATS.OPENAI_RESPONSES);
  const events: Ev[] = [];
  const chunks = contents.map((content) => ({
    id: "chatcmpl-think",
    model,
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  }));
  if (finish) {
    chunks.push({
      id: "chatcmpl-think",
      model,
      choices: [{ index: 0, delta: {}, finish_reason: finish }],
      usage: { prompt_tokens: 1, completion_tokens: 1 },
    } as never);
  }
  for (const chunk of chunks)
    events.push(...((openaiToOpenAIResponsesResponse(chunk, state) as Ev[]) ?? []));
  if (!finish) events.push(...((openaiToOpenAIResponsesResponse(null, state) as Ev[]) ?? []));
  return events;
}

const joined = (events: Ev[], name: string) =>
  events
    .filter((event) => event.event === name)
    .map((event) => event.data.delta ?? "")
    .join("");
const text = (events: Ev[]) => joined(events, "response.output_text.delta");
const reasoning = (events: Ev[]) => joined(events, "response.reasoning_summary_text.delta");

const NATIVE = "Qwen/QwQ-32B";

test("a think tag split over deltas is not shown as answer text", () => {
  const events = run(NATIVE, ["<th", "ink>plan</th", "ink>ok"]);
  assert.equal(text(events), "ok");
  assert.equal(reasoning(events), "plan");
});

test("a think tag split at every character gives the same split", () => {
  const events = run(NATIVE, [..."<think>plan</think>ok"]);
  assert.equal(text(events), "ok");
  assert.equal(reasoning(events), "plan");
});

test("an open tag alone at the end of a delta is held until the next delta", () => {
  const events = run(NATIVE, ["Hi <", "think>plan</think>ok"]);
  assert.equal(text(events), "Hi ok");
  assert.equal(reasoning(events), "plan");
});

test("a whole tag in one delta still splits as before", () => {
  const events = run(NATIVE, ["<think>Plan it</think>Done."]);
  assert.equal(text(events), "Done.");
  assert.equal(reasoning(events), "Plan it");
});

test("reasoning text that arrives before the close tag has a reasoning item", () => {
  const events = run(NATIVE, ["<think>plan", "</think>ok"]);
  const withoutItem = events.filter(
    (event) => event.event === "response.reasoning_summary_text.delta" && !event.data.item_id
  );
  assert.deepEqual(withoutItem, []);
});

test("a partial tag at the end of the stream is released as text", () => {
  const events = run(NATIVE, ["Use the <th"]);
  assert.equal(text(events), "Use the <th");
  assert.equal(reasoning(events), "");
});

test("a partial tag inside reasoning at the end of the stream is released as reasoning", () => {
  const events = run(NATIVE, ["<think>plan</th"]);
  assert.equal(reasoning(events), "plan</th");
  assert.equal(text(events), "");
});

test("a model without tag-native reasoning keeps its tags as text, split or not", () => {
  const events = run("gpt-4.1", ["<th", "ink>plan</th", "ink>ok"]);
  assert.equal(text(events), "<think>plan</think>ok");
  assert.equal(reasoning(events), "");
});

test("text with no tag is not delayed or changed on a tag-native model", () => {
  const events = run(NATIVE, ["Hello ", "world", "!"]);
  assert.equal(text(events), "Hello world!");
  assert.equal(reasoning(events), "");
});

test("a closing tag whose opening tag was in the prompt is not shown", () => {
  const events = run(NATIVE, ["long plan", "</think>", "ok"]);
  assert.equal(text(events), "long planok");
  assert.equal(
    events.some((event) => event.event.startsWith("response.reasoning")),
    false
  );
});

test("text that ends an unopened block goes to a reasoning item", () => {
  const events = run(NATIVE, ["the whole plan</think>ok"]);
  assert.equal(text(events), "ok");
  assert.equal(reasoning(events), "the whole plan");
  const delta = events.find((event) => event.event === "response.reasoning_summary_text.delta");
  assert.ok(delta?.data.item_id);
});

test("a second closing tag after a finished block is not shown", () => {
  const events = run(NATIVE, ["<think>a</think>b", "c</think>d"]);
  assert.equal(text(events), "bd");
  assert.equal(reasoning(events), "ac");
});

test("a held tail is released when the stream ends without a finish_reason", () => {
  assert.equal(text(run(NATIVE, ["Use the <th"], null)), "Use the <th");
  assert.equal(reasoning(run(NATIVE, ["<think>plan</th"], null)), "plan</th");
});
