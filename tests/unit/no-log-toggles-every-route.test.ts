import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-no-log-routes-"));
process.env.DATA_DIR = TEST_DATA_DIR;

// The Logging switches promise that message content is never stored. Only the chat handler
// resolves them before it saves, so the other routes rely on the call-log writer to do it.
const core = await import("../../src/lib/db/core.ts");
const { getSettings, updateSettings } = await import("../../src/lib/db/settings.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { mergeModelCompatOverride } = await import("../../src/lib/db/models.ts");
const { getCallLogById } = await import("../../src/lib/usage/callLogs.ts");
const { runWithCallLogApiKeyContext } = await import("../../src/lib/usage/callLogApiKeyContext.ts");
const { persistResponsesWsCallHistory } =
  await import("../../src/app/api/internal/codex-responses-ws/history.ts");
const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");

const PRIVATE_TEXT = "private text of this request";

type Route = {
  name: string;
  provider: string;
  model: string;
  send: (connectionId: string) => Promise<unknown>;
};

async function withUpstream(reply: unknown, run: () => Promise<unknown>): Promise<void> {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json(reply);
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
}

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
  core.getDbInstance().exec("DELETE FROM call_logs;");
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

test("the global switch has one setting, loggingEnabled", async () => {
  const settings = (await getSettings()) as Record<string, unknown>;
  assert.equal(settings.loggingEnabled, true);
  assert.equal("noLogPayloads" in settings, false);
  assert.equal("noLogPayloads" in updateSettingsSchema.parse({ noLogPayloads: false }), false);
});
