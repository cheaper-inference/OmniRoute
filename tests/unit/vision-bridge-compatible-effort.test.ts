import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const originalDataDir = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "vision-effort-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderNode, createProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { addCustomModel, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { setModelCapabilityOverride } = await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { recordLearnedReasoningEffort, __test_resetLearnedReasoningEffortCaps } =
  await import("../../open-sse/services/learnedReasoningEffortCaps.ts");
const { mergeModelCompatOverride } = await import("../../src/lib/db/models/compat.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { getComboVisionBridgeDecision } = await import("../../src/lib/guardrails/visionBridge.ts");
const { getResolvedModelCapabilities, createModelCapabilityResolutionSnapshot } =
  await import("../../src/lib/modelCapabilities.ts");

const owner = "openai-compatible-chat-lab";
const other = "openai-compatible-chat-alt";
const spare = "openai-compatible-chat-spare";
const manual = "openai-compatible-chat-manual";
const tiers = { supportedThinkingEfforts: ["medium", "xhigh"] };

test.before(async () => {
  for (const [id, prefix] of [
    [owner, "lab"],
    [other, "alt"],
    [spare, "spare"],
    [manual, "manual"],
  ]) {
    await createProviderNode({
      id,
      prefix,
      name: prefix,
      type: "openai-compatible",
      apiType: "chat",
      baseUrl: "https://example.invalid/v1",
    });
  }
  const first = await createProviderConnection({
    provider: owner,
    name: "Primary",
    authType: "none",
    isActive: true,
  });
  const second = await createProviderConnection({
    provider: owner,
    name: "Secondary",
    authType: "none",
    isActive: true,
  });
  assert.ok(typeof first.id === "string" && typeof second.id === "string");
  await replaceSyncedAvailableModelsForConnection(
    owner,
    first.id,
    [
      { id: "vendor/iris", supportsVision: true, ...tiers },
      { id: "vendor/paper", supportsVision: false, ...tiers },
      { id: "vendor/mist", ...tiers },
      { id: "vendor/stone", supportsVision: true, ...tiers },
      { id: "vendor/locked", supportsVision: true, ...tiers },
      { id: "vendor/paint", supportsVision: true, ...tiers },
      { id: "vendor/chalk", supportsVision: true, ...tiers },
      { id: "lab/vendor/prefixed", supportsVision: true, ...tiers },
      { id: "lab/vendor/prefixed-xhigh", supportsVision: false },
      { id: "vendor/alias-denied", supportsVision: true, ...tiers },
    ].map((row) => ({ ...row, name: row.id }))
  );
  await replaceSyncedAvailableModelsForConnection(
    owner,
    second.id,
    [{ id: "vendor/stone-medium", supportsVision: false }, { id: "vendor/stone-xhigh" }].map(
      (row) => ({ ...row, name: row.id })
    )
  );
  await addCustomModel(owner, "vendor/paint-medium");
  await addCustomModel(
    owner,
    "vendor/paint-xhigh",
    "Paint",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    false
  );
  setModelCapabilityOverride(owner + "/vendor/chalk-medium", "vision", false);
  mergeModelCompatOverride(owner, "vendor/locked", { supportsVision: false });
  mergeModelCompatOverride(owner, "vendor/locked-medium", { supportsVision: true });
  mergeModelCompatOverride(owner, "vendor/paper-xhigh", { supportsVision: true });
});

test.after(() => {
  __test_resetLearnedReasoningEffortCaps();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

async function decision(name: string, providerId: string, ...ids: string[]) {
  await createCombo({
    name,
    strategy: "priority",
    models: ids.map((model) => ({ kind: "model", model, providerId, weight: 1 })),
  });
  return getComboVisionBridgeDecision(name);
}

test("native vision survives a declared effort on the owning node", async () => {
  assert.equal(await decision("native", owner, "lab/vendor/iris"), "skip");
  assert.equal(
    await decision("tiers", owner, "lab/vendor/iris-medium", "vendor/iris-xhigh"),
    "skip"
  );
});

test("dispatch sees the same vision capability for each owned spelling", () => {
  for (const model of [
    "vendor/iris-xhigh",
    "lab/vendor/iris-medium",
    owner + "/vendor/iris-medium",
  ]) {
    assert.equal(
      getResolvedModelCapabilities({ provider: owner, model }).supportsVision,
      true,
      model
    );
  }
});

test("mixed combos retain the native path and the text-only path", async () => {
  assert.equal(
    await decision("mixed", owner, "lab/vendor/iris-medium", "lab/vendor/paper-medium"),
    "process"
  );
  assert.equal(
    getResolvedModelCapabilities({ provider: owner, model: "vendor/paper-medium" }).supportsVision,
    false
  );
});

test("an exact SKU, unknown vision, an unsupported tier or a foreign node cannot inherit", async () => {
  for (const model of [
    "stone-medium",
    "stone-xhigh",
    "mist-medium",
    "iris-high",
    "iris-xhigh-medium",
  ]) {
    assert.equal(
      await decision("check-" + model, owner, "lab/vendor/" + model),
      "no-vision",
      model
    );
    assert.notEqual(
      getResolvedModelCapabilities({ provider: owner, model: "vendor/" + model }).supportsVision,
      true,
      model
    );
  }
  assert.equal(
    await decision("foreign", other, "alt/vendor/iris-medium", "lab/vendor/iris-medium"),
    "no-vision"
  );
});

test("exact overrides take precedence and a disabled base stays disabled", async () => {
  assert.equal(await decision("denied", owner, "lab/vendor/locked-xhigh"), "no-vision");
  assert.equal(
    await decision("allowed", owner, "lab/vendor/locked-medium", "lab/vendor/paper-xhigh"),
    "skip"
  );
});

test("literal custom IDs and explicit negative overrides also win in a bulk snapshot", async () => {
  const snapshot = createModelCapabilityResolutionSnapshot();
  for (const id of ["paint-medium", "paint-xhigh", "chalk-medium", "locked-xhigh"]) {
    const model = "vendor/" + id;
    assert.equal(await decision("literal-" + id, owner, model), "no-vision", id);
    for (const source of [undefined, snapshot]) {
      const { supportsVision } = getResolvedModelCapabilities(
        { provider: owner, model },
        undefined,
        source
      );
      assert.equal(supportsVision, id === "paint-medium" ? null : false, id);
    }
  }
  assert.equal(
    getResolvedModelCapabilities("lab/vendor/iris-medium", undefined, snapshot).supportsVision,
    true
  );
});

test("a learned tier belongs only to the compatible node that observed it", async () => {
  const { buildSyncedCapabilities } =
    await import("../../src/app/api/v1/models/syncedCapabilities.ts");
  const { resolveSyncedEffortVariantBase } =
    await import("../../src/lib/db/apiKeys/publishedModelLookup.ts");
  const row = { id: "vendor/iris", ...tiers };
  recordLearnedReasoningEffort(other, "vendor/iris", ["high"]);
  assert.deepEqual(
    buildSyncedCapabilities(row, owner)?.effort_tiers,
    tiers.supportedThinkingEfforts
  );
  assert.equal(resolveSyncedEffortVariantBase(owner, "vendor/iris-high", [row]), null);
  assert.equal(await decision("foreign-tier", owner, "vendor/iris-high"), "no-vision");
  assert.equal(await decision("local-tier", owner, "vendor/iris-medium"), "skip");
  recordLearnedReasoningEffort(owner, "vendor/iris", ["high"]);
  assert.deepEqual(buildSyncedCapabilities(row, owner)?.effort_tiers, ["high"]);
  assert.equal(resolveSyncedEffortVariantBase(owner, "vendor/iris-high", [row]), row.id);
  assert.equal(await decision("learned-tier", owner, "vendor/iris-high"), "skip");
});

test("an inactive catalog cannot replace the serving connection's tiers", async () => {
  for (const isActive of [true, false]) {
    const connection = await createProviderConnection({
      provider: other,
      name: isActive ? "current" : "obsolete",
      isActive,
      authType: "none",
    });
    assert.ok(typeof connection.id === "string");
    await replaceSyncedAvailableModelsForConnection(other, connection.id, [
      {
        id: "vendor/ink",
        name: "Ink",
        supportsVision: true,
        supportedThinkingEfforts: [isActive ? "medium" : "high"],
      },
    ]);
  }
  assert.equal(await decision("current-tier", other, "vendor/ink-medium"), "skip");
  assert.equal(await decision("old-tier", other, "vendor/ink-high"), "no-vision");
});

test("the owning public prefix can deny vision without affecting another node", async () => {
  await addCustomModel(
    "lab",
    "vendor/alias-denied",
    "Alias",
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    false
  );
  await replaceSyncedAvailableModelsForConnection(spare, "first", [
    { id: "vendor/alias-denied", name: "Other", supportsVision: true, ...tiers },
  ]);
  const snapshot = createModelCapabilityResolutionSnapshot();
  for (const source of [undefined, snapshot]) {
    assert.equal(
      getResolvedModelCapabilities(
        { provider: owner, model: "lab/vendor/alias-denied-medium" },
        undefined,
        source
      ).supportsVision,
      false
    );
  }
  assert.equal(
    await decision("alias-denied", owner, "lab/vendor/alias-denied-medium"),
    "no-vision"
  );
  assert.equal(await decision("alias-isolated", spare, "spare/vendor/alias-denied-medium"), "skip");
});

test("prefixed catalog bases supply tiers without folding literal prefixed IDs", async () => {
  assert.equal(await decision("owned-prefixed", owner, "lab/vendor/prefixed-medium"), "skip");
  assert.equal(await decision("literal-prefixed", owner, "lab/vendor/prefixed-xhigh"), "no-vision");
});

test("manual catalog wins when only an inactive synced source declares the tier", async () => {
  await replaceSyncedAvailableModelsForConnection(manual, "inactive-only", [
    { id: "vendor/manual", name: "Old", supportsVision: true, ...tiers },
  ]);
  await addCustomModel(manual, "vendor/manual");
  assert.equal(await decision("manual-first", manual, "manual/vendor/manual-medium"), "no-vision");
});
