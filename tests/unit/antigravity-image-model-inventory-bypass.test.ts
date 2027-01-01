/**
 * Registered Antigravity/agy image models must bypass per-account
 * synced chat inventory filtering (`modelNotAdvertised`) while preserving
 * #21665 `getActiveAntigravityVerificationCooldown` and chat inventory filtering.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-img-bypass-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const auth = await import("../../src/sse/services/auth.ts");
const inventory = await import("../../src/sse/services/connectionModelInventory.ts");

const CHAT_ONLY = ["claude-sonnet-4-6", "gemini-3-flash"];
const WITH_IMAGE = [...CHAT_ONLY, "gemini-3.1-flash-image"];
const ULTRA_CHAT = [...CHAT_ONLY, "claude-opus-5-5-low"];

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function createAccount(
  provider: "antigravity" | "agy",
  name: string,
  priority: number,
  models: string[],
  providerSpecificData?: Record<string, unknown>
): Promise<string> {
  const created = (await providersDb.createProviderConnection({
    provider,
    authType: "oauth",
    name,
    accessToken: `token-${name}`,
    priority,
    isActive: true,
    ...(providerSpecificData ? { providerSpecificData } : {}),
  })) as { id: string };
  if (models.length > 0) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      provider,
      created.id,
      models.map((id) => ({ id, name: id }))
    );
  }
  return created.id;
}

function idOf(selected: unknown): string | null {
  if (!selected || typeof selected !== "object") return null;
  const id = (selected as { connectionId?: unknown }).connectionId;
  return typeof id === "string" ? id : null;
}

test("isRequestedModelAdvertised exempts registered Antigravity/agy image models", () => {
  const chatOnlySet = new Set(CHAT_ONLY);
  assert.equal(
    inventory.isRequestedModelAdvertised("antigravity", "gemini-3.1-flash-image", chatOnlySet),
    true
  );
  assert.equal(
    inventory.isRequestedModelAdvertised("agy", "gemini-3.1-flash-image", chatOnlySet),
    true
  );
  assert.equal(
    inventory.isRequestedModelAdvertised(
      "antigravity",
      "antigravity/gemini-3.1-flash-image-preview",
      chatOnlySet
    ),
    true
  );
  assert.equal(
    inventory.isRequestedModelAdvertised("antigravity", "claude-opus-5-5-low", chatOnlySet),
    false
  );
});

test("Antigravity/agy accounts without image model in synced catalog remain selectable", async () => {
  await resetStorage();
  const accWithImage = await createAccount("antigravity", "acc-with-img", 1, WITH_IMAGE);
  const accWithoutImage = await createAccount("antigravity", "acc-no-img", 2, CHAT_ONLY);
  const agyWithoutImage = await createAccount("agy", "agy-no-img", 3, CHAT_ONLY);

  // Even when accWithImage is excluded (e.g. 429/failover), accounts without the image model
  // in their synced catalog must NOT be dropped by modelNotAdvertised.
  const failover = await auth.getProviderCredentials(
    "antigravity",
    accWithImage,
    null,
    "gemini-3.1-flash-image"
  );
  assert.ok(
    idOf(failover) === accWithoutImage || idOf(failover) === agyWithoutImage,
    `expected failover to select an eligible account without image in catalog, got ${idOf(failover)}`
  );

  const scopedAntigravity = await auth.getProviderCredentials(
    "antigravity",
    accWithImage,
    [accWithoutImage],
    "gemini-3.1-flash-image"
  );
  assert.equal(idOf(scopedAntigravity), accWithoutImage);

  const previewAliasFailover = await auth.getProviderCredentials(
    "antigravity",
    accWithImage,
    [accWithoutImage],
    "gemini-3.1-flash-image-preview"
  );
  assert.equal(idOf(previewAliasFailover), accWithoutImage);

  const agyFailover = await auth.getProviderCredentials(
    "agy",
    accWithImage,
    [agyWithoutImage],
    "gemini-3.1-flash-image"
  );
  assert.equal(idOf(agyFailover), agyWithoutImage);
});

test("preserves #21665 verificationCooldownUntil and chat model inventory filtering", async () => {
  await resetStorage();
  const accUltra = await createAccount("antigravity", "acc-ultra", 1, [
    ...ULTRA_CHAT,
    "gemini-3.1-flash-image",
  ]);
  const accVerifyCooldown = await createAccount("antigravity", "acc-verify", 2, CHAT_ONLY, {
    verificationCooldownUntil: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  });
  const accHealthy = await createAccount("antigravity", "acc-healthy", 3, CHAT_ONLY);

  // Image request skips accVerifyCooldown (#21665) and selects accHealthy (bypassing modelNotAdvertised).
  const selectedImage = await auth.getProviderCredentials(
    "antigravity",
    accUltra,
    null,
    "gemini-3.1-flash-image"
  );
  assert.equal(idOf(selectedImage), accHealthy);
  assert.notEqual(idOf(selectedImage), accVerifyCooldown);

  // Chat model still enforces per-account inventory: excluding accUltra must NOT fall back to accHealthy.
  const selectedChat = await auth.getProviderCredentials(
    "antigravity",
    accUltra,
    null,
    "claude-opus-5-5-low"
  );
  assert.equal(idOf(selectedChat), null);
});
