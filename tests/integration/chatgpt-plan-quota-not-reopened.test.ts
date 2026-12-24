/**
 * #23854 — Account A has spent its plan, account B gets a common 429, and the combo has two
 * models with no pinned account. After B's 429 the combo reopens the accounts that are cooling
 * down. Account A must stay out: its limit lasts for hours, so every extra send is wasted.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

process.env.STORAGE_ENCRYPTION_KEY ||= "test-chatgpt-plan-quota-key-0123456789";
const harness = await createChatPipelineHarness("chatgpt-plan-quota-not-reopened");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { CHATGPT_ISSUER, CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const semaphore = await import("../../open-sse/services/rateLimitSemaphore.ts");

const MODELS = ["gpt-6.2-sol", "gpt-6.2-luna"];
const QUOTA = {
  type: "invalid_request_error",
  code: "subscription_sharing_usage_limit_exceeded",
  message:
    "The ChatGPT user has reached their Subscription Sharing usage limit. Ask the user to try again after their usage limit resets or use an API key instead.",
};
const RATE = {
  type: "rate_limit_error",
  code: "rate_limit_exceeded",
  message: "Rate limit reached for requests",
};

function quotaStream(): Response {
  const event = {
    type: "response.failed",
    sequence_number: 0,
    response: { id: "resp_1", object: "response", output: [], status: "failed", error: QUOTA },
  };
  return new Response(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`, {
    headers: { "content-type": "text/event-stream" },
  });
}

async function seedAccount(index: number) {
  const connection = await createProviderConnection({
    provider: "chatgpt",
    authType: "oauth",
    name: `account-${index}`,
    email: `account-${index}@example.test`,
    accessToken: `token-${index}`,
    refreshToken: `refresh-${index}`,
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority: index,
    providerSpecificData: {
      issuer: CHATGPT_ISSUER,
      subject: `subject-${index}`,
      clientId: "app-test",
      scopes: [CHATGPT_PLAN_SCOPE],
    },
  });
  await replaceSyncedAvailableModelsForConnection(
    "chatgpt",
    String(connection.id),
    MODELS.map((model) => ({ id: model, name: model, source: "imported" }))
  );
}

/** Sends one request through the combo and returns the models each account received. */
async function sendsByAccount(strategy: string, stream: boolean) {
  await harness.resetStorage();
  clearAllModelLockouts();
  // The round-robin step stays closed for a few seconds after the 429 of the previous case.
  semaphore.resetAll();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  // Two waits are enough for a second pass over the models, where the account came back.
  await harness.settingsDb.updateSettings({
    resilienceSettings: { comboCooldownWait: { maxAttempts: 2 } },
  });
  await seedAccount(1);
  await seedAccount(2);
  await harness.combosDb.createCombo({
    name: "two-accounts",
    strategy,
    config: { retryDelayMs: 0, fallbackDelayMs: 0, queueTimeoutMs: 1000 },
    models: MODELS.map((model) => `chatgpt/${model}`),
  });
  const sends = { spent: [] as string[], limited: [] as string[] };
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    const model = /"model":"([^"]+)"/.exec(String(init?.body))?.[1] ?? "?";
    if (new Headers(init?.headers).get("authorization") === "Bearer token-1") {
      sends.spent.push(model);
      return quotaStream();
    }
    sends.limited.push(model);
    return new Response(JSON.stringify({ error: RATE }), {
      status: 429,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const response: Response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: "two-accounts",
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  await response.text();
  return { ...sends, status: response.status };
}

test.after(() => harness.cleanup());

for (const strategy of ["priority", "round-robin"]) {
  for (const stream of [false, true]) {
    test(`#23854 ${strategy}, stream=${stream}: the account with a spent plan is asked once`, async () => {
      const result = await sendsByAccount(strategy, stream);
      console.log(`SENDS ${strategy} stream=${stream} ${JSON.stringify(result)}`);
      assert.equal(result.spent.length, 1, `sent to the spent account: ${result.spent}`);
      assert.ok(result.limited.length > 0, "the other account has to be tried");
    });
  }
}
