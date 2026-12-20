// Check that a bare Claude id stays on Anthropic (or resolves neutrally) regardless of
// whether a peer is a sponsor provider.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-neutrality-bare-claude-"));
process.env.DATA_DIR = TEST_DATA_DIR;

import { readFileSync } from "node:fs";
import ts from "typescript";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const core = await import("../../../../src/lib/db/core.ts");
const providersDb = await import("../../../../src/lib/db/providers.ts");
const deletion = await import("../../../../src/lib/db/providers/deletion.ts");
const modelsDb = await import("../../../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../../../open-sse/services/model.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const DOTTED = ["claude-sonnet-5.5"];
const DASHED = ["claude-sonnet-5-5"];
// zenmux serves the dotted Claude ids only through a synced catalog, like any non-sponsor peer.
const NON_SPONSOR_PEER = "zenmux";

async function connect(provider: string) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-conn`,
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  const syncedIds = provider === "anthropic" ? DASHED : DOTTED;
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    provider,
    connection.id,
    syncedIds.map((id) => ({ id, name: id, source: "imported" }))
  );
}

async function resolveWith(providers: string[]) {
  for (const provider of ["anthropic", "cheaperinference", NON_SPONSOR_PEER]) {
    await deletion.deleteProviderConnectionsByProvider(provider);
  }
  for (const provider of providers) {
    await connect(provider);
    // Keep creation timestamps apart so the connection order is unambiguous.
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  const info = (await getModelInfoCore("claude-sonnet-5-5", null)) as Record<string, unknown>;
  return { provider: info.provider, model: info.model, errorType: info.errorType };
}

test("Anthropic keeps a bare Claude id whether its peer is the sponsor or not", async () => {
  const withSponsor = await resolveWith(["anthropic", "cheaperinference"]);
  const withPeer = await resolveWith(["anthropic", NON_SPONSOR_PEER]);
  assert.deepEqual(withSponsor, withPeer);
  assert.deepEqual(withSponsor, {
    provider: "anthropic",
    model: "claude-sonnet-5-5",
    errorType: undefined,
  });
});

test("without the model maker, a sponsor peer gets no tie-break on a bare Claude id", async () => {
  const both = await resolveWith(["cheaperinference", NON_SPONSOR_PEER]);
  const reversed = await resolveWith([NON_SPONSOR_PEER, "cheaperinference"]);
  // KEA-6305: the provider connected first keeps the bare id, in either order.
  assert.equal(both.errorType, undefined);
  assert.equal(reversed.errorType, undefined);
  assert.equal(both.provider, "cheaperinference");
  assert.equal(reversed.provider, NON_SPONSOR_PEER);
  assert.equal(both.model, reversed.model);
  // A single active server resolves the same way for the sponsor and the peer.
  const sponsorOnly = await resolveWith(["cheaperinference"]);
  const peerOnly = await resolveWith([NON_SPONSOR_PEER]);
  assert.equal(sponsorOnly.provider, "cheaperinference");
  assert.equal(peerOnly.provider, NON_SPONSOR_PEER);
  assert.equal(sponsorOnly.model, peerOnly.model);
});

test("no sponsor provider id appears in the bare-model resolution code", () => {
  // Every bare-model rule lives in open-sse/services/model.ts. A sponsor id written there as a
  // string literal would be a sponsor-specific rule for requests without a provider prefix.
  const path = new URL("../../../../open-sse/services/model.ts", import.meta.url);
  const source = ts.createSourceFile(
    "model.ts",
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest
  );
  const sponsorIds = new Set<string>(SPONSOR_PROVIDER_IDS);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isStringLiteralLike(node) && sponsorIds.has(node.text.toLowerCase())) {
      found.push(node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  assert.deepEqual(found, []);
});
