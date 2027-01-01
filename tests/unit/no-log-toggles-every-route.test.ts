import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-no-log-routes-"));
process.env.DATA_DIR = TEST_DATA_DIR;

// The Logging switches promise that call logs never store message content. Only the chat handler
// resolves them before it saves, so the other routes rely on the call-log writer to do it.
const core = await import("../../src/lib/db/core.ts");
const { getSettings, updateSettings } = await import("../../src/lib/db/settings.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { mergeModelCompatOverride } = await import("../../src/lib/db/models.ts");
const { getCallLogById, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { runWithCallLogApiKeyContext } = await import("../../src/lib/usage/callLogApiKeyContext.ts");
const { persistResponsesWsCallHistory } =
  await import("../../src/app/api/internal/codex-responses-ws/history.ts");
const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const searchRoute = await import("../../src/app/api/v1/search/route.ts");
const { logAdmissionRejection } = await import("../../src/sse/handlers/admissionRejectionLog.ts");
const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");

const PRIVATE_TEXT = "private text of this request";

type Route = {
  name: string;
  provider: string;
  model: string;
  send: (connectionId: string) => Promise<unknown>;
};

async function withFetch(reply: typeof fetch, run: () => Promise<unknown>): Promise<void> {
  const original = globalThis.fetch;
  globalThis.fetch = reply;
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
}

const withUpstream = (reply: unknown, run: () => Promise<unknown>) =>
  withFetch(async () => Response.json(reply), run);

/** Answers the three MCP calls of a Z.AI search with an empty result. */
const zaiMcpServer: typeof fetch = async (_url, init) => {
  const { id, method } = init?.body ? JSON.parse(String(init.body)) : { id: null, method: "" };
  if (method === "initialize") {
    const serverInfo = { name: "zai-mcp", version: "1.0" };
    const result = { protocolVersion: "2024-11-05", capabilities: {}, serverInfo };
    return Response.json({ jsonrpc: "2.0", id, result });
  }
  if (method === "tools/call") {
    const content = [{ type: "text", text: JSON.stringify(JSON.stringify([])) }];
    return Response.json({ jsonrpc: "2.0", id, result: { content } });
  }
  return new Response(null, { status: method === "notifications/initialized" ? 202 : 405 });
};

const searchZai = (connectionId: string) =>
  handleSearch({
    query: PRIVATE_TEXT,
    provider: "zai-search",
    maxResults: 2,
    searchType: "web",
    credentials: { apiKey: "test-key" },
    connectionId,
    log: null,
  });

let cachedSearches = 0;

const routes: Route[] = [
  {
    name: "embeddings",
    provider: "openai",
    model: "text-embedding-3-small",
    send: (connectionId) =>
      withUpstream(
        { data: [{ index: 0, embedding: [0.1, 0.2] }], usage: { prompt_tokens: 3 } },
        () =>
          handleEmbedding({
            body: { model: "openai/text-embedding-3-small", input: PRIVATE_TEXT },
            credentials: { apiKey: "test-key" },
            connectionId,
            log: null,
          })
      ),
  },
  {
    // The image handlers leave the connection out of the entry: the route binds it to the request.
    name: "images",
    provider: "openai",
    model: "gpt-image-1",
    send: (connectionId) =>
      withUpstream({ created: 1, data: [{ b64_json: "aW1hZ2U=" }] }, () =>
        runWithCallLogApiKeyContext({ apiKeyId: null, apiKeyName: null, connectionId }, () =>
          handleImageGeneration({
            body: { model: "openai/gpt-image-1", prompt: PRIVATE_TEXT },
            credentials: { apiKey: "test-key", connectionId },
            log: null,
          })
        )
      ),
  },
  {
    name: "Codex WebSocket",
    provider: "codex",
    model: "gpt-5.5",
    send: (connectionId) =>
      persistResponsesWsCallHistory({
        provider: "codex",
        model: "gpt-5.5",
        connectionId,
        status: 200,
        success: true,
        clientRequest: { model: "gpt-5.5", input: PRIVATE_TEXT },
        providerRequest: { model: "gpt-5.5", input: PRIVATE_TEXT },
        terminalMessage: {
          type: "response.completed",
          response: { id: "resp_1", output_text: PRIVATE_TEXT, usage: { input_tokens: 3 } },
        },
      }),
  },
  {
    name: "Z.AI search",
    provider: "zai-search",
    model: "zai-search",
    send: (connectionId) => withFetch(zaiMcpServer, () => searchZai(connectionId)),
  },
  {
    // The second identical search is answered from the cache, and the route saves its row.
    name: "cached search",
    provider: "serper-search",
    model: "serper-search",
    send: async () => {
      const query = `${PRIVATE_TEXT} ${++cachedSearches}`;
      const reply = { organic: [{ title: "Result", link: "https://example.com", snippet: "s" }] };
      const search = async () => {
        const response = await searchRoute.POST(
          new Request("http://localhost/api/v1/search", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ query, provider: "serper-search", search_type: "web" }),
          })
        );
        return ((await response.json()) as { cached?: boolean }).cached;
      };
      await withUpstream(reply, async () => {
        assert.equal(await search(), false);
        assert.ok(await waitForCallLogSaves(15_000));
        core.getDbInstance().exec("DELETE FROM call_logs;");
        assert.equal(await search(), true);
      });
    },
  },
];

type SavedRow = { id: string; status: number; model: string; detail_state: string };

/** The handlers do not wait for the save: wait for the row and for its body file. */
async function readSavedCall(): Promise<{ row: SavedRow; stored: string }> {
  const db = core.getDbInstance();
  for (let attempt = 0; attempt < 400; attempt++) {
    const row = db.prepare("SELECT id, status, model, detail_state FROM call_logs").get() as
      SavedRow | undefined;
    if (row && row.detail_state !== "pending") {
      return { row, stored: JSON.stringify(await getCallLogById(row.id)) };
    }
    await sleep(25);
  }
  throw new Error("the call log was not saved");
}

async function connect(provider: string, noLog?: boolean): Promise<string> {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-${Math.random().toString(36).slice(2)}`,
    apiKey: `test-key-${Math.random().toString(36).slice(2)}`,
    ...(noLog === undefined ? {} : { providerSpecificData: { noLog } }),
  });
  return String(connection.id);
}

test.before(async () => {
  // Embeddings keep only a summary of the request unless detailed logging is on.
  await updateSettings({ call_log_pipeline_enabled: true });
});

test.beforeEach(() => {
  core.getDbInstance().exec("DELETE FROM call_logs; DELETE FROM provider_connections;");
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const route of routes) {
  const assertContentWithheld = async (connectionId: string) => {
    await route.send(connectionId);
    const { row, stored } = await readSavedCall();
    assert.equal(stored.includes(PRIVATE_TEXT), false, "the message content was stored");
    assert.equal(row.detail_state, "none");
    assert.equal(row.status, 200);
    assert.ok(row.model.endsWith(route.model), `the model is still recorded, got ${row.model}`);
  };

  test(`${route.name}: content is stored while every switch is on`, async () => {
    await route.send(await connect(route.provider, false));
    const { stored } = await readSavedCall();
    assert.equal(stored.includes(PRIVATE_TEXT), true);
  });

  test(`${route.name}: the global switch withholds the content`, async () => {
    await updateSettings({ loggingEnabled: false });
    try {
      await assertContentWithheld(await connect(route.provider));
    } finally {
      await updateSettings({ loggingEnabled: true });
    }
  });

  test(`${route.name}: the connection switch withholds the content`, async () => {
    await assertContentWithheld(await connect(route.provider, true));
  });

  test(`${route.name}: the model switch withholds the content`, async () => {
    mergeModelCompatOverride(route.provider, route.model, { noLog: true });
    try {
      await assertContentWithheld(await connect(route.provider));
    } finally {
      mergeModelCompatOverride(route.provider, route.model, { noLog: null });
    }
  });
}

test("Z.AI search: the connection switch withholds the query of a failed search", async () => {
  const unreachable: typeof fetch = async () => {
    throw new Error("Connection refused");
  };
  await withFetch(unreachable, async () => searchZai(await connect("zai-search", true)));
  const { row, stored } = await readSavedCall();
  assert.equal(row.status, 502);
  assert.equal(stored.includes(PRIVATE_TEXT), false, "the message content was stored");
});

// A request rejected before dispatch has no provider yet: its row has "-" and the client's model.
const reject = async (model: string) => {
  await logAdmissionRejection(Response.json({ error: { code: "busy" } }, { status: 503 }), {
    request: { url: "http://localhost/v1/chat/completions" },
    model,
    requestBody: { model, messages: [{ role: "user", content: PRIVATE_TEXT }] },
    apiKeyId: null,
    apiKeyName: null,
    correlationId: null,
  });
  const { row, stored } = await readSavedCall();
  assert.equal(row.status, 503);
  return stored.includes(PRIVATE_TEXT);
};

test("rejected request: the model switch follows the provider named in the model", async (t) => {
  const nodeId = "openai-compatible-chat-no-log";
  await createProviderNode({
    id: nodeId,
    type: "openai-compatible",
    name: "My node",
    prefix: "mynode",
    apiType: "chat",
    baseUrl: "https://example.com/v1",
  });
  mergeModelCompatOverride("codex", "gpt-5.5", { noLog: true });
  mergeModelCompatOverride(nodeId, "vendor/model-a", { noLog: true });
  const cases: Array<[model: string, stored: boolean]> = [
    ["codex/gpt-5.5", false],
    ["cx/gpt-5.5", false],
    ["mynode/vendor/model-a", false],
    ["cx/gpt-5.6-sol", true],
    ["openai/gpt-5.5", true],
  ];
  for (const [model, stored] of cases) {
    await t.test(`${model} is ${stored ? "stored" : "withheld"}`, async () => {
      core.getDbInstance().exec("DELETE FROM call_logs;");
      assert.equal(await reject(model), stored);
    });
  }
});

test("the global switch has one setting, loggingEnabled", async () => {
  const settings = (await getSettings()) as Record<string, unknown>;
  assert.equal(settings.loggingEnabled, true);
  assert.equal("noLogPayloads" in settings, false);
  assert.equal("noLogPayloads" in updateSettingsSchema.parse({ noLogPayloads: false }), false);
});
