import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-model-false-cooldown");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await h.cleanup();
});

test("a Codex model refusal does not cool down later Responses requests", async () => {
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "Codex test account",
    accessToken: "codex-test-access",
    isActive: true,
    testStatus: "active",
  });
  let upstreamCalls = 0;
  globalThis.fetch = async (url) => {
    assert.match(String(url), /\/codex\/responses$/);
    upstreamCalls++;
    return Response.json(
      {
        detail: "The 'gpt-6.2-sol' model is not supported when using Codex with a ChatGPT account.",
      },
      { status: 400 }
    );
  };

  for (const input of ["First request", "Follow-up request"]) {
    const response = await h.handleChat(
      h.buildRequest({
        url: "http://localhost/v1/responses",
        body: { model: "cx/gpt-6.2-sol", input, stream: true },
      })
    );
    const text = await response.text();
    assert.equal(response.status, 400, text);
    assert.equal(response.headers.get("X-OmniRoute-Local-Cooldown"), null);
  }
  assert.equal(upstreamCalls, 2);
});
