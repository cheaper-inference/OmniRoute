/**
 * KEA-6305: Claude Code sends bare, hyphenated Claude ids (claude-opus-5-5). When two or more
 * active connections serve the same model under its dotted id (claude-opus-5.5) and none of them
 * is the model maker, the request failed with 400 "Ambiguous model" even though every candidate
 * could serve it. The provider connected first now keeps the id and the others become failover
 * targets, so the outcome depends on the order the user connected providers, never on their ids.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-6305-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const deletion = await import("../../src/lib/db/providers/deletion.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const PROVIDERS = ["openrouter", "together", "groq", "bazaarlink"];

async function connect(provider: string, syncedModels = ["claude-opus-5.5"]) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-conn`,
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  if (syncedModels.length > 0) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      provider,
      connection.id,
      syncedModels.map((id) => ({ id, name: id, source: "imported" }))
    );
  }
  // Keep creation timestamps apart so the connection order is unambiguous.
  await new Promise((resolve) => setTimeout(resolve, 5));
}

async function resolveAfterConnecting(providers: string[]) {
  for (const provider of PROVIDERS) await deletion.deleteProviderConnectionsByProvider(provider);
  for (const provider of providers) await connect(provider);
  const info = (await getModelInfoCore("claude-opus-5-5", null)) as Record<string, unknown>;
  return {
    provider: info.provider,
    model: info.model,
    errorType: info.errorType,
    failoverTargets: info.failoverTargets,
  };
}

test("two active servers of the dotted id: the provider connected first serves the bare id", async () => {
  assert.deepEqual(await resolveAfterConnecting(["openrouter", "together"]), {
    provider: "openrouter",
    model: "claude-opus-5.5",
    errorType: undefined,
    failoverTargets: ["together/claude-opus-5.5"],
  });
});

test("the connection order decides, not the provider id", async () => {
  assert.deepEqual(await resolveAfterConnecting(["together", "openrouter"]), {
    provider: "together",
    model: "claude-opus-5.5",
    errorType: undefined,
    failoverTargets: ["openrouter/claude-opus-5.5"],
  });
});

test("connecting another server later does not take the bare id away", async () => {
  const info = await resolveAfterConnecting(["openrouter", "groq", "together"]);
  assert.equal(info.errorType, undefined);
  assert.equal(info.provider, "openrouter");
  assert.deepEqual(info.failoverTargets, ["groq/claude-opus-5.5", "together/claude-opus-5.5"]);
});

// bazaarlink lists claude-sonnet-4.6 in the built-in catalog, so it is a static server of the dotted
// id. Once its live model list is synced and not empty, that list decides whether it serves it.
async function resolveSonnetAfterConnecting(connections: Array<[string, string[]]>) {
  for (const provider of PROVIDERS) await deletion.deleteProviderConnectionsByProvider(provider);
  for (const [provider, syncedModels] of connections) await connect(provider, syncedModels);
  const info = (await getModelInfoCore("claude-sonnet-4-6", null)) as Record<string, unknown>;
  return {
    provider: info.provider,
    model: info.model,
    errorType: info.errorType,
    failoverTargets: info.failoverTargets,
  };
}

test("a provider connected first whose live model list leaves the dotted id out is skipped", async () => {
  assert.deepEqual(
    await resolveSonnetAfterConnecting([
      ["bazaarlink", ["gpt-5.5"]],
      ["openrouter", ["claude-sonnet-4.6"]],
    ]),
    {
      provider: "openrouter",
      model: "claude-sonnet-4.6",
      errorType: undefined,
      failoverTargets: undefined,
    }
  );
});

test("without a live model list, a catalog provider connected first keeps the bare id", async () => {
  assert.deepEqual(
    await resolveSonnetAfterConnecting([
      ["bazaarlink", []],
      ["openrouter", ["claude-sonnet-4.6"]],
    ]),
    {
      provider: "bazaarlink",
      model: "claude-sonnet-4.6",
      errorType: undefined,
      failoverTargets: ["openrouter/claude-sonnet-4.6"],
    }
  );
});
