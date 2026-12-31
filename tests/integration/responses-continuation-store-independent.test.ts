import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// RESPONSES_CONTINUATION_STORE_ENABLED end to end through handleChat, with call logging OFF:
// a previous_response_id is rebuilt from the continuation store, per API key.

const h = await createChatPipelineHarness("responses-continuation-store");
const { buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } = h;
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const FLAG = "RESPONSES_CONTINUATION_STORE_ENABLED";

const ANSWER = "Paris is the capital of France.";

function responsesSSE(text: string, id: string) {
  const output = [
    {
      id: `msg_${id}`,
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

type Item = { type?: string; role?: string; content?: Array<{ text?: unknown }> };
type Call = { body: { input?: Item[]; previous_response_id?: string } };
let calls: Call[] = [];
let served = 0;

test.beforeEach(async () => {
  await resetStorage();
  flagsDb.removeFeatureFlagOverride(FLAG);
  calls = [];
  served = 0;
  await seedConnection("codex", {
    apiKey: "sk-codex-test",
    providerSpecificData: { openaiStoreEnabled: false },
  });
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    calls.push({ body: init.body ? JSON.parse(String(init.body)) : null });
    served += 1;
    return responsesSSE(ANSWER, `resp_served_${served}`);
  }) as typeof fetch;
});

test.after(() => h.cleanup());

async function post(authKey: string | null, body: Record<string, unknown>, stream = false) {
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey,
      body: { model: "codex/gpt-5.5", stream, ...body },
    })
  );
  return { status: response.status, text: await response.text() };
}

const userTurn = (text: string) => ({
  type: "message",
  role: "user",
  content: [{ type: "input_text", text }],
});
const texts = (call: Call) =>
  (call.body.input ?? []).flatMap((item) =>
    Array.isArray(item.content) ? item.content.map((part) => String(part.text)) : []
  );

for (const stream of [false, true]) {
  test(`flag on, call logging off (stream=${stream}): two calls rebuild the chain from the store`, async () => {
    flagsDb.setFeatureFlagOverride(FLAG, "true");
    const key = await seedApiKey();
    assert.equal(
      (await post(key.key, { input: [userTurn("Capital of France?")] }, stream)).status,
      200
    );
    const second = await post(
      key.key,
      { previous_response_id: "resp_served_1", input: [userTurn("And Spain?")] },
      stream
    );
    assert.equal(second.status, 200, second.text);
    assert.equal(calls.length, 2);
    // History + the served answer + the new turn, and no previous_response_id upstream.
    assert.deepEqual(texts(calls[1]), ["Capital of France?", ANSWER, "And Spain?"]);
    assert.equal(calls[1].body.previous_response_id, undefined);
    // Call N+1 repeats call N's input byte for byte as its prefix.
    assert.equal(
      JSON.stringify(calls[1].body.input?.slice(0, calls[0].body.input?.length)),
      JSON.stringify(calls[0].body.input)
    );
  });
}

test("flag on: a third call chains off the second", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey();
  await post(key.key, { input: [userTurn("Capital of France?")] });
  await post(key.key, { previous_response_id: "resp_served_1", input: [userTurn("And Spain?")] });
  await post(key.key, { previous_response_id: "resp_served_2", input: [userTurn("And Italy?")] });
  assert.deepEqual(texts(calls[2]), [
    "Capital of France?",
    ANSWER,
    "And Spain?",
    ANSWER,
    "And Italy?",
  ]);
});

test("flag off: previous_response_not_found as today, nothing stored", async () => {
  const key = await seedApiKey();
  await post(key.key, { input: [userTurn("Capital of France?")] });
  const second = await post(key.key, {
    previous_response_id: "resp_served_1",
    input: [userTurn("And Spain?")],
  });
  assert.equal(second.status, 400);
  assert.match(second.text, /previous_response_not_found/);
  assert.equal(
    h.core.getDbInstance().prepare("SELECT COUNT(*) AS n FROM responses_continuations").get().n,
    0
  );
});

test("flag on: another key cannot resolve the response", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const owner = await seedApiKey({ name: "owner" });
  const other = await seedApiKey({ name: "other" });
  await post(owner.key, { input: [userTurn("Capital of France?")] });
  const second = await post(other.key, {
    previous_response_id: "resp_served_1",
    input: [userTurn("And Spain?")],
  });
  assert.equal(second.status, 400);
  assert.match(second.text, /previous_response_not_found/);
});

test("flag on: a no-log key stores nothing", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey({ noLog: true });
  await post(key.key, { input: [userTurn("Capital of France?")] });
  assert.equal(
    h.core.getDbInstance().prepare("SELECT COUNT(*) AS n FROM responses_continuations").get().n,
    0
  );
});

test("flag on: an unknown id is previous_response_not_found", async () => {
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  const key = await seedApiKey();
  const out = await post(key.key, { previous_response_id: "resp_never", input: [userTurn("Hi")] });
  assert.equal(out.status, 400);
  assert.match(out.text, /previous_response_not_found/);
});
