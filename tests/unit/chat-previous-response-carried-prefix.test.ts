import test from "node:test";
import assert from "node:assert/strict";
import { setImmediate as nextTurn } from "node:timers/promises";

import { nativeResponsesReply } from "../helpers/nativeResponsesReply.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// A client that sends previous_response_id AND the history it already carries made the
// handler append the stored history a second time, so the upstream saw every turn twice.
// The stored items must be skipped only when the request already starts with them, matched
// by content, and the matching region carries an id (equal text alone proves nothing: a user
// may legitimately repeat a sentence).
process.env.ENABLE_REQUEST_LOGS = "true";
const harness = await createChatPipelineHarness("chat-prev-resp-carried-prefix");
const { buildRequest, handleChat, resetStorage, seedApiKey, seedConnection, waitFor } = harness;
const { seedPendingContinuationState, clearPendingContinuationState } =
  await import("../../src/lib/db/responsesContinuationStore.ts");
const { resolveContinuation } = await import("../../src/lib/db/responsesContinuationStoreOwn.ts");
const { cloneBoundedForLog } = await import("../../open-sse/utils/requestLogger.ts");

const RESPONSE_ID = "resp_carried_prefix";
const user = (text: string) => ({ type: "message", role: "user", content: text });
const answer = { type: "message", id: "msg_answer", role: "assistant", content: "stored answer" };
const stored = { input: [user("stored question")], output: [answer] };

test.beforeEach(async () => {
  await resetStorage();
});
test.after(async () => {
  // Let the last turn's deferred quota recorder finish before deleting its DB.
  await nextTurn();
  delete process.env.ENABLE_REQUEST_LOGS;
  clearPendingContinuationState(RESPONSE_ID);
  await harness.cleanup();
});

/** Send a continuation and return the user/assistant texts the upstream received, in order. */
async function upstreamTexts(input: unknown[] | string) {
  const key = await seedApiKey();
  await seedConnection("openai");
  seedPendingContinuationState(
    RESPONSE_ID,
    key.id,
    {
      clientRawRequest: { effectiveInput: stored.input },
      clientResponse: { output: stored.output },
    },
    false
  );
  let upstream: { input?: Array<{ content: unknown }> } = {};
  globalThis.fetch = async (_url, init) => {
    upstream = JSON.parse(String(init?.body));
    return nativeResponsesReply("gpt-4o-mini", "done");
  };
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey: key.key,
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        previous_response_id: RESPONSE_ID,
        input,
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.ok(Array.isArray(upstream.input));
  return upstream.input.map((message) =>
    typeof message.content === "string" ? message.content : JSON.stringify(message.content)
  );
}

test("a request that carries the stored history is not given it twice", async () => {
  const texts = await upstreamTexts([...stored.input, ...stored.output, user("new question")]);
  assert.equal(texts.filter((text) => text.includes("stored question")).length, 1);
  assert.equal(texts.filter((text) => text.includes("stored answer")).length, 1);
  assert.ok(texts.at(-1)?.includes("new question"));
});

test("a plain delta still gets the stored history in front", async () => {
  const texts = await upstreamTexts([user("new question")]);
  assert.equal(texts.filter((text) => text.includes("stored question")).length, 1);
  assert.equal(texts.filter((text) => text.includes("stored answer")).length, 1);
  assert.ok(texts.at(-1)?.includes("new question"));
});

test("a string delta adds one new user message after the stored history", async () => {
  const texts = await upstreamTexts("next question");
  assert.equal(texts.length, 3);
  assert.match(texts[0], /stored question/);
  assert.match(texts[1], /stored answer/);
  assert.match(texts[2], /next question/);
});

test("a repeated sentence in the delta is not mistaken for the carried history", async () => {
  // The delta repeats the stored question word for word but does not carry the stored answer
  // (the id-bearing output), so it is a new turn and the stored history must still be added.
  const texts = await upstreamTexts([user("stored question")]);
  assert.equal(texts.filter((text) => text.includes("stored question")).length, 2);
  assert.equal(texts.filter((text) => text.includes("stored answer")).length, 1);
});

test("carried items that differ in content are not treated as the stored history", async () => {
  const edited = { ...answer, content: "edited answer" };
  const texts = await upstreamTexts([...stored.input, edited, user("new question")]);
  assert.equal(texts.filter((text) => text.includes("stored answer")).length, 1);
  assert.equal(texts.filter((text) => text.includes("edited answer")).length, 1);
});

/** Continue a turn whose call log holds `clientRawRequest`; returns the status and what was sent. */
async function continueLogged(clientRawRequest: { body: unknown; effectiveInput?: unknown }) {
  const key = await seedApiKey();
  await seedConnection("openai");
  seedPendingContinuationState(
    RESPONSE_ID,
    key.id,
    {
      clientRawRequest: cloneBoundedForLog(clientRawRequest) as typeof clientRawRequest,
      clientResponse: { output: stored.output },
    },
    false
  );
  const sent: string[] = [];
  globalThis.fetch = async (_url, init) => {
    sent.push(String(init?.body));
    return nativeResponsesReply("gpt-4o-mini", "done");
  };
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey: key.key,
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        previous_response_id: RESPONSE_ID,
        input: [user("second question")],
      },
    })
  );
  await response.text();
  return { status: response.status, sent };
}

test("a string turn logged before it was kept as a list can be continued", async () => {
  const { status, sent } = await continueLogged({ body: { input: "first question" } });
  assert.equal(status, 200);
  assert.equal(sent.length, 1);
  assert.match(sent[0], /first question.*stored answer.*second question/s);
});

test("a string input that the call log cut is not continued from the partial copy", async () => {
  const input = "x".repeat(70_000);
  const { status, sent } = await continueLogged({ body: { input }, effectiveInput: [user(input)] });
  assert.equal(status, 400);
  assert.deepEqual(sent, []);
});

test("a string input cut to less than the length of the mark is not continued either", async () => {
  const previous = process.env.CHAT_LOG_TEXT_LIMIT;
  try {
    // 24 keeps "\n[...truncated 69976 cha", 10 keeps "\n[...trunc" and 1 keeps only the line break.
    for (const limit of ["24", "10", "1"]) {
      process.env.CHAT_LOG_TEXT_LIMIT = limit;
      const { status, sent } = await continueLogged({ body: { input: "x".repeat(70_000) } });
      assert.equal(status, 400, `limit ${limit}`);
      assert.deepEqual(sent, [], `limit ${limit}`);
    }
  } finally {
    if (previous === undefined) delete process.env.CHAT_LOG_TEXT_LIMIT;
    else process.env.CHAT_LOG_TEXT_LIMIT = previous;
  }
});

test("the opt-in continuation store continues a long string input in full", async () => {
  process.env.RESPONSES_CONTINUATION_STORE_ENABLED = "true";
  try {
    const key = await seedApiKey();
    await seedConnection("openai");
    const input = "x".repeat(70_000);
    let sent = "";
    globalThis.fetch = async (_url, init) => {
      sent = String(init?.body);
      return nativeResponsesReply("gpt-4o-mini", "first answer");
    };
    const send = (turn: Record<string, unknown>) =>
      handleChat(
        buildRequest({
          url: "http://localhost/v1/responses",
          authKey: key.key,
          body: { model: "openai/gpt-4o-mini", stream: false, ...turn },
        })
      );
    const first = (await (await send({ input })).json()) as { id: string };
    await waitFor(() => resolveContinuation(first.id, key.id));
    const second = await send({ previous_response_id: first.id, input: "second question" });

    assert.equal(second.status, 200, await second.clone().text());
    assert.ok(sent.includes(input));
    assert.match(sent, /first answer.*second question/s);
  } finally {
    delete process.env.RESPONSES_CONTINUATION_STORE_ENABLED;
  }
});
