import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// While the plan limit pauses a Go account, a free model that fails rests on its own time and
// the pause of the paid models stays as it was. #24977
const harness = await createChatPipelineHarness("go-free-model-own-failure");
const { buildOpenAIResponse, buildRequest, handleChat, seedConnection, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { clearAllModelLockouts, getModelLockoutInfo } =
  await import("../../open-sse/services/accountFallback.ts");

const PAID = "deepseek-v4.1-flash";
const FREE = "iceman-contributor-free";
const OTHER_FREE = "beam-contributor";
const WEEKLY_RESET_S = (4 * 24 + 13) * 3600;

type Answer = () => Response;
const refuse =
  (status: number, message: string, headers: Record<string, string> = {}): Answer =>
  () =>
    Response.json({ error: { message } }, { status, headers });
const planLimit = refuse(429, "OpenCode Go usage limit reached (weekly, resets in 4d 13h).");

let calls: string[] = [];

/** Every model answers the plan limit unless the test says otherwise. */
function upstream(answers: Record<string, Answer>) {
  calls = [];
  globalThis.fetch = async (input, init) => {
    const request = input instanceof Request ? input : new Request(input, init);
    const { model } = (await request.clone().json()) as { model: string };
    calls.push(model);
    return (answers[model] ?? planLimit)();
  };
}

const served = (model: string) => () => buildOpenAIResponse(`served by ${model}`, model);

let turn = 0;
async function ask(model: string) {
  calls = [];
  const response = await handleChat(
    buildRequest({
      body: {
        model: `opencode-go/${model}`,
        stream: false,
        messages: [{ role: "user", content: `question ${++turn}` }],
      },
    })
  );
  return {
    status: response.status,
    retryAfter: Number(response.headers.get("retry-after")),
    asked: calls.length > 0,
  };
}

async function readPause(connectionId: string) {
  const row = await providersDb.getProviderConnectionById(connectionId);
  const { rateLimitedUntil, testStatus, lastErrorType, lastError } = row ?? {};
  return { rateLimitedUntil, testStatus, lastErrorType, lastError };
}

/** A Go account whose paid plan just hit its weekly limit. */
async function pausedAccount(answers: Record<string, Answer>) {
  const account = await seedConnection("opencode-go", { name: "go", apiKey: "key-go" });
  upstream(answers);
  assert.equal((await ask(PAID)).status, 429);
  const pause = await readPause(account.id);
  const pausedForS = (Date.parse(String(pause.rateLimitedUntil)) - Date.now()) / 1000;
  assert.ok(Math.abs(pausedForS - WEEKLY_RESET_S) < 60, `paused for ${pausedForS} s`);
  return { id: account.id, pause };
}

test.beforeEach(async () => {
  await harness.resetStorage();
  clearAllModelLockouts();
  // Answer right away instead of holding the request until a short rest ends.
  await settingsDb.updateSettings({
    resilienceSettings: {
      waitForCooldown: { enabled: false, maxRetries: 0, maxRetryWaitSec: 0 },
    },
  });
});

test.after(async () => {
  await harness.cleanup();
});

for (const [failure, answer, maxWaitS] of [
  ["its own rate limit", refuse(429, "Rate limit exceeded", { "retry-after": "120" }), 120],
  ["a server error", refuse(503, "Service unavailable"), 3600],
  ["a plain 403", refuse(403, "Forbidden"), 3600],
] as const) {
  test(`a free Go model rests alone after ${failure}`, async () => {
    const { id, pause } = await pausedAccount({
      [FREE]: answer,
      [OTHER_FREE]: served(OTHER_FREE),
    });

    assert.equal((await ask(FREE)).asked, true);
    const second = await ask(FREE);
    assert.equal(second.asked, false, "the model that failed is not asked again right away");
    assert.ok(
      second.retryAfter > 0 && second.retryAfter <= maxWaitS,
      `retry-after ${second.retryAfter}`
    );

    assert.equal((await ask(OTHER_FREE)).status, 200, "the other free model keeps working");
    assert.equal((await ask(PAID)).asked, false, "the paid models still wait for the reset");
    assert.deepEqual(await readPause(id), pause);
  });
}

test("requests that fail together count as one failure of the free model", async () => {
  const { id } = await pausedAccount({});

  await Promise.all(
    [1, 2, 3].map(() => markAccountUnavailable(id, 503, "Service unavailable", "opencode-go", FREE))
  );
  assert.equal(getModelLockoutInfo("opencode-go", id, FREE)?.failureCount, 1);
});

test("a listed model that gets the plan limit rests until the stated reset", async () => {
  const { id, pause } = await pausedAccount({});

  assert.equal((await ask(FREE)).asked, true);
  const second = await ask(FREE);
  assert.equal(second.asked, false);
  assert.ok(Math.abs(second.retryAfter - WEEKLY_RESET_S) < 60, `retry-after ${second.retryAfter}`);
  assert.deepEqual(await readPause(id), pause);
});

test("a Go model outside the list counts as free by its -free suffix", async () => {
  await pausedAccount({ "nova-free": served("nova-free") });

  assert.equal((await ask("nova-free")).status, 200);
  assert.equal((await ask("nova")).asked, false);
});

test("a key refused with 401 stops the free models too", async () => {
  await pausedAccount({
    [FREE]: refuse(401, "Invalid API key"),
    [OTHER_FREE]: served(OTHER_FREE),
  });

  assert.equal((await ask(FREE)).asked, true);
  assert.equal((await ask(OTHER_FREE)).asked, false);
});
