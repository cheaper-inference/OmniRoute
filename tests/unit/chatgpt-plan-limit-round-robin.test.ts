/**
 * #23854 — A round-robin step has one gate for all the accounts that serve it. When a ChatGPT
 * account with a spent plan is the last one to answer, its one-hour pause must stay on that
 * account: closing the step would also keep out an account that can serve.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.STORAGE_ENCRYPTION_KEY ||= "test-chatgpt-plan-limit-rr-key-0123456789";
const harness = await createChatPipelineHarness("chatgpt-plan-limit-round-robin");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { clearConnectionCooldowns } = await import("../../src/lib/resilience/cooldownManager.ts");
const { CHATGPT_ISSUER, CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const semaphore = await import("../../open-sse/services/rateLimitSemaphore.ts");

const MODEL = "gpt-6.2-sol";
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

type Event = Record<string, unknown> & { type: string };

const sse = (events: Event[]) =>
  new Response(
    events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""),
    { headers: { "content-type": "text/event-stream" } }
  );
const http429 = (error: object) => Response.json({ error }, { status: 429 });
const quotaStream = () =>
  sse([
    {
      type: "response.failed",
      sequence_number: 0,
      response: { id: "resp_1", object: "response", output: [], status: "failed", error: QUOTA },
    },
  ]);
/** The answer has begun, so the refusal can only be told inside the stream. */
const lateQuotaStream = () =>
  sse([
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { id: "msg_1", type: "message", role: "assistant", content: [] },
    },
    {
      type: "response.output_text.delta",
      item_id: "msg_1",
      output_index: 0,
      content_index: 0,
      delta: "partial",
    },
    {
      type: "response.failed",
      response: { id: "resp_1", object: "response", output: [], status: "failed", error: QUOTA },
    },
  ]);
const served = () => {
  const item = {
    id: "msg_1",
    type: "message",
    role: "assistant",
    content: [{ type: "output_text", text: "served" }],
  };
  return sse([
    { type: "response.output_item.added", output_index: 0, item: { ...item, content: [] } },
    {
      type: "response.output_text.delta",
      item_id: "msg_1",
      output_index: 0,
      content_index: 0,
      delta: "served",
    },
    { type: "response.output_item.done", output_index: 0, item },
    {
      type: "response.completed",
      response: {
        id: "resp_1",
        object: "response",
        status: "completed",
        output: [item],
        usage: { input_tokens: 5, output_tokens: 3, total_tokens: 8 },
      },
    },
  ]);
};

/** Seeds the accounts in the order they are asked, behind a combo with one shared step. */
async function seed(names: string[]): Promise<string[]> {
  const ids: string[] = [];
  for (const [index, name] of names.entries()) {
    const connection = await createProviderConnection({
      provider: "chatgpt",
      authType: "oauth",
      name,
      email: `${name}@example.test`,
      accessToken: `token-${name}`,
      refreshToken: `refresh-${name}`,
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
      isActive: true,
      testStatus: "active",
      priority: index + 1,
      providerSpecificData: {
        issuer: CHATGPT_ISSUER,
        subject: `subject-${name}`,
        clientId: "app-test",
        scopes: [CHATGPT_PLAN_SCOPE],
      },
    });
    ids.push(String(connection.id));
    await replaceSyncedAvailableModelsForConnection("chatgpt", ids[index], [
      { id: MODEL, name: MODEL, source: "imported" },
    ]);
  }
  await harness.combosDb.createCombo({
    name: "plan-rr",
    strategy: "round-robin",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, queueTimeoutMs: 200 },
    models: [`chatgpt/${MODEL}`],
  });
  return ids;
}

/** Simulates OpenAI: each account answers with its current entry in `answers`. */
function simulate(answers: Record<string, () => Response>): string[] {
  const calls: string[] = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    const token = new Headers(init?.headers).get("authorization") ?? "";
    const name = token.replace("Bearer token-", "");
    calls.push(name);
    return answers[name]();
  }) as typeof fetch;
  return calls;
}

async function ask(content: string, model = "plan-rr") {
  const startedAt = Date.now();
  const response: Response = await harness.handleChat(
    harness.buildRequest({
      body: { model, stream: false, messages: [{ role: "user", content }] },
    })
  );
  return { status: response.status, text: await response.text(), ms: Date.now() - startedAt };
}

/** How long the shared step stays closed from now on, in milliseconds. */
function stepPauseMs(): number {
  return Math.max(
    0,
    ...Object.values(semaphore.getStats("combo:")).map(({ rateLimitedUntil }) =>
      rateLimitedUntil ? Date.parse(rateLimitedUntil) - Date.now() : 0
    )
  );
}

test.beforeEach(async () => {
  await harness.resetStorage();
  clearAllModelLockouts();
  semaphore.resetAll();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});

test.after(() => harness.cleanup());

for (const [form, refusal] of [
  ["inside the stream", quotaStream],
  ["as an HTTP 429", () => http429(QUOTA)],
] as const) {
  test(`#23854 the spent account answers last, ${form}: the step stays open for the other one`, async () => {
    const [limitedId] = await seed(["limited", "spent"]);
    const answers = { limited: () => http429(RATE), spent: refusal };
    const calls = simulate(answers);

    const first = await ask("first question");
    const pauseMs = stepPauseMs();
    console.log(
      `SENDS two accounts, ${form}: ${calls} status=${first.status} in ${first.ms}ms, step closed for ${pauseMs}ms`
    );
    assert.equal(calls.at(-1), "spent", `the spent account has to answer last: ${calls}`);
    assert.ok(calls.includes("limited"), "the other account has to be asked first");
    assert.ok(pauseMs < 60_000, `the step is closed for ${pauseMs}ms`);

    calls.length = 0;
    answers.limited = served;
    await clearConnectionCooldowns({ connectionIds: [limitedId] });

    const second = await ask("second question");
    console.log(`SENDS two accounts, ${form}, after: ${calls} status=${second.status}`);
    assert.equal(second.status, 200, second.text);
    assert.deepEqual(calls, ["limited"]);
  });
}

test("#23854 a request with no combo asks the spent account once before the next one answers", async () => {
  const [spentId, healthyId] = await seed(["spent", "healthy"]);
  // An old refusal whose pause is over does not keep the account out.
  await updateProviderConnection(healthyId, { lastErrorType: "quota_exhausted", errorCode: 429 });
  const calls = simulate({ spent: () => http429(QUOTA), healthy: served });

  const answer = await ask("first question", `chatgpt/${MODEL}`);

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, ["spent", "healthy"]);
  const spent = await getProviderConnectionById(spentId);
  assert.ok(spent?.rateLimitedUntil, "the spent account is paused");
  assert.equal(spent.lastErrorType, "quota_exhausted");
  assert.equal((await getProviderConnectionById(healthyId))?.rateLimitedUntil ?? null, null);
});

test("#23854 an account that answered HTTP 429 serves again as soon as its pause is cleared", async () => {
  const [spentId] = await seed(["spent"]);
  const answers = { spent: () => http429(QUOTA) };
  const calls = simulate(answers);
  assert.equal((await ask("first question", `chatgpt/${MODEL}`)).status, 429);

  // What the "Clear cooldown" button of the account saves.
  await updateProviderConnection(spentId, { rateLimitedUntil: null });
  answers.spent = served;
  calls.length = 0;
  const answer = await ask("second question", `chatgpt/${MODEL}`);

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, ["spent"]);
});

test("#23854 a single account with a spent plan serves again as soon as its pause is cleared", async () => {
  await seed(["spent"]);
  const answers = { spent: quotaStream };
  const calls = simulate(answers);

  const first = await ask("first question");
  const pauseMs = stepPauseMs();
  assert.deepEqual(calls.splice(0), ["spent"]);

  const paused = await ask("second question");
  console.log(
    `SENDS one account: status=${first.status}, step closed for ${pauseMs}ms, during the pause status=${paused.status} in ${paused.ms}ms`
  );
  assert.deepEqual(calls, [], "nothing is sent while the account is paused");

  answers.spent = served;
  await clearConnectionCooldowns({ all: true });
  const cleared = await ask("third question");
  console.log(`SENDS one account, after: ${calls} status=${cleared.status} in ${cleared.ms}ms`);
  assert.equal(cleared.status, 200, cleared.text);
  assert.deepEqual(calls, ["spent"]);
});

// What the client reads when the plan of the only account is spent, by how it was refused.
for (const [label, model, pinned, refusal, expected] of [
  [
    "after the answer has begun",
    `chatgpt/${MODEL}`,
    false,
    lateQuotaStream,
    { status: 200, code: QUOTA.code, retryAfterSec: null },
  ],
  // The account is paused and no other one can serve: no code, only when to come back.
  [
    "as an HTTP 429",
    `chatgpt/${MODEL}`,
    false,
    () => http429(QUOTA),
    { status: 429, code: undefined, retryAfterSec: 3600 },
  ],
  [
    "as an HTTP 429 of a pinned account",
    `chatgpt/${MODEL}`,
    true,
    () => http429(QUOTA),
    { status: 429, code: QUOTA.code, retryAfterSec: null },
  ],
  // The combo writes its own final error.
  [
    "at the start of the stream of a combo",
    "plan-rr",
    false,
    quotaStream,
    { status: 429, code: "rate_limit_exceeded", retryAfterSec: null },
  ],
] as const) {
  test(`#23854 the error a client gets, refused ${label}`, async () => {
    const [spentId] = await seed(["spent"]);
    simulate({ spent: refusal });

    const response: Response = await harness.handleChat(
      harness.buildRequest({
        headers: pinned ? { "x-omniroute-connection": spentId } : {},
        body: { model, stream: true, messages: [{ role: "user", content: label }] },
      })
    );
    const text = await response.text();
    const line = text.split("\n").find((part) => part.includes('"error":')) ?? "";
    const { error } = JSON.parse(line.replace(/^data: /, ""));
    const retryAfter = response.headers.get("retry-after");

    assert.match(error.message, /Subscription Sharing usage limit/);
    assert.deepEqual(
      {
        status: response.status,
        code: error.code,
        retryAfterSec: retryAfter === null ? null : Math.ceil(Number(retryAfter) / 60) * 60,
      },
      expected
    );
  });
}
