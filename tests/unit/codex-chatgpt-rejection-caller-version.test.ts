// A Codex request advertises the CALLER's own client version upstream when it sends one
// (resolveCodexAdvertisedVersion). An older client can be refused a model that the account
// serves to current clients, so that refusal must not teach the exact-model lock: every account
// would learn it and current callers would lose the model for hours.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-rejection-caller-version");
const providersDb = await import("../../src/lib/db/providers.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const codexClient = await import("../../open-sse/config/codexClient.ts");
const MODEL = "gpt-6.1-sol";
const MESSAGE = `The '${MODEL}' model is not supported when using Codex with a ChatGPT account.`;
const OLD_VERSION = "0.1.0";
const NEWER_VERSION = "999.0.0";
const TOK = {
  a: "fixture-token-version-a",
  b: "fixture-token-version-b",
  refuse: "fixture-token-version-refuse",
};
const calls = { refused: 0, served: 0 };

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

async function seedCodex(name: string, token: string, priority: number): Promise<string> {
  const c = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    accessToken: token,
    refreshToken: `${token}-r`,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority,
    providerSpecificData: {},
  });
  return String(c.id);
}

function rejectedModels(connectionId: string): string[] {
  return providersDb.readCodexUnsupportedModels(connectionId).map((entry) => entry.model);
}

function chatRequest(label: string, headers: Record<string, string> = {}) {
  return h.buildRequest({
    headers,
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
  calls.refused = 0;
  calls.served = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  // The upstream refuses the model to an old client on every account, and to the "refuse"
  // account whatever the client version (a real per-account entitlement gap).
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const headers = new Headers(init.headers);
    const token = (headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (headers.get("version") === OLD_VERSION || token === TOK.refuse) {
      calls.refused += 1;
      return Response.json({ detail: MESSAGE }, { status: 400 });
    }
    calls.served += 1;
    return completedSse("served");
  };
});
test.after(() => {
  locks.clearAllModelLockouts();
  return h.cleanup();
});

test("an older caller client is refused on every account, nothing is learned, and a current caller is still served", async () => {
  const a = await seedCodex("version-a", TOK.a, 1);
  const b = await seedCodex("version-b", TOK.b, 2);

  const old = await h.handleChat(chatRequest("old client", { version: OLD_VERSION }));
  const oldText = await old.text();
  assert.equal(old.status, 400, oldText);
  assert.equal(calls.refused, 2, "both accounts were asked");
  assert.equal(locks.isModelLocked("codex", a, MODEL), false);
  assert.equal(locks.isModelLocked("codex", b, MODEL), false);
  assert.deepEqual(rejectedModels(a), []);
  assert.deepEqual(rejectedModels(b), []);

  const current = await h.handleChat(chatRequest("current client"));
  const currentText = await current.text();
  assert.equal(current.status, 200, currentText);
  assert.equal(current.headers.get("x-omniroute-selected-connection-id"), a);
  assert.equal(calls.served, 1);
});

test("a caller on a newer client than ours still teaches the lock for a real account refusal", async () => {
  const refusing = await seedCodex("version-refusing", TOK.refuse, 1);
  const serving = await seedCodex("version-serving", TOK.b, 2);

  const res = await h.handleChat(chatRequest("newer client", { version: NEWER_VERSION }));
  const text = await res.text();
  assert.equal(res.status, 200, text);
  assert.equal(res.headers.get("x-omniroute-selected-connection-id"), serving);
  assert.deepEqual(rejectedModels(refusing), [MODEL]);
  assert.deepEqual(rejectedModels(serving), []);
});

test("isCodexCallerVersionBehindDefault: only a caller version older than ours counts", () => {
  const own = codexClient.getCodexClientVersion();
  assert.match(own, /^\d+\.\d+\.\d+$/);
  assert.equal(codexClient.isCodexCallerVersionBehindDefault(null), false);
  assert.equal(codexClient.isCodexCallerVersionBehindDefault({}), false);
  assert.equal(codexClient.isCodexCallerVersionBehindDefault({ version: OLD_VERSION }), true);
  assert.equal(
    codexClient.isCodexCallerVersionBehindDefault({
      "user-agent": `codex_cli_rs/${OLD_VERSION} (Linux 6.8; x86_64) xterm`,
    }),
    true
  );
  assert.equal(codexClient.isCodexCallerVersionBehindDefault({ version: own }), false);
  assert.equal(codexClient.isCodexCallerVersionBehindDefault({ version: NEWER_VERSION }), false);
  assert.equal(codexClient.isCodexCallerVersionBehindDefault({ version: "nightly" }), false);
});
