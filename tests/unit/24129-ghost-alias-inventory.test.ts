// Repro for GitHub issue #24129: aliases stored in the `key_value`
// (`namespace = 'modelAliases'`) namespace participate in request-time routing
// (getCombinedModelAliases merges them with settings.modelAliases) but were
// invisible on Settings → Routing → Model Aliases, which only reads the
// settings blob. A key_value row whose target's provider segment no longer
// matches any live provider (renamed provider alias, deleted custom node
// prefix) became a "ghost alias": invisible, still overriding routing, and
// every matching request failed 401 provider_not_configured. Also: deleting a
// custom provider node only swept alias values under `<node.id>/`, leaving
// `<node.prefix>/` rows behind as unreachable ghosts.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-24129-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { setModelAlias, deleteModelAliasesForProvider, getRoutingAliasInventory } =
  await import("../../src/lib/db/models.ts");
const { isAliasTargetOrphaned } = await import("../../src/lib/db/models.ts");
const nodesDb = await import("../../src/lib/db/providers/nodes.ts");
const { collectLiveProviderSegments } = await import("../../src/lib/db/models.ts");

const NODE_PREFIX = "ghost-prefix-24129";
const NODE_ID = "openai-compatible-chat-24129-0000-4000-8000-000000000000";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#24129: a key_value-only alias with a live target shows in the inventory as db-sourced and unorphaned", async () => {
  await setModelAlias("live-alias", "openai/gpt-5.1");

  const rows = await getRoutingAliasInventory();
  const row = rows.find((entry) => entry.alias === "live-alias");
  assert.ok(row, "the db-only alias must appear in the routing inventory");
  assert.equal(row.source, "db");
  assert.equal(row.orphaned, false);
  assert.equal(row.target, "openai/gpt-5.1");
});

test("#24129: a key_value-only alias whose provider segment matches nothing is flagged orphaned", async () => {
  await setModelAlias("ghost-alias", "oc/claude-haiku-5-5");

  const rows = await getRoutingAliasInventory();
  const row = rows.find((entry) => entry.alias === "ghost-alias");
  assert.ok(row, "the ghost alias must be visible in the routing inventory");
  assert.equal(row.source, "db");
  assert.equal(row.orphaned, true, "the stale 'oc' segment must be flagged orphaned");
});

test("#24129: a custom node's id and prefix both count as live provider segments", async () => {
  await nodesDb.createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "Ghost Prefix Node",
    prefix: NODE_PREFIX,
    apiType: "chat",
    baseUrl: "https://example-24129.test/v1",
  });

  const segments = collectLiveProviderSegments();
  assert.ok(segments.has(NODE_ID), "the node id must be a live segment");
  assert.ok(segments.has(NODE_PREFIX), "the node prefix must be a live segment");

  await setModelAlias("node-alias", `${NODE_PREFIX}/some-model`);
  const rows = await getRoutingAliasInventory();
  const row = rows.find((entry) => entry.alias === "node-alias");
  assert.ok(row);
  assert.equal(row.orphaned, false, "an alias targeting a live node prefix is not orphaned");
});

test("#24129: deleting the node sweeps aliases stored under both the id and the prefix", async () => {
  await setModelAlias("by-id-alias", `${NODE_ID}/model-one`);
  await setModelAlias("by-prefix-alias", `${NODE_PREFIX}/model-two`);

  const removed = await deleteModelAliasesForProvider(NODE_ID, [NODE_PREFIX]);

  assert.ok(removed.includes("by-id-alias"), "the <node.id>/ alias must be removed");
  assert.ok(removed.includes("by-prefix-alias"), "the <node.prefix>/ alias must be removed");

  const aliases = await import("../../src/lib/db/models.ts");
  const remaining = await aliases.getModelAliases();
  assert.equal(remaining["by-id-alias"], undefined);
  assert.equal(remaining["by-prefix-alias"], undefined);
});

test("#24129: isAliasTargetOrphaned only judges provider-shaped targets", async () => {
  const live = new Set(["openai", "oc"]);
  assert.equal(isAliasTargetOrphaned("oc/model", live), false);
  assert.equal(isAliasTargetOrphaned("missing/model", live), true);
  assert.equal(isAliasTargetOrphaned("bare-model", live), false, "no slash, no provider claim");
  assert.equal(isAliasTargetOrphaned("/model", live), false, "empty segment, no provider claim");
  assert.equal(isAliasTargetOrphaned("OC/model", live), false, "segment match is case-insensitive");
});

test("#24145: ALIAS_TO_PROVIDER_ID overrides and built-in auto routes are not orphaned", async () => {
  await setModelAlias("auto-alias", "auto/claude-opus");
  await setModelAlias("xiaomi-alias", "xiaomi/mimo-v2-flash");
  await setModelAlias("azure-alias", "azure/gpt-4o");

  const rows = await getRoutingAliasInventory();
  for (const name of ["auto-alias", "xiaomi-alias", "azure-alias"]) {
    const row = rows.find((entry) => entry.alias === name);
    assert.ok(row, `${name} must appear in the routing inventory`);
    assert.equal(row.orphaned, false, `${name} must not be flagged orphaned`);
  }
});

test("#24145: deleting a node leaves shared-prefix and built-in-prefix aliases untouched", async () => {
  const sharedPrefix = "shared-prefix-24145";
  const nodeA = "openai-compatible-chat-24145-aaaa-4000-8000-000000000001";
  const nodeB = "openai-compatible-chat-24145-bbbb-4000-8000-000000000002";

  await nodesDb.createProviderNode({
    id: nodeA,
    type: "openai-compatible",
    name: "Shared Prefix A",
    prefix: sharedPrefix,
    apiType: "chat",
    baseUrl: "https://example-24145-a.test/v1",
  });
  await nodesDb.createProviderNode({
    id: nodeB,
    type: "openai-compatible",
    name: "Shared Prefix B",
    prefix: sharedPrefix,
    apiType: "chat",
    baseUrl: "https://example-24145-b.test/v1",
  });

  await setModelAlias("node-a-id-alias", `${nodeA}/m1`);
  await setModelAlias("shared-prefix-alias", `${sharedPrefix}/m2`);
  await setModelAlias("builtin-xiaomi-alias", "xiaomi/mimo-keep");

  const removed = await deleteModelAliasesForProvider(nodeA, [sharedPrefix, "xiaomi"]);
  assert.ok(removed.includes("node-a-id-alias"), "node A id alias must be removed");
  assert.ok(
    !removed.includes("shared-prefix-alias"),
    "shared prefix alias must stay while node B exists"
  );
  assert.ok(!removed.includes("builtin-xiaomi-alias"), "built-in alias prefix must never be swept");

  const aliases = await import("../../src/lib/db/models.ts");
  const remaining = await aliases.getModelAliases();
  assert.equal(remaining["node-a-id-alias"], undefined);
  assert.equal(remaining["shared-prefix-alias"], `${sharedPrefix}/m2`);
  assert.equal(remaining["builtin-xiaomi-alias"], "xiaomi/mimo-keep");
});
