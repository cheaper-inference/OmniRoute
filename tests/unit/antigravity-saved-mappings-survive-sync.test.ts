/**
 * What a person chose on the CLI Code or Agent Bridge page must outlive the Antigravity model
 * sync, which runs by itself 90 seconds after startup and every 6 hours. All three write the same
 * `mitmAlias` entry, and the sync used to replace it whole.
 *
 * The page routes, the sync route, the proxy's lookup and the executor are the real ones. Only
 * Antigravity's HTTP answers are fake.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const { resolveMappedOverride } = require("../../src/mitm/_internal/standaloneRouting.cjs");
const aliasConfigShim = require("../../src/mitm/_internal/aliasConfig.cjs");

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "antigravity-saved-mappings-"));
process.env.DATA_DIR = DATA_DIR;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { setMappings, syncAgentBridgeMappingsToMitmAlias } =
  await import("../../src/lib/db/agentBridgeMappings.ts");
const { setMitmAliasAll } = await import("../../src/lib/db/models/mitmAlias.ts");
const { buildModelSyncInternalHeaders } =
  await import("../../src/shared/services/modelSyncScheduler.ts");
const { seedAntigravityIdeVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const aliasRoute = await import("../../src/app/api/cli-tools/antigravity-mitm/alias/route.ts");

const ALIAS_URL = "http://localhost/api/cli-tools/antigravity-mitm/alias?tool=antigravity";
const originalFetch = globalThis.fetch;
const KEPT = [
  "claude-sonnet-4-6",
  "gemini-3-flash",
  "gemini-3.1-pro-low",
  "gemini-3.1-pro-high",
  "gemini-pro-agent",
  "gemini-4-carbon-medium",
];
const ACCOUNT = [...KEPT, "gpt-oss-120b", "gemini-4-neon-high", "going-away"];
/** Later a model left, another came, two go by their other id and Carbon got a plain id too. */
const ACCOUNT_LATER = [
  ...KEPT,
  "gpt-oss-120b-medium",
  "gemini-4-neon",
  "gemini-4-carbon",
  "just-arrived",
];
let connectionId = "";
let accountModels: string[] = [];
let sentModel = "";

globalThis.fetch = async (input, init) => {
  const url = new URL(String(input));
  if (url.pathname === `/api/providers/${connectionId}/models`) {
    return modelsRoute.GET(new Request(url, init), { params: { id: connectionId } });
  }
  if (url.pathname === "/v1internal:fetchAvailableModels") {
    const models = Object.fromEntries(accountModels.map((id) => [id, { displayName: id }]));
    return Response.json({ models });
  }
  if (url.pathname === "/v1internal:streamGenerateContent") {
    sentModel = JSON.parse(String(init?.body)).model;
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { headers: { "Content-Type": "text/event-stream" } }
    );
  }
  return new Response(null, { status: 404 });
};

async function syncModels(ids: string[]) {
  accountModels = ids;
  const res = await syncRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models`, {
      method: "POST",
      headers: buildModelSyncInternalHeaders(),
    }),
    { params: { id: connectionId } }
  );
  assert.equal(res.status, 200);
}

async function loadCliCodePage(): Promise<Record<string, object>> {
  return (await (await aliasRoute.GET(new Request(ALIAS_URL))).json()).aliases;
}

/** The page changes the edited rows and sends back every row it loaded. */
async function saveOnCliCodePage(edited: Record<string, object>, loaded?: Record<string, object>) {
  const mappings = { ...(loaded ?? (await loadCliCodePage())), ...edited };
  const res = await aliasRoute.PUT(
    new Request(ALIAS_URL, {
      method: "PUT",
      body: JSON.stringify({ tool: "antigravity", mappings }),
    })
  );
  assert.equal(res.status, 200);
}

function saveOnAgentBridgePage(source: string, target: string) {
  setMappings("antigravity", [{ source, target }]);
  syncAgentBridgeMappingsToMitmAlias("antigravity");
}

/** What the proxy uses for a request the Antigravity IDE makes for `model`. */
function proxyUses(model: string) {
  return resolveMappedOverride(model, "antigravity", {
    fs,
    dbFile: path.join(DATA_DIR, "db.json"),
    getSqliteDb: getDbInstance,
    aliasConfigShim,
  });
}

test.beforeEach(async () => {
  resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  seedAntigravityIdeVersionCache("2.1.1");
  const connection = await createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "test account",
    accessToken: "synthetic-token",
    isActive: true,
    testStatus: "active",
  });
  connectionId = String(connection.id);
  await syncModels(ACCOUNT);
});

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the model sync keeps what was saved on the CLI Code page", async () => {
  const chosen = {
    "gemini-3-flash": { model: "openai/gpt-5.5" },
    "gemini-3.1-pro-low": { model: "antigravity/claude-sonnet-4-6" },
    // The account lists both ids of this model, and the sync would pick the other one.
    "gemini-3.1-pro-high": { model: "antigravity/gemini-pro-agent" },
    "claude-sonnet-4-6": { model: "antigravity/claude-sonnet-4-6", reasoningEffort: "high" },
  };
  await saveOnCliCodePage(chosen);
  await syncModels(ACCOUNT);

  for (const [model, choice] of Object.entries(chosen)) {
    assert.deepEqual(proxyUses(model), choice, model);
  }
});

test("rows nobody edited keep following the account's models", async () => {
  await saveOnCliCodePage({ "gemini-3-flash": { model: "openai/gpt-5.5" } });
  await syncModels(ACCOUNT);
  await syncModels(ACCOUNT_LATER);

  assert.equal(proxyUses("going-away"), null);
  assert.deepEqual(proxyUses("just-arrived"), { model: "antigravity/just-arrived" });
  assert.deepEqual(proxyUses("gpt-oss-120b"), { model: "antigravity/gpt-oss-120b-medium" });
  assert.deepEqual(proxyUses("gemini-4-neon"), { model: "antigravity/gemini-4-neon" });
  assert.deepEqual(proxyUses("gemini-4-carbon"), { model: "antigravity/gemini-4-carbon" });
  assert.deepEqual(proxyUses("gemini-3-flash"), { model: "openai/gpt-5.5" });
});

test("saving a page loaded before the models changed does not bring an old id back", async () => {
  const loaded = await loadCliCodePage();
  await syncModels(ACCOUNT_LATER);
  await saveOnCliCodePage({}, loaded);
  await syncModels(ACCOUNT_LATER);

  assert.deepEqual(proxyUses("gpt-oss-120b"), { model: "antigravity/gpt-oss-120b-medium" });
  assert.deepEqual(proxyUses("gemini-4-neon"), { model: "antigravity/gemini-4-neon" });
});

test("a row the sync of an earlier version wrote follows the current one", async () => {
  // Which id each model goes by changes from one version to the next.
  await setMitmAliasAll("antigravity", { "gpt-oss-120b": "antigravity/gpt-oss-120b-high" });
  await syncModels(ACCOUNT);

  assert.deepEqual(proxyUses("gpt-oss-120b"), { model: "antigravity/gpt-oss-120b" });
});

test("a saved reasoning effort stays when the account's models change", async () => {
  await saveOnCliCodePage({
    "gpt-oss-120b": { model: "antigravity/gpt-oss-120b", reasoningEffort: "high" },
    "going-away": { model: "antigravity/going-away", reasoningEffort: "high" },
  });
  await syncModels(ACCOUNT_LATER);

  assert.deepEqual(proxyUses("gpt-oss-120b"), {
    model: "antigravity/gpt-oss-120b-medium",
    reasoningEffort: "high",
  });
  assert.deepEqual(proxyUses("going-away"), {
    model: "antigravity/going-away",
    reasoningEffort: "high",
  });
});

test("a row cleared on the CLI Code page goes back to the account's model", async () => {
  await saveOnCliCodePage({
    "gemini-3-flash": { model: "openai/gpt-5.5" },
    "claude-sonnet-4-6": { model: "openai/gpt-5.5", reasoningEffort: "high" },
  });
  await syncModels(ACCOUNT);
  // The clear button empties the model and leaves the reasoning effort.
  await saveOnCliCodePage({
    "gemini-3-flash": { model: "" },
    "claude-sonnet-4-6": { model: "", reasoningEffort: "high" },
  });
  await syncModels(ACCOUNT);

  assert.deepEqual(proxyUses("gemini-3-flash"), { model: "antigravity/gemini-3-flash" });
  assert.deepEqual(proxyUses("claude-sonnet-4-6"), {
    model: "antigravity/claude-sonnet-4-6",
    reasoningEffort: "high",
  });
});

test("the model sync keeps an Agent Bridge mapping to another provider", async () => {
  saveOnAgentBridgePage("gemini-3-flash", "openai/gpt-5.5");
  await syncModels(ACCOUNT);

  assert.deepEqual(proxyUses("gemini-3-flash"), { model: "openai/gpt-5.5" });
  assert.deepEqual((await loadCliCodePage())["gemini-3-flash"], { model: "openai/gpt-5.5" });
});

test("a direct request ignores a mapping to another provider or to a combo", async () => {
  for (const target of ["openai/gpt-5.5", "my-combo"]) {
    saveOnAgentBridgePage("gemini-3-flash", target);
    const { response } = await new AntigravityExecutor().execute({
      model: "antigravity/gemini-3-flash",
      body: { request: { contents: [{ role: "user", parts: [{ text: "hello" }] }] } },
      stream: true,
      credentials: { connectionId, accessToken: "synthetic-token", projectId: "synthetic-project" },
      log: { debug() {}, warn() {} },
    });
    await response.text();

    assert.equal(sentModel, "gemini-3-flash", target);
  }
});
