import test from "node:test";
import assert from "node:assert/strict";

import { nativeResponsesReply } from "../helpers/nativeResponsesReply.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// `input` may be a plain string. A continuation turn lost it, and a first turn that sent one
// could not be continued.
process.env.ENABLE_REQUEST_LOGS = "true";
const harness = await createChatPipelineHarness("chat-prev-resp-string-input");
const { buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } = harness;

test.beforeEach(async () => {
  await resetStorage();
});
test.after(async () => {
  delete process.env.ENABLE_REQUEST_LOGS;
  await harness.cleanup();
});

const asItems = (text: string) => [{ type: "message", role: "user", content: text }];

/** Run the turns as one conversation and return the input items of the last upstream call. */
async function converse(inputs: unknown[]) {
  const key = await seedApiKey();
  await seedConnection("openai");
  let upstream = "";
  // Set after resetStorage(), which puts the real fetch back.
  globalThis.fetch = async (_url, init) => {
    upstream = String(init?.body);
    return nativeResponsesReply("gpt-4o-mini", "stored answer");
  };
  let previousResponseId: string | undefined;
  for (const input of inputs) {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        authKey: key.key,
        body: {
          model: "openai/gpt-4o-mini",
          stream: false,
          input,
          ...(previousResponseId ? { previous_response_id: previousResponseId } : {}),
        },
      })
    );
    const payload = (await response.json()) as { id?: string; error?: { message?: string } };
    assert.equal(response.status, 200, payload.error?.message);
    previousResponseId = payload.id;
  }
  const { input } = JSON.parse(upstream) as { input: Array<{ content: unknown }> };
  return input.map((item) => JSON.stringify(item.content));
}

test("a string input on a continuation turn reaches the upstream", async () => {
  const texts = await converse([asItems("first question"), "second question"]);

  assert.equal(texts.length, 3);
  assert.match(texts[2], /second question/);
});

test("a conversation that started with a string input can be continued", async () => {
  const texts = await converse([
    "first question",
    asItems("second question"),
    asItems("third question"),
  ]);

  assert.equal(texts.length, 5);
  assert.match(texts[0], /first question/);
  assert.match(texts[4], /third question/);
});
