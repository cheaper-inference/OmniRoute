import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "antigravity-effort-tier-reactive-retry-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
const ENV = "ANTIGRAVITY_EFFORT_TIER_SELECTION";

const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { __resetReactiveModelSyncForTests, __setReactiveSyncFnForTests } =
  await import("../../src/lib/providerModels/reactiveModelSync.ts");

const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  delete process.env[ENV];
  __setReactiveSyncFnForTests(null);
  __resetReactiveModelSyncForTests();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function createAccount(name: string) {
  return createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name,
    accessToken: "synthetic-token",
    projectId: "synthetic-project",
    isActive: true,
    providerSpecificData: { clientProfile: "cli", projectId: "synthetic-project" },
  });
}

function credentialsFor(connectionId: string) {
  return {
    accessToken: "synthetic-token",
    projectId: "synthetic-project",
    connectionId,
    providerSpecificData: { clientProfile: "cli", projectId: "synthetic-project" },
  };
}

function envelopeFor(model: string, reasoningEffort: string, credentials: object) {
  return translateRequest(
    "openai",
    "antigravity",
    model,
    {
      model,
      messages: [{ role: "user", content: "hi" }],
      reasoning_effort: reasoningEffort,
    },
    true,
    credentials,
    "antigravity"
  ) as Record<string, unknown>;
}

function stubSends(sentModels: string[]) {
  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    const parsed = JSON.parse(String(init?.body));
    sentModels.push(parsed.model);
    if (sentModels.length === 1) {
      return new Response(JSON.stringify({ error: { code: 404, message: "not found" } }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  }) as typeof fetch;
}

test("flag on: a 404 discovery-sync retry uses a tier first persisted by the sync", async () => {
  process.env[ENV] = "true";
  seedAntigravityCliVersionCache("1.5.31");
  __resetReactiveModelSyncForTests();

  const connection = await createAccount("helium-retry-account");
  const catalogWithHigh = [
    { id: "gemini-helium-low", name: "Gemini Helium (Low)", source: "imported" },
    { id: "gemini-helium-medium", name: "Gemini Helium (Medium)", source: "imported" },
    { id: "gemini-helium-high", name: "Gemini Helium (High)", source: "imported" },
  ];
  await replaceSyncedAvailableModelsForConnection("antigravity", connection.id, [
    ...catalogWithHigh.slice(0, 2),
  ]);
  let syncs = 0;
  __setReactiveSyncFnForTests(async () => {
    syncs += 1;
    await replaceSyncedAvailableModelsForConnection("antigravity", connection.id, catalogWithHigh);
    return true;
  });

  const credentials = credentialsFor(connection.id);
  const envelope = envelopeFor("gemini-helium-medium", "high", credentials);
  assert.equal(envelope.reasoning_effort, "high");

  const sentModels: string[] = [];
  stubSends(sentModels);
  const result = await new AntigravityExecutor().execute({
    model: "gemini-helium-medium",
    body: envelope,
    stream: true,
    credentials,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });

  assert.equal(result.response.status, 200);
  assert.equal(syncs, 1);
  assert.deepEqual(sentModels, ["gemini-helium-medium", "gemini-helium-high"]);
});

test("flag on: stripped Claude models use the raw effort on the initial send and fall back to the resolved model if the retry picks the failed id", async () => {
  process.env[ENV] = "true";
  seedAntigravityCliVersionCache("1.5.31");
  __resetReactiveModelSyncForTests();
  __setReactiveSyncFnForTests(async () => true);

  const connection = await createAccount("claude-retry-account");
  const credentials = credentialsFor(connection.id);
  const envelope = envelopeFor("claude-opus-5-5-medium", "high", credentials);
  assert.equal(envelope.reasoning_effort, "high");

  const sentModels: string[] = [];
  stubSends(sentModels);
  const result = await new AntigravityExecutor().execute({
    model: "claude-opus-5-5-medium",
    body: envelope,
    stream: true,
    credentials,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });

  assert.equal(result.response.status, 200);
  assert.deepEqual(sentModels, ["claude-opus-5-5-high", "claude-opus-5-5-medium"]);
});
