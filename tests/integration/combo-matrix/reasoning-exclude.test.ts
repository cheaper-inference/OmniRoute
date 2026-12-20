import assert from "node:assert/strict";
import test from "node:test";

import { createComboRoutingHarness } from "../_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("combo-reasoning-exclude");
const { createProviderNode } = await import("../../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../../src/lib/db/models.ts");

const baseUrl = "https://effort.example.invalid/v1";
const primary = "openai/gpt-6.2-sol";
const fallback = "openai/gpt-6.1-terra";
const model = "effort-priority";

test.beforeEach(async () => {
  await h.resetStorage();
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  const provider = "openai-compatible-chat-effort";
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    name: "Effort test",
    prefix: "fixture",
    apiType: "chat",
    baseUrl,
  });
  const connection = await h.seedConnection(provider, {
    providerSpecificData: { baseUrl, apiType: "chat" },
  });
  await replaceSyncedAvailableModelsForConnection(
    provider,
    String(connection.id),
    [primary, fallback].map((id) => ({
      id,
      name: id,
      supportedThinkingEfforts: ["low", "medium", "xhigh"],
    }))
  );
  await h.combosDb.createCombo({
    name: model,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    models: [`fixture/${primary}-medium`, `fixture/${fallback}-xhigh`],
  });
});
test.after(() => h.cleanup());

async function dispatch(reasoning: { exclude: boolean; effort?: string }) {
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), `${baseUrl}/chat/completions`);
    const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
    sent.push(body);
    return body.model === primary ? h.failure(502) : h.buildOpenAIResponse("ok", fallback);
  };
  const response = await h.handleChat(
    h.buildRequest({
      body: {
        model,
        stream: false,
        messages: [{ role: "user", content: "Hello" }],
        reasoning,
      },
    })
  );
  assert.equal(response.status, 200);
  assert.ok(sent.every((body) => !("reasoning_effort" in body)));
  return sent.map(({ model, reasoning }) => ({ model, reasoning }));
}

test("visibility alone preserves each priority target's effort on the wire", async () => {
  assert.deepEqual(await dispatch({ exclude: true }), [
    { model: primary, reasoning: { exclude: true, effort: "medium" } },
    { model: fallback, reasoning: { exclude: true, effort: "xhigh" } },
  ]);
});

test("an explicit client effort wins on both attempts", async () => {
  const reasoning = { exclude: true, effort: "low" };
  assert.deepEqual(await dispatch(reasoning), [
    { model: primary, reasoning },
    { model: fallback, reasoning },
  ]);
});
