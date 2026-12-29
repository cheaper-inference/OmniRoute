/**
 * Regression: hidden specialty models leaked into the /v1/models discovery catalog.
 *
 * Two independent paths were missed by the hidden-model lookup:
 *
 *  1. Alias-prefixed video rows: `getAllVideoModels()` emits every video model under
 *     both the provider id and its short alias (`alibaba/<id>` and `ali/<id>`), while
 *     `provider` is the canonical id for both rows. The old helper only stripped
 *     `${provider}/`, so the alias row looked up `ali/<id>` instead of the stored
 *     bare id and ignored a hidden flag (e.g. ali/happyhorse-1.1-i2v stayed listed).
 *
 *  2. OpenRouter audio/video rows: OpenRouter visibility is managed chat-scoped
 *     (`catalogRowModality()` keys every OpenRouter row as "chat", so a hide stores
 *     `hiddenModalities.chat`). The specialty-registry loops (audio/video/...) looked
 *     up their own modality ("audio"/"videos") and never saw the chat-scoped hide.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hidden-specialty-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "hidden-specialty-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { mergeModelCompatOverride } = await import("@/lib/db/models");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");

async function resetStorage() {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function fetchCatalogIds(): Promise<string[]> {
  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<{ id: string }> };
  assert.ok(Array.isArray(body.data), "response has data array");
  return body.data.map((m) => m.id);
}

test("alias-prefixed video rows honor a hidden flag stored under the bare model id", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "alibaba",
    authType: "apikey",
    name: "alibaba-test",
    apiKey: "sk-ali-test-video",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  assert.ok(connection?.id, "alibaba connection created");

  let ids = await fetchCatalogIds();
  assert.ok(
    ids.includes("alibaba/happyhorse-1.1-i2v"),
    "expected provider-id-prefixed video row before hiding"
  );
  assert.ok(
    ids.includes("ali/happyhorse-1.1-i2v"),
    "expected alias-prefixed video row before hiding"
  );

  mergeModelCompatOverride("alibaba", "happyhorse-1.1-i2v", { isHidden: true });

  ids = await fetchCatalogIds();
  assert.ok(
    !ids.includes("alibaba/happyhorse-1.1-i2v"),
    "hidden video row must not appear under the provider id"
  );
  assert.ok(
    !ids.includes("ali/happyhorse-1.1-i2v"),
    "alias-prefixed hidden video row must not appear either"
  );
});

test("chat-scoped OpenRouter hide suppresses the same specialty audio/video rows", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "openrouter-test",
    apiKey: "sk-or-test-hidden-specialty",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  assert.ok(connection?.id, "OpenRouter connection created");

  const audioId = "openrouter/qwen/qwen3-asr-flash-2026-02-10";
  const videoId = "openrouter/alibaba/wan-3.0";
  let ids = await fetchCatalogIds();
  assert.ok(ids.includes(audioId), `expected ${audioId} before hiding`);
  assert.ok(ids.includes(videoId), `expected ${videoId} before hiding`);

  // The management catalog keys OpenRouter rows as chat, so hides are chat-scoped.
  mergeModelCompatOverride("openrouter", "qwen/qwen3-asr-flash-2026-02-10", {
    isHidden: true,
    modality: "chat",
  });
  mergeModelCompatOverride("openrouter", "alibaba/wan-3.0", {
    isHidden: true,
    modality: "chat",
  });

  ids = await fetchCatalogIds();
  assert.ok(!ids.includes(audioId), "chat-hidden OpenRouter audio model must not appear");
  assert.ok(!ids.includes(videoId), "chat-hidden OpenRouter video model must not appear");
});
