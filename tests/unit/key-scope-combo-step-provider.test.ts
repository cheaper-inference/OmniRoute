/**
 * A combo selects an account while it checks a step, and the step resolves its model again
 * when it is sent. With a bare model id and a key limited to some connections the two can
 * pick different providers. The step is then sent with an account of its own provider.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("key-scope-combo-step-provider");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { BaseExecutor, apiKeysDb, buildRequest, combosDb, handleChat, settingsDb } = harness;

const NODE = "openai-compatible-key-scope";
const NODE_HOST = "node.key-scope.test";
// Only the imported model lists carry this id.
const LISTED_MODEL = "gpt-9-key-scope";

type Call = { upstream: string; credential: string };
const calls: Call[] = [];

function codexAnswer() {
  const events = [
    { type: "response.created", response: { id: "r", status: "in_progress", output: [] } },
    { type: "response.output_text.delta", delta: "OK", output_index: 0, content_index: 0 },
    {
      type: "response.completed",
      response: {
        id: "r",
        status: "completed",
        output: [
          { type: "message", role: "assistant", content: [{ type: "output_text", text: "OK" }] },
        ],
        usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
      },
    },
  ];
  const body = events.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join("");
  return new Response(body, { headers: { "content-type": "text/event-stream" } });
}

function stubUpstreams() {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const { hostname } = new URL(String(url));
    const upstream = hostname === "chatgpt.com" ? "codex" : hostname === NODE_HOST ? "node" : null;
    if (!upstream) return Response.json({ data: [] });
    const { authorization = "" } = harness.toPlainHeaders(init?.headers);
    calls.push({ upstream, credential: authorization.replace(/^Bearer /i, "") });
    return upstream === "codex" ? codexAnswer() : harness.buildOpenAIResponse("OK", LISTED_MODEL);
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

const connectNode = () =>
  connect(NODE, {
    authType: "apikey",
    apiKey: "node-credential",
    providerSpecificData: { baseUrl: `https://${NODE_HOST}/v1`, prefix: "scoped" },
  });
const connectCodex = () =>
  connect("codex", {
    authType: "oauth",
    email: "codex@example.test",
    accessToken: "codex-credential",
    refreshToken: "codex-refresh",
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  });

const listModel = (provider: string, connectionId: string) =>
  modelsDb.replaceSyncedAvailableModelsForConnection(provider, connectionId, [
    { id: LISTED_MODEL, name: LISTED_MODEL },
  ]);

async function ask(model: string, allowedConnections: string[]) {
  const key = await apiKeysDb.createApiKey(`key scope ${crypto.randomUUID()}`, "machine-key-scope");
  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedConnections });
  stubUpstreams();
  const body = {
    model,
    messages: [{ role: "user", content: `Reply with OK only. ${crypto.randomUUID()}` }],
    max_tokens: 16,
    stream: false,
  };
  return handleChat(buildRequest({ authKey: key.key, body }));
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await harness.resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0 });
});

test.after(async () => {
  await harness.cleanup();
});

test("a bare combo step is checked and sent with the same provider's account", async () => {
  await providersDb.createProviderNode({
    id: NODE,
    type: "openai-compatible",
    name: "Key scope node",
    prefix: "scoped",
    baseUrl: `https://${NODE_HOST}/v1`,
    apiType: "chat",
  });
  const nodeId = await connectNode();
  const codexId = await connectCodex();
  // Codex takes a bare id only while OpenAI is not among the connections that count.
  await connect("openai", { authType: "apikey", apiKey: "openai-credential" });
  await listModel(NODE, nodeId);
  await listModel("codex", codexId);
  await combosDb.createCombo({ name: "scoped", strategy: "priority", models: [LISTED_MODEL] });

  const direct = await ask(LISTED_MODEL, [nodeId, codexId]);
  assert.equal(direct.status, 200, await direct.clone().text());
  assert.deepEqual(calls, [{ upstream: "codex", credential: "codex-credential" }]);

  const viaCombo = await ask("scoped", [nodeId, codexId]);
  assert.equal(viaCombo.status, 200, await viaCombo.clone().text());
  assert.deepEqual(calls, [{ upstream: "codex", credential: "codex-credential" }]);
});
