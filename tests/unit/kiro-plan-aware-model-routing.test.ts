/**
 * Kiro entitlement is per ACCOUNT (plan): a free account lists 8 models and answers
 * 400 "Invalid model ID" to the paid ones. Routing must skip the accounts whose synced
 * inventory lacks the requested model, keep every account for a model all of them list,
 * and fail open when no account lists it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kiro-plan-routing-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const auth = await import("../../src/sse/services/auth.ts");
const filter = await import("../../src/sse/services/perAccountCatalogFilter.ts");

const PROVIDER = "kiro";
const FREE = [
  "auto",
  "claude-sonnet-4.5",
  "claude-haiku-4.5",
  "deepseek-3.2",
  "glm-5",
  "minimax-m2.1",
  "minimax-m2.5",
  "qwen3-coder-next",
];
const PRO = [...FREE, "claude-opus-5.5", "claude-sonnet-5.5", "claude-haiku-5.5", "gpt-5.6-sol"];

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function account(name: string, priority: number, models: string[]): Promise<string> {
  const created = (await providersDb.createProviderConnection({
    provider: PROVIDER,
    authType: "oauth",
    name,
    accessToken: `token-${name}`,
    refreshToken: `refresh-${name}`,
    priority,
    isActive: true,
  })) as { id: string };
  if (models.length > 0) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      PROVIDER,
      created.id,
      models.map((id) => ({ id, name: id }))
    );
  }
  return created.id;
}

const idOf = (selected: unknown): string | null => {
  if (!selected || typeof selected !== "object") return null;
  const id = (selected as { connectionId?: unknown }).connectionId;
  return typeof id === "string" ? id : null;
};

test("kiro is a per-account catalog provider", () => {
  assert.equal(filter.isPerAccountCatalogProvider("kiro"), true);
});

test("a paid model skips the free accounts ahead of the Pro one", async () => {
  await resetStorage();
  const free1 = await account("free1", 1, FREE);
  const free2 = await account("free2", 2, FREE);
  const pro = await account("pro", 3, PRO);

  const first = await auth.getProviderCredentials(PROVIDER, null, null, "claude-opus-5.5");
  assert.equal(idOf(first), pro, "only the Pro account lists the paid model");

  const next = await auth.getProviderCredentials(PROVIDER, pro, null, "claude-opus-5.5");
  assert.notEqual(idOf(next), free1, "failover must not wander onto a free account");
  assert.notEqual(idOf(next), free2);
});

test("a model every account lists keeps fill-first order (free first, Pro saved)", async () => {
  await resetStorage();
  const free = await account("free", 1, FREE);
  const pro = await account("pro", 2, PRO);

  assert.equal(
    idOf(await auth.getProviderCredentials(PROVIDER, null, null, "claude-sonnet-4.5")),
    free
  );
  assert.equal(
    idOf(await auth.getProviderCredentials(PROVIDER, free, null, "claude-sonnet-4.5")),
    pro
  );
});

test("kr/claude-opus-4.5 keeps Kiro's own id (no cross-proxy rewrite to the dated Anthropic id)", async () => {
  const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
  const info = await getModelInfoCore("kr/claude-opus-4.5", null);
  assert.equal(info.provider, "kiro");
  assert.equal(info.model, "claude-opus-4.5");
  const dashed = await getModelInfoCore("kiro/claude-opus-4-5", null);
  assert.equal(dashed.model, "claude-opus-4.5");
});

test("fails open when no account lists the model", async () => {
  await resetStorage();
  const free = await account("free", 1, FREE);
  await account("pro", 2, PRO);

  const selected = await auth.getProviderCredentials(PROVIDER, null, null, "claude-opus-9.9");
  assert.equal(idOf(selected), free, "an unlisted model must not empty the pool");
});
