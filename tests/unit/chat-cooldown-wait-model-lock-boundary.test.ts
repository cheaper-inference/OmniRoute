// A request that waits for a model lock wakes up when the lock ends. The lock still holds on that
// exact millisecond, so a request that picked its account at that moment found it locked, spent
// a retry without calling the provider and answered 429.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-cooldown-lock-boundary");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { clearAllModelLockouts, lockModel } =
  await import("../../open-sse/services/accountFallback.ts");
const { buildOpenAIResponse, buildRequest, resetStorage, seedConnection, settingsDb } = harness;

const LOCK_MS = 1_000;
const realFetch = globalThis.fetch;
const realNow = Date.now.bind(Date);

test.beforeEach(async () => {
  await resetStorage();
  clearAllModelLockouts();
});

test.afterEach(() => {
  globalThis.fetch = realFetch;
});

test.after(async () => {
  clearAllModelLockouts();
  await harness.cleanup();
});

/** Sends one request while the model of the only account is locked for LOCK_MS. */
async function askWhileModelIsLocked(settings: Record<string, unknown>) {
  await settingsDb.updateSettings(settings);
  const account = await seedConnection("openai", { name: "only", apiKey: "sk-test-only" });
  let calls = 0;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const body = typeof init?.body === "string" ? JSON.parse(init.body) : {};
    if (!body.messages) return Response.json({ data: [] });
    calls++;
    return buildOpenAIResponse("ok");
  }) as typeof fetch;

  lockModel("openai", String(account.id), "gpt-4o-mini", "rate_limited", LOCK_MS);
  const response = await POST(
    buildRequest({
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: `hi ${crypto.randomUUID()}` }],
      },
    })
  );
  await response.text();
  return { status: response.status, calls };
}

for (const requestRetry of [1, 3]) {
  test(`a lock that ends during the wait is over for the request (retries: ${requestRetry})`, async (t) => {
    // A clock that moves in steps of 100 ms makes the one-millisecond boundary 100 ms wide.
    t.mock.method(Date, "now", () => Math.floor(realNow() / 100) * 100);
    assert.deepEqual(await askWhileModelIsLocked({ requestRetry }), { status: 200, calls: 1 });
  });
}

test("a lock as long as the longest allowed wait is still waited for", async (t) => {
  t.mock.method(Date, "now", () => Math.floor(realNow() / 100) * 100);
  const settings = { requestRetry: 1, maxRetryIntervalSec: LOCK_MS / 1_000 };
  assert.deepEqual(await askWhileModelIsLocked(settings), { status: 200, calls: 1 });
});
