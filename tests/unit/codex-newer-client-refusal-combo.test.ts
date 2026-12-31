// The Codex backend refuses a model to a client that is too old: "The '<model>' model requires a
// newer version of Codex". A stored catalog can hold such a model while OmniRoute still advertises
// an older version, so the refusal must cost one attempt: the combo moves on, the account keeps
// serving its other models, and the model works as soon as a new enough version is sent.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-newer-client-refusal");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const GATED = "gpt-7.9-gated";
const OPEN = "gpt-6.1-sol";
const NEW_VERSION = "999.0.0";
const COMBO = "gated-then-open";
const REFUSAL =
  `The '${GATED}' model requires a newer version of Codex. ` +
  "Please upgrade to the latest app or CLI and try again.";
const calls: string[] = [];

function completedSse(model: string): Response {
  const completed = {
    type: "response.completed",
    response: {
      id: "resp_fixture",
      object: "response",
      status: "completed",
      model,
      output: [
        {
          id: "msg_fixture",
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: "served", annotations: [] }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    },
  };
  const delta = { type: "response.output_text.delta", item_id: "msg_fixture", delta: "served" };
  return new Response(
    `data: ${JSON.stringify(delta)}\n\ndata: ${JSON.stringify(completed)}\n\ndata: [DONE]\n\n`,
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

const row = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  name: id,
  source: "imported",
  apiFormat: "responses",
  supportedEndpoints: ["responses"],
  ...extra,
});

async function seedAccount(name: string, priority: number): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    accessToken: `fixture-token-${name}`,
    refreshToken: `fixture-token-${name}-r`,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority,
    providerSpecificData: {},
  });
  const id = String(connection.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection("codex", id, [
    row(OPEN),
    row(GATED, { minimalClientVersion: NEW_VERSION }),
  ] as Parameters<typeof modelsDb.replaceSyncedAvailableModelsForConnection>[2]);
  return id;
}

function send(model: string, headers: Record<string, string> = {}, stream = false) {
  return h.handleChat(
    h.buildRequest({
      headers,
      body: {
        model,
        stream,
        messages: [{ role: "user", content: `gated ${crypto.randomUUID()}` }],
      },
    })
  );
}

test.beforeEach(async () => {
  await h.resetStorage();
  locks.clearAllModelLockouts();
  calls.length = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const model = String(JSON.parse(String(init.body)).model);
    calls.push(model);
    if (model === GATED && new Headers(init.headers).get("version") !== NEW_VERSION) {
      return Response.json({ detail: REFUSAL }, { status: 400 });
    }
    return completedSse(model);
  };
});
test.after(() => {
  locks.clearAllModelLockouts();
  return h.cleanup();
});

for (const stream of [false, true]) {
  test(`a combo moves on when Codex asks for a newer client (stream: ${stream})`, async () => {
    const id = await seedAccount("one", 1);
    await combosDb.createCombo({
      name: COMBO,
      strategy: "priority",
      models: [{ model: `codex/${GATED}` }, { model: `codex/${OPEN}` }],
    });

    for (let round = 1; round <= 2; round += 1) {
      const res = await send(COMBO, {}, stream);
      const text = await res.text();
      assert.equal(res.status, 200, `round ${round}: ${text}`);
      assert.match(text, /served/);
    }
    // One refused attempt per request: nothing was locked, so the model is tried again.
    assert.deepEqual(calls, [GATED, OPEN, GATED, OPEN]);
    assert.equal(locks.isModelLocked("codex", id, OPEN), false);
  });
}

test("a direct request gets the refusal and the account keeps serving its other models", async () => {
  const id = await seedAccount("one", 1);

  const refused = await send(`codex/${GATED}`);
  const refusedText = await refused.text();
  assert.equal(refused.status, 400, refusedText);
  assert.match(refusedText, /newer version of Codex/);
  assert.deepEqual(calls, [GATED]);
  assert.equal(locks.isModelLocked("codex", id, GATED), false);

  const other = await send(`codex/${OPEN}`);
  assert.equal(other.status, 200, await other.text());
});

test("a caller on a new enough client is served right after a refusal to an older one", async () => {
  await seedAccount("one", 1);
  await seedAccount("two", 2);

  const refused = await send(`codex/${GATED}`);
  assert.equal(refused.status, 400, await refused.text());
  assert.deepEqual(calls, [GATED], "the refusal is about the client, so one account is asked");

  const served = await send(`codex/${GATED}`, { version: NEW_VERSION });
  assert.equal(served.status, 200, await served.text());
});
