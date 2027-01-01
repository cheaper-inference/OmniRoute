/**
 * A combo selects an account while it checks a step, and the model of the step is resolved
 * again when the step is sent. The provider can change in between: DeepSeek serves
 * "codex/deepseek-v4-pro", and Codex serves "gpt-5.5" to a Codex client. The step is then
 * sent with an account of the provider it goes to.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-step-account-provider");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { keepPreselectedOfProvider } =
  await import("../../src/sse/handlers/chatCredentialSelection.ts");
const { BaseExecutor, buildRequest, combosDb, handleChat, settingsDb } = harness;

const calls: { host: string; credential: string }[] = [];

function stubUpstreams() {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const { authorization = "" } = harness.toPlainHeaders(init?.headers);
    calls.push({
      host: new URL(String(url)).hostname,
      credential: authorization.replace(/^Bearer /i, ""),
    });
    return harness.buildOpenAIResponse("OK", "deepseek-v4-pro");
  }) as typeof fetch;
}

async function connect(provider: string, fields: Record<string, unknown>): Promise<string> {
  const connection = (await providersDb.createProviderConnection({
    provider,
    name: provider,
    isActive: true,
    testStatus: "active",
    ...fields,
  })) as { id: unknown };
  return String(connection.id);
}

const connectDeepSeek = () =>
  connect("deepseek", { authType: "apikey", apiKey: "deepseek-credential" });

async function statusOf(connectionId: string): Promise<unknown> {
  const connection = (await providersDb.getProviderConnectionById(connectionId)) as {
    testStatus?: unknown;
  };
  return connection.testStatus;
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await harness.resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0 });
  stubUpstreams();
});

test.after(async () => {
  await harness.cleanup();
});

test("a step that another provider serves is sent with that provider's account", async () => {
  const codexId = await connect("codex", {
    authType: "access_token",
    accessToken: "codex-credential",
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  });
  await connectDeepSeek();
  await combosDb.createCombo({
    name: "served-elsewhere",
    strategy: "priority",
    models: ["codex/deepseek-v4-pro"],
  });

  const response = await handleChat(
    buildRequest({
      body: {
        model: "served-elsewhere",
        messages: [{ role: "user", content: "Reply with OK only." }],
        max_tokens: 16,
        stream: false,
      },
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(calls, [{ host: "api.deepseek.com", credential: "deepseek-credential" }]);
  assert.equal(await statusOf(codexId), "active");
});

test("a step whose provider has no account gives its turn to the next step", async () => {
  const openaiId = await connect("openai", { authType: "apikey", apiKey: "openai-credential" });
  await connectDeepSeek();
  await combosDb.createCombo({
    name: "two-steps",
    strategy: "priority",
    models: ["openai/gpt-5.5", "deepseek/deepseek-v4-pro"],
  });

  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      headers: { "user-agent": "codex_cli_rs/0.50.0" },
      body: {
        model: "two-steps",
        instructions: "Be brief.",
        input: [{ role: "user", content: [{ type: "input_text", text: "Reply with OK only." }] }],
        store: false,
        stream: false,
      },
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(calls, [{ host: "api.deepseek.com", credential: "deepseek-credential" }]);
  assert.equal(await statusOf(openaiId), "active");
});

test("the account a check selected is kept only for the provider the step is sent to", async () => {
  const account = { connectionId: "account", provider: "cerebras" };
  assert.equal(await keepPreselectedOfProvider(account, "cerebras"), account);
  assert.equal(await keepPreselectedOfProvider(account, "fireworks"), null);

  // Both ids are cards of the same accounts, so either one may send the step.
  const moonshot = { connectionId: "account", provider: "moonshot" };
  assert.equal(await keepPreselectedOfProvider(moonshot, "kimi"), moonshot);

  // The gateway builds an account without a provider for a provider that needs no key.
  const keyless = { connectionId: "noauth" };
  assert.equal(await keepPreselectedOfProvider(keyless, "cerebras"), keyless);
});
