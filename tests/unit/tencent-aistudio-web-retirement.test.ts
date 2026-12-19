import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// Tencent AI Studio Web (tencent-aistudio-web, alias tasw) was retired by owner
// decision (#21021): its chat endpoint answers HTTP 405 with an HTML page, and
// the project has no account to validate a replacement endpoint.
//
// Its registry entry, executor, web-cookie catalog row and credential
// requirement are deleted. The id and alias must stay runtime-retired
// tombstones so a stale pin fails closed instead of reaching DefaultExecutor,
// being stripped as a client namespace to a combo named after the bare model,
// or being claimed by a custom compatible node. Precedent: logfare (#23197),
// qwen-web (#167).

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tencent-aistudio-web-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { REGISTRY, getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor, hasSpecializedExecutor } = await import("../../open-sse/executors/index.ts");
const { getProviderById, getProviderByAlias, WEB_COOKIE_PROVIDERS } =
  await import("../../src/shared/constants/providers.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const { isReservedProviderPrefix } =
  await import("../../src/shared/constants/reservedProviderPrefixes.ts");
const { getWebSessionCredentialRequirement } =
  await import("../../src/shared/providers/webSessionCredentials.ts");
const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const sseModelService = await import("../../src/sse/services/model.ts");

type ComboLike = { name: string; models: unknown[] };

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("tencent-aistudio-web is absent from registry, catalogs and web-session credential requirements", () => {
  for (const id of ["tencent-aistudio-web", "tasw"]) {
    assert.equal(REGISTRY[id], undefined, `${id} must not be in REGISTRY`);
    assert.equal(getRegistryEntry(id), null, `${id} must not resolve to a registry entry`);
    assert.equal(hasSpecializedExecutor(id), false, `${id} must have no executor`);
  }
  assert.equal(getProviderById("tencent-aistudio-web"), undefined);
  assert.equal(getProviderByAlias("tasw"), null);
  assert.equal(
    (WEB_COOKIE_PROVIDERS as Record<string, unknown>)["tencent-aistudio-web"],
    undefined,
    "tencent-aistudio-web must not be a web-cookie provider"
  );
  assert.equal(getWebSessionCredentialRequirement("tencent-aistudio-web"), null);
});

test("retired tencent-aistudio-web ids stay runtime-retired and reserved, case- and trim-insensitively", async () => {
  for (const providerId of [
    "tencent-aistudio-web",
    "tasw",
    " Tencent-AIStudio-Web ",
    "\tTASW\n",
    "\u00a0tasw\ufeff",
    "\u2003Tencent-AiStudio-Web\u2029",
  ]) {
    assert.equal(isRuntimeRetiredProviderId(providerId), true, providerId);
    assert.throws(
      () => assertRuntimeProviderAvailable(providerId),
      (error: unknown) => {
        const typed = error as Error & { status?: number; code?: string };
        assert.equal(typed.status, 410);
        assert.equal(typed.code, "PROVIDER_RETIRED");
        return true;
      },
      `${providerId} must fail closed`
    );
  }
  assert.equal(isReservedProviderPrefix("tencent-aistudio-web"), true);
  assert.equal(isReservedProviderPrefix("tasw"), true);
});

test("retired pin never falls through to DefaultExecutor", async () => {
  for (const providerId of ["tencent-aistudio-web", "tasw"]) {
    await assert.rejects(
      () => getExecutor(providerId),
      (error: unknown) => {
        const typed = error as Error & { status?: number };
        assert.equal(typed.status, 410);
        assert.match(typed.message, /retired/i);
        return true;
      },
      `${providerId} must not receive a DefaultExecutor fallback`
    );
  }
});

test("stale <provider>/<model> pin is not re-read as a client namespace for a homonymous combo", async () => {
  await combosDb.createCombo({
    name: "hunyuan-default",
    models: [{ provider: "groq", model: "llama-3.1-8b-instant" }],
  });

  // The bare combo name still resolves as the documented per-model fallback (#6940).
  const bare = (await sseModelService.getCombo("hunyuan-default")) as ComboLike | null;
  assert.equal(bare?.name, "hunyuan-default");

  for (const pin of [
    "tasw/hunyuan-default",
    "tencent-aistudio-web/hunyuan-default",
    "TASW/hunyuan-default",
  ]) {
    assert.equal(
      await sseModelService.getCombo(pin),
      null,
      `${pin} must stay a provider pin, not route to the hunyuan-default combo`
    );
  }
});

test("retired tencent-aistudio-web implementation files do not ship", () => {
  for (const relativePath of [
    "open-sse/config/providers/registry/tencent-aistudio-web/index.ts",
    "open-sse/executors/tencent-aistudio-web.ts",
  ]) {
    assert.equal(
      fs.existsSync(path.join(process.cwd(), relativePath)),
      false,
      `${relativePath} must not ship`
    );
  }
});
