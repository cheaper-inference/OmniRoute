// #20266 on the release base: a codex 429 rotates A -> B inside the provider pipeline (#18425).
// The success that drops a learned exact-model rejection must drop it on B, the account that
// served the model, and leave A, the account first selected, untouched.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-rejection-served-account");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const MODEL = "gpt-5.6-luna";
const TOK = { first: "fixture-token-reject-a", second: "fixture-token-reject-b" };
const ids = { a: "", b: "" };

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

async function seedCodex(name: string, token: string, priority: number) {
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

// A rejection another request learns for this account while this request is in flight. It goes
// straight to the row: this request's codex write fence belongs to the account it started on.
function learnRejection(connectionId: string) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT provider_specific_data FROM provider_connections WHERE id = ?")
    .get(connectionId) as { provider_specific_data: string | null } | undefined;
  const psd = JSON.parse(row?.provider_specific_data || "{}") as Record<string, unknown>;
  psd.codexUnsupportedModelsUntil = {
    ...((psd.codexUnsupportedModelsUntil as Record<string, string> | undefined) ?? {}),
    [MODEL]: new Date(Date.now() + 3600_000).toISOString(),
  };
  db.prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = ?").run(
    JSON.stringify(psd),
    connectionId
  );
}

function rejectedModels(connectionId: string): string[] {
  return providersDb.readCodexUnsupportedModels(connectionId).map((entry) => entry.model);
}

test.beforeEach(async () => {
  await h.resetStorage();
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const token = (new Headers(init.headers).get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (token === TOK.first) {
      learnRejection(ids.a);
      return new Response(
        JSON.stringify({ error: { type: "usage_limit_reached", message: "limit reached" } }),
        { status: 429, headers: { "Content-Type": "application/json", "Retry-After": "60" } }
      );
    }
    learnRejection(ids.b);
    return completedSse("served by the second account");
  };
});
test.after(() => h.cleanup());

test("after a 429 rotation A -> B the success drops the exact-model rejection on B, not on A", async () => {
  ids.a = await seedCodex("reject-a", TOK.first, 1);
  ids.b = await seedCodex("reject-b", TOK.second, 2);
  const res = await h.handleChat(
    h.buildRequest({
      body: {
        model: `codex/${MODEL}`,
        stream: false,
        messages: [{ role: "user", content: `rotate ${crypto.randomUUID()}` }],
      },
    })
  );
  await res.text();
  assert.equal(res.headers.get("x-omniroute-selected-connection-id"), ids.b, "B served");
  assert.deepEqual(rejectedModels(ids.b), [], "the account that served drops its rejection");
  assert.deepEqual(rejectedModels(ids.a), [MODEL], "the account that only returned 429 keeps it");
});
