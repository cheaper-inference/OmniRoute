import test from "node:test";
import assert from "node:assert/strict";

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const harness = await createChatPipelineHarness("minimax-base-resp");

test.after(async () => {
  await harness.cleanup();
});

async function replyFor(upstream: Record<string, unknown>) {
  await harness.resetStorage();
  await harness.seedConnection("minimax", { apiKey: "sk-test-0000" });
  globalThis.fetch = async () => Response.json(upstream);
  const response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/chat/completions",
      body: {
        model: "minimax/MiniMax-M3",
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  const body = (await response.json()) as { error: { message: string; code: string } };
  return { status: response.status, ...body.error };
}

test("a MiniMax error inside a 200 reply keeps the upstream message", async () => {
  for (const shape of [{ type: "error" }, { object: "chat.completion", choices: null }]) {
    const reply = await replyFor({
      ...shape,
      base_resp: { status_code: 1008, status_msg: "insufficient balance" },
    });
    assert.equal(reply.status, 502);
    assert.equal(reply.code, "upstream_empty_response");
    assert.match(reply.message, /upstream returned an error: insufficient balance/);
  }
});

test("a reply that reports success keeps the empty-response message", async () => {
  const reply = await replyFor({
    object: "chat.completion",
    choices: null,
    base_resp: { status_code: 0, status_msg: "success" },
  });
  assert.match(reply.message, /empty response without usable output/);
});
