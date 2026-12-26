// A daily-quota 429 ("today's quota", "try again tomorrow") locks the model until the next day
// when model lockout is on. A direct single-model request reaches handleSingleModelChat without
// cachedSettings (only combo targets pass them), so the lockout read the settings as empty and
// never locked the model.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("single-model-daily-quota-lockout");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;
const { getModelLockoutInfo } = await import("../../open-sse/services/accountFallback.ts");

const ORIGINAL_FETCH = globalThis.fetch;
const MODEL = "gpt-4.1";

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
});

test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
});

test.after(async () => {
  await harness.cleanup();
});

test("a daily-quota 429 on a direct model request locks the model when model lockout is on", async () => {
  await settingsDb.updateSettings({ modelLockout: { enabled: true } });
  const connection = await seedConnection("openai");
  const connectionId = String(connection?.id);
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response(
      JSON.stringify({
        error: {
          message: `You have exhausted today's quota for model ${MODEL}, try again tomorrow.`,
        },
      }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  };

  const response = await handleChat(
    buildRequest({
      body: {
        model: `openai/${MODEL}`,
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  await response.text();

  assert.ok(calls >= 1, "the upstream was called");
  assert.ok(getModelLockoutInfo("openai", connectionId, MODEL), "the model is locked for the day");
});
