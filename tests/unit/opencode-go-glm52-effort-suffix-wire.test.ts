import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// #10788: OpenCode Go has no flat reasoning_effort field; the model id suffix is its only effort
// mechanism. The glm-5.2 effort aliases must reach the wire as written, through the whole chat
// pipeline (model resolution, chatCore, request body, OpencodeExecutor), not as the base id plus
// a reasoning_effort field the upstream ignores (#20738).
const harness = await createChatPipelineHarness("opencode-go-glm52-effort-suffix");
const { buildOpenAIResponse, buildRequest, handleChat, seedConnection } = harness;
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(async () => {
  await harness.cleanup();
});

for (const tier of ["high", "max"]) {
  test(`opencode-go/glm-5.2-${tier} reaches the wire with its suffix (#10788)`, async () => {
    await seedConnection("opencode-go");
    const sent: Array<{ url: string; body: Record<string, unknown> }> = [];
    globalThis.fetch = async (url, init) => {
      sent.push({ url: String(url), body: JSON.parse(String(init?.body)) });
      return buildOpenAIResponse("ok", `glm-5.2-${tier}`);
    };

    const response = await handleChat(
      buildRequest({
        body: {
          model: `opencode-go/glm-5.2-${tier}`,
          stream: false,
          messages: [{ role: "user", content: "hi" }],
        },
      })
    );

    assert.equal(response.status, 200);
    assert.equal(sent.length, 1, "exactly one upstream request");
    assert.match(sent[0].url, /^https:\/\/opencode\.ai\/zen\/go\/v1\/chat\/completions/);
    assert.equal(sent[0].body.model, `glm-5.2-${tier}`, "the effort suffix stays on the model id");
    assert.equal("reasoning_effort" in sent[0].body, false, "no flat field the upstream ignores");
  });
}
