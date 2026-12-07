import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// RESPONSES_ITEM_REFERENCE_RESOLVE end to end through handleChat: items served to one API key
// are expanded when the same key later sends them back as item_reference.

const h = await createChatPipelineHarness("responses-item-reference");
const { buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } = h;
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const FLAG = "RESPONSES_ITEM_REFERENCE_RESOLVE";

const ANSWER = 'Paris is the capital of France.\nSecond line with \u2713 and "quotes".';

function responsesSSE(text: string, id = "resp_served_1") {
  const output = [
    {
      id: "msg_served_1",
      type: "message",
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text, annotations: [] }],
    },
  ];
  return new Response(
    [
      `data: ${JSON.stringify({
        type: "response.completed",
        response: { id, object: "response", status: "completed", model: "gpt-5.5", output },
      })}`,
      "",
      "data: [DONE]",
      "",
    ].join("\n"),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

type Item = { type?: string; content?: Array<{ text?: unknown }> };
type Call = { body: { input?: Item[] } };
let calls: Call[] = [];

test.beforeEach(async () => {
  await resetStorage();
  flagsDb.removeFeatureFlagOverride(FLAG);
  calls = [];
  await seedConnection("codex", {
    apiKey: "sk-test-synthetic",
    providerSpecificData: { openaiStoreEnabled: false },
  });
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    calls.push({ body: init.body ? JSON.parse(String(init.body)) : null });
    return responsesSSE(ANSWER);
  }) as typeof fetch;
});

test.after(() => h.cleanup());

async function post(authKey: string | null, input: unknown, stream = false) {
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey,
      body: { model: "codex/gpt-5.5", stream, input },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  return text;
}

const userTurn = (text: string) => ({
  type: "message",
  role: "user",
  content: [{ type: "input_text", text }],
});

function sentTexts(call: Call): string[] {
  return (call.body.input ?? []).flatMap((item) =>
    Array.isArray(item.content) ? item.content.map((part) => String(part.text)) : []
  );
}

function sentTypes(call: Call): string[] {
  return (call.body.input ?? []).map((item) => String(item.type));
}

for (const stream of [false, true]) {
  test(`flag on (stream=${stream}): the key that was served msg_served_1 gets it expanded`, async () => {
    flagsDb.setFeatureFlagOverride(FLAG, "true");
    const key = await seedApiKey();
    await post(key.key, [userTurn("Capital of France?")], stream);
    await post(
      key.key,
      [
        userTurn("Capital of France?"),
        { type: "item_reference", id: "msg_served_1" },
        userTurn("Thanks"),
      ],
      stream
    );

    assert.equal(calls.length, 2);
    assert.deepEqual(sentTypes(calls[1]), ["message", "message", "message"]);
    assert.deepEqual(sentTexts(calls[1]), ["Capital of France?", ANSWER, "Thanks"]);
  });
}

test("flag off: item_reference is dropped as before and nothing is stored", async () => {
  const key = await seedApiKey();
  await post(key.key, [userTurn("Capital of France?")]);
  await post(key.key, [
    userTurn("Capital of France?"),
    { type: "item_reference", id: "msg_served_1" },
    userTurn("Thanks"),
  ]);

  assert.deepEqual(sentTexts(calls[1]), ["Capital of France?", "Thanks"]);
  assert.equal(
    h.core.getDbInstance().prepare("SELECT COUNT(*) AS n FROM responses_output_items").get().n,
    0
  );
});

test("flag on: another key's reference is dropped", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const owner = await seedApiKey({ name: "owner" });
  const other = await seedApiKey({ name: "other" });
  await post(owner.key, [userTurn("Capital of France?")]);
  await post(other.key, [{ type: "item_reference", id: "msg_served_1" }, userTurn("Thanks")]);

  assert.deepEqual(sentTexts(calls[1]), ["Thanks"]);
});

test("flag on: a request without an API key neither stores nor expands", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey();
  await post(null, [userTurn("Capital of France?")]);
  await post(key.key, [{ type: "item_reference", id: "msg_served_1" }, userTurn("Thanks")]);
  assert.deepEqual(sentTexts(calls[1]), ["Thanks"]);
});

test("flag on: a no-log key stores nothing", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey({ noLog: true });
  await post(key.key, [userTurn("Capital of France?")]);
  await post(key.key, [{ type: "item_reference", id: "msg_served_1" }, userTurn("Thanks")]);
  assert.deepEqual(sentTexts(calls[1]), ["Thanks"]);
});

test("flag on: an unknown id is dropped like today", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey();
  await post(key.key, [{ type: "item_reference", id: "msg_never_served" }, userTurn("Thanks")]);
  assert.deepEqual(sentTexts(calls[0]), ["Thanks"]);
});
