import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-adaptive-health-routing");
const { antigravityHealth } = await import("../../open-sse/services/antigravityHealth.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const MODEL = "gemini-4-hydrogen-high";

test.after(async () => harness.cleanup());

test("a recovery probe is advisory for an otherwise eligible pinned or singleton account", async () => {
  await harness.resetStorage();
  await harness.settingsDb.updateSettings({
    resilienceSettings: { antigravityAdaptiveHealth: { enabled: true } },
  });
  const account = await harness.seedConnection("antigravity", {
    providerSpecificData: { projectId: "test-project" },
  });
  const key = await harness.seedApiKey({ allowedConnections: [account.id] });
  for (let i = 0; i < 8; i++) antigravityHealth.begin(account.id, MODEL)!.finish("timeout");
  const probe = antigravityHealth.begin(account.id, MODEL, true);
  assert.ok(probe?.probe);
  try {
    assert.equal(antigravityHealth.begin(account.id, MODEL, true), null);
    assert.deepEqual(antigravityHealth.candidates([{ id: account.id }], MODEL), [
      { id: account.id },
    ]);
    const selected = await getProviderCredentials("antigravity", null, [account.id], MODEL, {
      forcedConnectionId: account.id,
      explicitConnectionPin: true,
    });
    assert.equal(selected?.connectionId, account.id);

    let sends = 0;
    globalThis.fetch = async (input) => {
      const url = input instanceof Request ? input.url : String(input);
      if (url.includes("streamGenerateContent")) sends++;
      return new Response(
        'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
        { status: 200, headers: { "Content-Type": "text/event-stream" } }
      );
    };
    const response = await harness.handleChat(
      harness.buildRequest({
        url: "http://localhost/v1/antigravity",
        authKey: key.key,
        headers: { "x-omniroute-connection": account.id },
        body: {
          model: `antigravity/${MODEL}`,
          project: "projects/test",
          request: { contents: [{ role: "user", parts: [{ text: "Hello" }] }] },
        },
      })
    );
    assert.equal(response.status, 200, await response.clone().text());
    await response.text();
    assert.ok(sends > 0, "eligible pinned request must reach the upstream executor");
    assert.equal(antigravityHealth.snapshot(account.id)[0].state, "probing");
    assert.equal(antigravityHealth.begin(account.id, MODEL, true), null);
  } finally {
    probe.finish("ignored");
  }
});
