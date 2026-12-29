/**
 * A gateway refuses the object form of `response_format.json_schema`, and the retry asks for the
 * schema in the prompt. The client is told in a response header. The semantic cache stores the
 * body only, so such an answer is not cached: a later answer never loses the header.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("schema-refusal-cache-warning");
const { buildRequest, handleChat, resetStorage, seedConnection } = harness;

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

const MODEL = "fireworks/accounts/fireworks/models/strict-test";
const SCHEMA = { type: "object", properties: { a: { type: "string" } } };
const REFUSAL = JSON.stringify({
  detail: [
    {
      type: "string_type",
      loc: ["body", "response_format", "json_schema"],
      msg: "Input should be a valid string",
    },
  ],
});

type Sent = {
  response_format?: { type?: string; json_schema?: unknown };
  messages: Array<{ content?: unknown }>;
};

/** A gateway that refuses the object form (when `strict`) and answers everything else. */
function gateway(strict: boolean, stream: boolean, delayMs = 0) {
  const sent: Sent[] = [];
  globalThis.fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body)) as Sent;
    sent.push(body);
    if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs));
    if (strict && body.response_format?.json_schema) {
      return new Response(REFUSAL, {
        status: 422,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!stream) return harness.buildOpenAIResponse('{"a":"x"}', "strict-test");
    const chunk = (delta: unknown, finish_reason: string | null) =>
      `data: ${JSON.stringify({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta, finish_reason }],
      })}\n\n`;
    return new Response(
      chunk({ content: '{"a":"x"}' }, null) + chunk({}, "stop") + "data: [DONE]\n\n",
      { headers: { "Content-Type": "text/event-stream" } }
    );
  };
  return sent;
}

async function ask(stream: boolean) {
  const response = await handleChat(
    buildRequest({
      body: {
        model: MODEL,
        stream,
        temperature: 0,
        messages: [{ role: "user", content: "hi" }],
        response_format: { type: "json_schema", json_schema: { name: "answer", schema: SCHEMA } },
      },
    })
  );
  assert.equal(response.status, 200);
  await response.text();
  // A streamed answer is stored after its last byte.
  await new Promise((resolve) => setTimeout(resolve, 100));
  return response.headers;
}

for (const stream of [false, true]) {
  test(`stream=${stream}: an accepted schema answer is cached`, async () => {
    await seedConnection("fireworks", { apiKey: "test-key" });
    const sent = gateway(false, stream);
    await ask(stream);
    const second = await ask(stream);
    assert.equal(second.get("x-omniroute-cache"), "HIT");
    assert.equal(sent.length, 1);
  });

  test(`stream=${stream}: a downgraded answer keeps its warning on the next request`, async () => {
    await seedConnection("fireworks", { apiKey: "test-key" });
    const sent = gateway(true, stream);
    for (const headers of [await ask(stream), await ask(stream)]) {
      assert.equal(headers.get("x-omniroute-dropped-fields"), "response_format.json_schema");
    }
    assert.equal(sent.length, 4);
  });
}

test("two identical requests at the same time: each answer keeps the warning", async () => {
  await seedConnection("fireworks", { apiKey: "test-key" });
  const sent = gateway(true, false, 200);
  const all = await Promise.all([ask(false), ask(false)]);
  // One refusal and one retry for both: the second request joined the first one's call.
  assert.equal(sent.length, 2);
  for (const headers of all) {
    assert.equal(headers.get("x-omniroute-dropped-fields"), "response_format.json_schema");
  }
});

test("a Responses request with text.format still carries its schema on the retry", async () => {
  await seedConnection("fireworks", { apiKey: "test-key" });
  const sent = gateway(true, false);
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      body: {
        model: MODEL,
        stream: false,
        input: "hi",
        text: { format: { type: "json_schema", name: "answer", schema: SCHEMA } },
      },
    })
  );
  assert.equal(response.status, 200);
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[1].response_format, { type: "json_object" });
  assert.ok(JSON.stringify(sent[1].messages[0].content).includes('\\"properties\\"'));
});
