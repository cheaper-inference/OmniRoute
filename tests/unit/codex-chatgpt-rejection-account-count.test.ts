// #20266: the codex ChatGPT-account model refusal is learned as an exact-model lock only when
// another codex account can take the request over. With one account, Codex can return the
// refusal between successful calls on that same account, so the next request must still reach
// the upstream (the same contract as tests/unit/codex-model-false-cooldown.test.ts).
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-rejection-account-count");
const providersDb = await import("../../src/lib/db/providers.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const auth = await import("../../src/sse/services/auth.ts");
const MODEL = "gpt-6.1-sol";
const MESSAGE = `The '${MODEL}' model is not supported when using Codex with a ChatGPT account.`;
const TOK = { refuse: "fixture-token-count-refuse", serve: "fixture-token-count-serve" };
const calls = { refuse: 0, serve: 0 };

function completedSse(text: string): Response {
  const completed = {
    type: "response.completed",
    response: {
      id: "resp_fixture",
      object: "response",
      status: "completed",
      model: MODEL,
      output: [
        {
          id: "msg_fixture",
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text, annotations: [] }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    },
  };
  const delta = { type: "response.output_text.delta", item_id: "msg_fixture", delta: text };
  return new Response(
    `data: ${JSON.stringify(delta)}\n\ndata: ${JSON.stringify(completed)}\n\ndata: [DONE]\n\n`,
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

async function seedCodex(
  name: string,
  token: string,
  priority: number,
  isActive = true
): Promise<string> {
  const c = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    accessToken: token,
    refreshToken: `${token}-r`,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive,
    testStatus: "active",
    priority,
    providerSpecificData: {},
  });
  return String(c.id);
}

function rejectedModels(connectionId: string): string[] {
  return providersDb.readCodexUnsupportedModels(connectionId).map((entry) => entry.model);
}

function chatRequest(label: string) {
  return h.buildRequest({
    body: {
      model: `codex/${MODEL}`,
      stream: false,
      messages: [{ role: "user", content: `${label} ${crypto.randomUUID()}` }],
    },
  });
}

test.beforeEach(async () => {
  await h.resetStorage();
  locks.clearAllModelLockouts();
  calls.refuse = 0;
  calls.serve = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const token = (new Headers(init.headers).get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (token === TOK.refuse) {
      calls.refuse += 1;
      return Response.json({ detail: MESSAGE }, { status: 400 });
    }
    calls.serve += 1;
    return completedSse("served by the other account");
  };
});
test.after(() => {
  locks.clearAllModelLockouts();
  return h.cleanup();
});

test("one codex account: the refusal is not learned and the next request reaches the upstream", async () => {
  const only = await seedCodex("count-only", TOK.refuse, 1);
  for (const label of ["first", "second"]) {
    const res = await h.handleChat(chatRequest(label));
    const text = await res.text();
    assert.equal(res.status, 400, text);
  }
  assert.equal(calls.refuse, 2, "the second request reaches the upstream");
  assert.equal(locks.isModelLocked("codex", only, MODEL), false);
  assert.deepEqual(rejectedModels(only), []);
});

test("two codex accounts: the request moves on and only the refusing account keeps the rejection", async () => {
  const refusing = await seedCodex("count-refusing", TOK.refuse, 1);
  const serving = await seedCodex("count-serving", TOK.serve, 2);

  const first = await h.handleChat(chatRequest("first"));
  const firstText = await first.text();
  assert.equal(first.status, 200, firstText);
  assert.equal(first.headers.get("x-omniroute-selected-connection-id"), serving);
  assert.deepEqual(rejectedModels(refusing), [MODEL]);
  assert.deepEqual(rejectedModels(serving), []);

  const second = await h.handleChat(chatRequest("second"));
  const secondText = await second.text();
  assert.equal(second.status, 200, secondText);
  assert.equal(calls.refuse, 1, "the refusing account is not asked again");
  assert.equal(calls.serve, 2);
});

test("markAccountUnavailable: a lone codex account keeps the #10460 answer and learns nothing", async () => {
  const only = await seedCodex("mark-only", TOK.refuse, 1);
  const result = await auth.markAccountUnavailable(only, 400, MESSAGE, "codex", MODEL);
  assert.equal(result.shouldFallback, false);
  assert.equal((result as { reason?: string }).reason, "provider_model_unsupported");
  assert.equal(locks.isModelLocked("codex", only, MODEL), false);
  assert.deepEqual(rejectedModels(only), []);
});

test("markAccountUnavailable: an inactive codex account is not another account to move to", async () => {
  const refusing = await seedCodex("mark-active", TOK.refuse, 1);
  await seedCodex("mark-inactive", TOK.serve, 2, false);
  const result = await auth.markAccountUnavailable(refusing, 400, MESSAGE, "codex", MODEL);
  assert.equal(result.shouldFallback, false);
  assert.equal(locks.isModelLocked("codex", refusing, MODEL), false);
  assert.deepEqual(rejectedModels(refusing), []);
});
