// The intl `agnes` entry must declare passthroughModels like `agnes-cn`: both serve the same
// live catalog, and a model 404 must lock that one model, not the whole connection.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agnes-passthrough-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { REGISTRY, getPassthroughProviders } =
  await import("../../open-sse/config/providerRegistry.ts");
const { isRegistryPassthroughProvider } =
  await import("../../open-sse/services/passthroughRegistry.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");

test.after(() => {
  accountFallback.clearAllModelLockouts();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("agnes and agnes-cn both declare passthroughModels in the registry", () => {
  assert.equal(REGISTRY["agnes-cn"].passthroughModels, true);
  assert.equal(REGISTRY.agnes.passthroughModels, true);
  assert.ok(getPassthroughProviders().has("agnes"));
});

test("agnes is a registry passthrough provider with per-model quota, like agnes-cn", () => {
  for (const provider of ["agnes", "agnes-cn"]) {
    assert.equal(isRegistryPassthroughProvider(provider), true, provider);
    assert.equal(accountFallback.hasPerModelQuota(provider), true, provider);
  }
});

test("a model 404 on agnes locks that model only, not the connection", () => {
  const locked = accountFallback.lockModelIfPerModelQuota(
    "agnes",
    "conn-agnes-1",
    "agnes-2.5-flash",
    "not_found",
    60_000
  );
  assert.equal(locked, true);
  assert.equal(accountFallback.isModelLocked("agnes", "conn-agnes-1", "agnes-2.5-flash"), true);
  assert.equal(accountFallback.isModelLocked("agnes", "conn-agnes-1", "agnes-3.0-flash"), false);
});

test("the registry keeps both agnes entries on the same live-catalog settings", () => {
  assert.equal(REGISTRY.agnes.liveCatalogAuthoritative ?? true, true);
  assert.equal(REGISTRY["agnes-cn"].liveCatalogAuthoritative, true);
  assert.deepEqual(
    REGISTRY.agnes.models.map((m: { id: string }) => m.id),
    REGISTRY["agnes-cn"].models.map((m: { id: string }) => m.id)
  );
});
