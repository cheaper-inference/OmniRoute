import assert from "node:assert/strict";
import test from "node:test";
import { handleComboChat } from "../../open-sse/services/combo.ts";
import { validateResponseQuality } from "../../open-sse/services/combo/validateQuality.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const log = { info() {}, warn() {}, debug() {}, error() {} };
const firstModel = "openai/empty-json-first";
const secondModel = "openai/empty-json-second";
const answer = { text: "Reply from the next target" };

async function runCombo(first: unknown, second: unknown, stream = false) {
  const tried: string[] = [];
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: "hello" }], stream },
    combo: {
      name: "empty-json-test",
      strategy: "priority",
      models: [{ model: firstModel }, { model: secondModel }],
    },
    handleSingleModel: async (_body, model) => {
      tried.push(model);
      return Response.json(model === firstModel ? first : second);
    },
    log,
    settings: {},
    allCombos: [],
  });
  return { tried, status: response.status, body: await response.json() };
}

test("combo tries the next target after HTTP 200 with empty bare text", async () => {
  const result = await runCombo({ text: "" }, answer);

  assert.deepEqual(result.tried, [firstModel, secondModel]);
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, answer);
});

test("combo returns a 502 if every target returns empty JSON with HTTP 200", async () => {
  const result = await runCombo({ text: " " }, { choices: [] });

  assert.deepEqual(result.tried, [firstModel, secondModel]);
  assert.equal(result.status, 502);
  assert.match(result.body.error.message, /empty/i);
});

test("combo validates empty JSON even when the client requests a stream", async () => {
  const result = await runCombo({ text: "" }, answer, true);

  assert.deepEqual(result.tried, [firstModel, secondModel]);
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, answer);
});

test("combo returns a native Claude refusal without calling the next target", async () => {
  const refusal = { type: "message", content: [], stop_reason: "refusal" };
  const result = await runCombo(refusal, answer);

  assert.deepEqual(result.tried, [firstModel]);
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, refusal);
});

test("quality validation rejects empty JSON and empty native generation envelopes", async () => {
  for (const body of [
    null,
    {},
    [],
    { type: "message", content: [{ type: "text", text: " " }], stop_reason: "end_turn" },
    { candidates: [{ content: { parts: [{ text: "" }] }, finishReason: "STOP" }] },
    { output: [] },
  ]) {
    const quality = await validateResponseQuality(Response.json(body), false, log);
    assert.equal(quality.valid, false, JSON.stringify(body));
  }
});

test("quality validation accepts nonempty alternative formats and legitimate empty terminals", async () => {
  for (const body of [
    { choices: [{ text: "Legacy completion", finish_reason: "stop" }] },
    { choices: [{ message: { function_call: { name: "lookup", arguments: "{}" } } }] },
    { type: "message", content: [{ type: "tool_use", id: "tool" }], stop_reason: "tool_use" },
    { type: "message", content: [], stop_reason: "max_tokens" },
    { type: "message", content: [], stop_reason: "refusal" },
    { candidates: [{ content: { parts: [{ inlineData: { data: "aW1hZ2U=" } }] } }] },
    { candidates: [{ finishReason: "SAFETY" }] },
    { output: [{ type: "function_call", name: "lookup", arguments: "{}" }] },
    { data: [{ embedding: [0.1, 0.2] }] },
    { output: [{ url: "https://example.test/image" }] },
    [{ candidates: [{ content: { parts: [{ text: "A JSON array response" }] } }] }],
  ]) {
    const quality = await validateResponseQuality(Response.json(body), false, log);
    assert.equal(quality.valid, true, `${JSON.stringify(body)}: ${quality.reason}`);
  }
});
