// An empty string `input` on a `previous_response_id` turn is no new user message.
import test from "node:test";
import assert from "node:assert/strict";

import { nativeResponsesReply } from "../helpers/nativeResponsesReply.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.ENABLE_REQUEST_LOGS = "true";
const harness = await createChatPipelineHarness("chat-prev-resp-string-input");
const { POST } = await import("../../src/app/api/v1/responses/route.ts");
const { buildRequest, resetStorage, seedApiKey, seedConnection } = harness;

test.after(async () => {
  delete process.env.ENABLE_REQUEST_LOGS;
  await harness.cleanup();
});

test("an empty string input adds no user message to a continued conversation", async () => {
  await resetStorage();
  const key = await seedApiKey();
  await seedConnection("openai");
  let sentRoles: string[] = [];
  // Set after resetStorage(), which puts the real fetch back.
  globalThis.fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body)) as { stream?: boolean; input: { role: string }[] };
    sentRoles = body.input.map((item) => item.role);
    return nativeResponsesReply("gpt-4o-mini", "stored answer", body.stream === true);
  };

  /** One turn through the route, read to its end. Returns the response id. */
  async function turn(input: unknown, stream: boolean, previousResponseId?: string) {
    const response = await POST(
      buildRequest({
        url: "http://localhost/v1/responses",
        authKey: key.key,
        body: {
          model: "openai/gpt-4o-mini",
          stream,
          input,
          ...(previousResponseId ? { previous_response_id: previousResponseId } : {}),
        },
      })
    );
    const text = await response.text();
    assert.equal(response.status, 200, text);
    const id = [...text.matchAll(/"id":"(resp_[^"]+)"/g)].at(-1)?.[1];
    assert.ok(id, text);
    return id;
  }

  const first = await turn([{ type: "message", role: "user", content: "first" }], false);

  const empty = await turn("", true, first);
  assert.deepEqual(sentRoles, ["user", "assistant"]);

  // The empty turn can be continued, and it left no empty message in the history.
  await turn("third", false, empty);
  assert.deepEqual(sentRoles, ["user", "assistant", "assistant", "user"]);
});
