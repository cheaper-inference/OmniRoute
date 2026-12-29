/**
 * The model rules of a key's groups decide which models the key may call, on the /v1 routes that
 * are not chat and for the targets of a combo.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-group-rules-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "key-group-rules-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createApiKey, isModelAllowedForKey } = await import("../../src/lib/db/apiKeys.ts");
const { addGroupPermission, addKeyToGroup, createKeyGroup, updateKeyGroup } =
  await import("../../src/lib/db/apiKeyGroups.ts");
const { upsertBudgetRule } = await import("../../src/lib/db/budgetRules.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const { comboTargetPassesKeyModelPolicy } =
  await import("../../src/sse/handlers/chat/comboTargetKeyPolicy.ts");
const { createResolvedModelGate } =
  await import("../../src/sse/handlers/chat/resolvedModelPolicy.ts");
const embeddingsRoute = await import("../../src/app/api/v1/embeddings/route.ts");

const IN_GROUP = "openai/text-embedding-3-small";
const OUTSIDE_GROUP = "openai/text-embedding-3-large";

await createProviderConnection({
  provider: "openai",
  authType: "apikey",
  name: "openai",
  apiKey: "sk-fixture-openai",
  isActive: true,
  testStatus: "active",
  providerSpecificData: {},
});
const group = createKeyGroup("team");
addGroupPermission(group.id, IN_GROUP, "allow");
const grouped = await createApiKey("grouped", "0000000000000000");
addKeyToGroup(grouped.id, group.id);
const ungrouped = await createApiKey("ungrouped", "0000000000000000");

const upstreamFetch = globalThis.fetch;
let called: string[] = [];

test.beforeEach(() => {
  called = [];
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    called.push(String(JSON.parse(String(init.body ?? "{}")).model));
    return Response.json({
      object: "list",
      data: [{ object: "embedding", index: 0, embedding: [0] }],
    });
  }) as typeof fetch;
});

test.after(() => {
  globalThis.fetch = upstreamFetch;
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function embed(key: string, model: string) {
  const response = await embeddingsRoute.POST(
    new Request("http://localhost/v1/embeddings", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ model, input: "hello" }),
    }),
    {} as never
  );
  return { status: response.status, reached: called.length > 0 };
}

test("the embeddings route follows the model rules of the key's group", async () => {
  assert.deepEqual(await embed(grouped.key, OUTSIDE_GROUP), { status: 403, reached: false });
  assert.deepEqual(await embed(grouped.key, IN_GROUP), { status: 200, reached: true });
});

test("a key without a group keeps every model", async () => {
  assert.deepEqual(await embed(ungrouped.key, OUTSIDE_GROUP), { status: 200, reached: true });
});

async function askCombo({ id, key }: { id: string; key: string }, target: string) {
  const apiKeyInfo = { id, allowedCombos: ["combo/*"] };
  const [provider, model] = target.split("/");
  const preflight = await comboTargetPassesKeyModelPolicy({
    apiKey: key,
    apiKeyInfo,
    requestedModelStr: "team-combo",
    targetModelStr: target,
    isModelAllowedForKey,
  });
  const gate = createResolvedModelGate({
    apiKeyInfo,
    request: new Request("http://localhost", { headers: { Authorization: "Bearer " + key } }),
    contextModel: "team-combo",
    comboGrantsTargets: true,
    provider,
    model,
    modelStr: target,
  });
  return { preflight, gate: (await gate([target]))?.status ?? "allowed" };
}

test("the targets of a combo follow the model rules of the key's group", async () => {
  assert.deepEqual(await askCombo(grouped, IN_GROUP), { preflight: true, gate: "allowed" });
  assert.deepEqual(await askCombo(grouped, OUTSIDE_GROUP), { preflight: false, gate: 403 });
  assert.deepEqual(await askCombo(ungrouped, OUTSIDE_GROUP), { preflight: true, gate: "allowed" });
});

type Rule = [pattern: string, access: "allow" | "deny"];
const ALLOWS_ONE: Rule[] = [[IN_GROUP, "allow"]];
const DENIES_ONE: Rule[] = [[OUTSIDE_GROUP, "deny"]];

const MEMBERSHIPS: {
  name: string;
  groups: { rules?: Rule[]; budget?: boolean; inactive?: boolean }[];
  inGroup: boolean;
  outside: boolean;
}[] = [
  { name: "no group", groups: [], inGroup: true, outside: true },
  { name: "a group with no rules", groups: [{}], inGroup: true, outside: true },
  { name: "a budget group", groups: [{ budget: true }], inGroup: true, outside: true },
  {
    name: "a group that allows every model",
    groups: [{ rules: [["*", "allow"]] }],
    inGroup: true,
    outside: true,
  },
  {
    name: "a group that allows one model",
    groups: [{ rules: ALLOWS_ONE }],
    inGroup: true,
    outside: false,
  },
  {
    name: "a group with only a deny rule",
    groups: [{ rules: DENIES_ONE }],
    inGroup: false,
    outside: false,
  },
  {
    name: "a budget group and a group that allows one model",
    groups: [{ budget: true }, { rules: ALLOWS_ONE }],
    inGroup: true,
    outside: false,
  },
  {
    name: "a budget group and a group with only a deny rule",
    groups: [{ budget: true }, { rules: DENIES_ONE }],
    inGroup: false,
    outside: false,
  },
  {
    name: "an inactive group with a rule",
    groups: [{ rules: ALLOWS_ONE, inactive: true }],
    inGroup: false,
    outside: false,
  },
];

async function memberOf(name: string, groups: (typeof MEMBERSHIPS)[number]["groups"]) {
  const key = await createApiKey(name, "0000000000000000");
  groups.forEach(({ rules = [], budget, inactive }, index) => {
    const { id } = createKeyGroup(name + " " + index);
    for (const [pattern, access] of rules) addGroupPermission(id, pattern, access);
    if (budget) {
      upsertBudgetRule(
        { scopeType: "group", scopeId: id, kind: "per_member", period: "monthly", amountUsd: 10 },
        null
      );
    }
    addKeyToGroup(key.id, id);
    if (inactive) updateKeyGroup(id, { isActive: false });
  });
  return key;
}

async function routeAdmits(key: string, pathname: string, model: string) {
  const request = new Request("http://localhost" + pathname, {
    method: "POST",
    headers: { Authorization: "Bearer " + key },
  });
  const { rejection } = await enforceApiKeyPolicy(request, model);
  if (rejection) assert.equal(rejection.status, 403);
  return rejection === null;
}

for (const { name, groups, inGroup, outside } of MEMBERSHIPS) {
  test("models of a key in " + name, async () => {
    const key = await memberOf(name, groups);
    for (const [model, admitted] of [
      [IN_GROUP, inGroup],
      [OUTSIDE_GROUP, outside],
    ] as const) {
      assert.deepEqual(
        {
          embeddings: await routeAdmits(key.key, "/v1/embeddings", model),
          images: await routeAdmits(key.key, "/v1/images/generations", model),
          combo: await askCombo(key, model),
        },
        {
          embeddings: admitted,
          images: admitted,
          combo: { preflight: admitted, gate: admitted ? "allowed" : 403 },
        },
        model
      );
    }
  });
}
