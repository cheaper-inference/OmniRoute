/**
 * A custom provider's model has two names: the provider's public prefix (mock/alpha) and its
 * internal id (openai-compatible-chat-<uuid>/alpha). A block or deny rule on one of them covers
 * the other, in the key's own list and in its groups.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-custom-provider-rules-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "custom-provider-rules-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { createProviderConnection, deleteProviderConnectionsByProvider } =
  await import("../../src/lib/db/providers.ts");
const {
  createApiKey,
  getApiKeyMetadata,
  isModelAllowedForKey,
  isModelBlockedByPatterns,
  updateApiKeyPermissions,
} = await import("../../src/lib/db/apiKeys.ts");
const { addGroupPermission, addKeyToGroup, createKeyGroup } =
  await import("../../src/lib/db/apiKeyGroups.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const { keyGroupsAllowComboTarget } =
  await import("../../src/sse/handlers/chat/comboTargetKeyPolicy.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");

const NODE_ID = "openai-compatible-chat-5b0c1f1e-7a52-4c55-9d0f-3f6f1c2f0a11";
const SHADOW_ID = "openai-compatible-chat-9e1d2c3b-4a5f-4e6d-8c7b-6a5f4e3d2c1b";
const BY_PREFIX = "mock/alpha";
const BY_ID = NODE_ID + "/alpha";

await createProviderNode({
  id: NODE_ID,
  type: "openai-compatible",
  name: "Mock",
  prefix: "mock",
  apiType: "chat",
  baseUrl: "https://mock.example.test/v1",
});
// Its prefix is also the name of a built-in provider, which answers to it once it is connected.
await createProviderNode({
  id: SHADOW_ID,
  type: "openai-compatible",
  name: "Shadow",
  prefix: "openai",
  apiType: "chat",
  baseUrl: "https://shadow.example.test/v1",
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

let count = 0;
async function keyWith(blockedModels: string[], groupRules: [string, "allow" | "deny", string?][]) {
  const created = await createApiKey("key-" + ++count, "0000000000000000");
  if (blockedModels.length) await updateApiKeyPermissions(created.id, { blockedModels });
  if (groupRules.length) {
    const group = createKeyGroup("group-" + count);
    for (const [pattern, access, provider] of groupRules) {
      addGroupPermission(group.id, pattern, access, provider);
    }
    addKeyToGroup(created.id, group.id);
  }
  return created.key as string;
}

async function entryStatus(key: string, model: string): Promise<number> {
  const request = new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + key },
  });
  return (await enforceApiKeyPolicy(request, model)).rejection?.status ?? 200;
}

const RULES: Record<string, Parameters<typeof keyWith>> = {
  "block list, prefix name": [[BY_PREFIX], []],
  "block list, every model of the prefix": [["mock/*"], []],
  "block list, internal id": [[BY_ID], []],
  "group, prefix name": [
    [],
    [
      ["*", "allow"],
      [BY_PREFIX, "deny"],
    ],
  ],
  "group, every model of the prefix": [
    [],
    [
      ["*", "allow"],
      ["mock/*", "deny"],
    ],
  ],
  "group, model scoped to the prefix": [
    [],
    [
      ["*", "allow"],
      ["alpha", "deny", "mock"],
    ],
  ],
  "group, internal id": [
    [],
    [
      ["*", "allow"],
      [BY_ID, "deny"],
    ],
  ],
};

for (const [name, rule] of Object.entries(RULES)) {
  test("a deny rule covers both names of the model: " + name, async () => {
    const key = await keyWith(...rule);
    for (const model of [BY_PREFIX, BY_ID]) {
      assert.equal(await isModelAllowedForKey(key, model), false, model);
      assert.notEqual(await entryStatus(key, model), 200, model);
    }
    // Routing takes the suffix off, so the model it resolves to decides.
    assert.equal(await isModelAllowedForKey(key, BY_ID + "[1m]", BY_ID), false);
    assert.equal(await isModelAllowedForKey(key, "openai/gpt-4.1"), true);
    assert.equal(await entryStatus(key, "openai/gpt-4.1"), 200);
  });
}

test("a rule on one model leaves the provider's other models alone", async () => {
  const blocked = await keyWith([BY_PREFIX], []);
  const denied = await keyWith(
    [],
    [
      ["*", "allow"],
      [BY_PREFIX, "deny"],
    ]
  );
  for (const key of [blocked, denied]) {
    for (const model of ["mock/beta", NODE_ID + "/beta"]) {
      assert.equal(await isModelAllowedForKey(key, model), true, model);
    }
  }
});

test("the model list hides a blocked model under the name it shows", async () => {
  assert.equal(await isModelBlockedByPatterns([BY_ID], BY_PREFIX), true);
  assert.equal(await isModelBlockedByPatterns([BY_PREFIX], BY_ID), true);
  assert.equal(await isModelBlockedByPatterns([BY_PREFIX], "mock/beta"), false);
});

test("a prefix that is also a built-in provider's name follows the provider that answers", async (t) => {
  t.after(() => deleteProviderConnectionsByProvider("openai"));
  const byId = SHADOW_ID + "/alpha";
  const listed: Parameters<typeof keyWith> = [["openai/alpha"], []];
  const grouped: Parameters<typeof keyWith> = [
    [],
    [
      ["*", "allow"],
      ["openai/alpha", "deny"],
    ],
  ];

  assert.equal((await getModelInfo("openai/alpha")).provider, SHADOW_ID);
  for (const rule of [listed, grouped]) {
    const key = await keyWith(...rule);
    assert.equal(await isModelAllowedForKey(key, "openai/alpha"), false);
    assert.equal(await isModelAllowedForKey(key, byId), false);
    assert.equal(await isModelAllowedForKey(key, "an-alias", byId), false);
    assert.equal(await isModelAllowedForKey(key, SHADOW_ID + "/beta"), true);
  }
  const member = await getApiKeyMetadata(await keyWith(...grouped));
  assert.equal(await keyGroupsAllowComboTarget(member, byId), false);
  assert.equal(await isModelAllowedForKey(await keyWith([byId], []), "openai/alpha"), false);

  await createProviderConnection({
    provider: "openai",
    name: "Built-in",
    authType: "apikey",
    apiKey: "synthetic-test-key",
    isActive: true,
    testStatus: "active",
  });
  assert.notEqual((await getModelInfo("openai/alpha")).provider, SHADOW_ID);
  for (const rule of [listed, grouped]) {
    const key = await keyWith(...rule);
    assert.equal(await isModelAllowedForKey(key, "openai/alpha"), false);
    assert.equal(await isModelAllowedForKey(key, byId), true);
  }
  assert.equal(await isModelAllowedForKey(await keyWith([byId], []), "openai/alpha"), true);
});

test("an allow rule on a built-in provider's name does not admit the internal id", async () => {
  const grouped = await keyWith([], [["openai/alpha", "allow"]]);
  assert.equal(await isModelAllowedForKey(grouped, "openai/alpha"), true);
  assert.equal(await isModelAllowedForKey(grouped, SHADOW_ID + "/alpha"), false);
  assert.equal(await isModelAllowedForKey(grouped, "openai/alpha", SHADOW_ID + "/alpha"), false);
});

test("a rule on any of the providers that share a prefix covers the prefix", async () => {
  const ids = [
    "anthropic-compatible-1a2b3c4d-0000-4000-8000-000000000001",
    "openai-compatible-chat-1a2b3c4d-0000-4000-8000-000000000002",
  ];
  for (const id of ids) {
    await createProviderNode({
      id,
      type: id.startsWith("anthropic") ? "anthropic-compatible" : "openai-compatible",
      name: id,
      prefix: "shared",
      baseUrl: "https://shared.example.test/v1",
    });
  }
  for (const [index, id] of ids.entries()) {
    for (const rule of [
      [[id + "/alpha"], []],
      [
        [],
        [
          ["*", "allow"],
          [id + "/alpha", "deny"],
        ],
      ],
    ] satisfies Parameters<typeof keyWith>[]) {
      const key = await keyWith(...rule);
      assert.equal(await isModelAllowedForKey(key, "shared/alpha"), false, id);
      assert.equal(await isModelAllowedForKey(key, id + "/alpha"), false, id);
      assert.equal(await isModelAllowedForKey(key, ids[1 - index] + "/alpha"), true, id);
    }
  }
});

test("prefixes that differ only in case are two providers", async () => {
  const lower = "openai-compatible-chat-7c000000-0000-4000-8000-000000000002";
  const upper = "openai-compatible-chat-7c000000-0000-4000-8000-000000000001";
  for (const [id, prefix] of [
    [lower, "twin"],
    [upper, "Twin"],
  ]) {
    await createProviderNode({
      id,
      type: "openai-compatible",
      name: prefix,
      prefix,
      apiType: "chat",
      baseUrl: "https://twin.example.test/v1",
    });
  }
  const key = await keyWith([lower + "/alpha"], []);
  assert.equal(await isModelAllowedForKey(key, "twin/alpha"), false);
  assert.equal(await isModelAllowedForKey(key, "Twin/alpha"), true);
  assert.equal(await isModelAllowedForKey(key, upper + "/alpha"), true);
});

test("an allow rule still has to name the model the way it is requested", async () => {
  const listed = await createApiKey("listed", "0000000000000000");
  await updateApiKeyPermissions(listed.id, {
    modelAccessMode: "restricted",
    allowedModels: [BY_PREFIX],
  });
  assert.equal((await getApiKeyMetadata(listed.key))?.modelAccessMode, "restricted");
  const grouped = await keyWith([], [[BY_PREFIX, "allow"]]);
  for (const key of [listed.key as string, grouped]) {
    assert.equal(await isModelAllowedForKey(key, BY_PREFIX), true);
    assert.equal(await isModelAllowedForKey(key, BY_PREFIX, BY_ID), true);
    assert.equal(await isModelAllowedForKey(key, BY_ID), false);
  }
});
