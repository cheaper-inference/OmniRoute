/**
 * A custom provider can have the prefix of a built-in provider. Until that one is connected, chat
 * sends the prefix to the custom provider (#17278), so a model hidden under the prefix is the
 * custom provider's model.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hidden-prefix-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderNode, getProviderNodes } =
  await import("../../src/lib/db/providers/nodes.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getHiddenModelsByProvider, mergeModelCompatOverride } =
  await import("../../src/lib/db/models.ts");
const { createHiddenModelLookup } = await import("../../src/lib/hiddenModelLookup.ts");
const { createCatalogVisibilityAnnotator } =
  await import("../../src/lib/modelCatalogVisibility.ts");
const { withHiddenModelGate } = await import("../../src/sse/handlers/chat/hiddenModelGate.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const NODE_ID = "openai-compatible-chat-2d1c0b9a-0000-4000-8000-000000000001";

const answers = async (model: string) =>
  (await withHiddenModelGate(async () => null)([model])) === null;

test("a model hidden under a shared prefix follows the provider that answers", async () => {
  await createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "Own",
    prefix: "openai",
    apiType: "chat",
    baseUrl: "https://own.example.test/v1",
  });
  mergeModelCompatOverride("openai", "alpha", { isHidden: true });
  const nodes = (await getProviderNodes()) as { id: string; type: string; prefix: string }[];
  const listed = () =>
    createHiddenModelLookup(getHiddenModelsByProvider("chat"), nodes)(NODE_ID, "alpha");
  // Where the Models page writes a "hide" for a row listed under the prefix.
  const hideTarget = () => {
    const row = { id: "openai/beta", owned_by: "openai", root: "beta" };
    const annotate = createCatalogVisibilityAnnotator([row], {
      nodes,
      getHiddenModels: () => new Map(),
    });
    return annotate(row).visibility?.targets[0]?.provider;
  };

  assert.equal(await answers(NODE_ID + "/alpha"), false);
  assert.equal(await answers("openai/alpha"), false);
  assert.equal(await answers(NODE_ID + "/beta"), true);
  assert.equal(listed(), true);
  assert.equal(hideTarget(), NODE_ID);

  await createProviderConnection({
    provider: "openai",
    name: "Built-in",
    authType: "apikey",
    apiKey: "synthetic-test-key",
    isActive: true,
    testStatus: "active",
  });
  assert.equal(await answers(NODE_ID + "/alpha"), true);
  assert.equal(await answers("openai/alpha"), false);
  assert.equal(listed(), false);
  assert.equal(hideTarget(), "openai");
});
