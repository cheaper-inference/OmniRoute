import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #22027: usage/execution address a custom provider node by its internal id
// (`openai-compatible-chat-<uuid>`), while operators often key pricing by the
// routing prefix they see in model ids (`tele`, `amd`). The pricing lookup must
// accept both forms.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-prefix-22027-"));

const previousDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const nodes = await import("../../src/lib/db/providers/nodes.ts");
const pricing = await import("../../src/lib/db/settings/pricing.ts");
const nodePrefix = await import("../../src/lib/db/providers/nodePrefix.ts");

const NODE_ID = "openai-compatible-chat-22027-0000-0000-0000-000000000001";
const PREFIX = "tele";
const MODEL = "xing4.1-preview";

async function seedNode() {
  await nodes.createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    prefix: PREFIX,
    name: "Tele",
    apiType: "chat",
    baseUrl: "https://example.com/v1",
  });
}

test.beforeEach(() => {
  core.resetDbInstance();
  nodePrefix.resetProviderNodePrefixCache();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  core.getDbInstance();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

test("pricing keyed by the node prefix resolves from the internal node id (#22027)", async () => {
  await seedNode();
  await pricing.updatePricing({
    [PREFIX]: { [MODEL]: { input: 1, output: 2 } },
  });

  assert.deepEqual(await pricing.getPricingForModel(NODE_ID, MODEL), { input: 1, output: 2 });
});

test("pricing keyed by the internal node id resolves from the routing prefix (#22027)", async () => {
  await seedNode();
  await pricing.updatePricing({
    [NODE_ID]: { [MODEL]: { input: 3, output: 4 } },
  });

  assert.deepEqual(await pricing.getPricingForModel(PREFIX, MODEL), { input: 3, output: 4 });
});

test("an unpriced node still resolves null (#22027)", async () => {
  await seedNode();
  assert.equal(await pricing.getPricingForModel(NODE_ID, "missing-model"), null);
});
