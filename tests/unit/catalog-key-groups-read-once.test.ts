/**
 * Listing the models of an API key reads the groups of that key once per listing. The rows a key
 * sees are the ones the per-model check admits, and nothing read for one listing serves another.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("omniroute-catalog-key-groups-");
process.env.API_KEY_SECRET = "catalog-key-groups-test-secret";
delete process.env.INITIAL_PASSWORD;
delete process.env.JWT_SECRET;
const originalBuildTimeout = process.env.CATALOG_BUILD_TIMEOUT_MS;
process.env.CATALOG_BUILD_TIMEOUT_MS = originalBuildTimeout || "120000";

const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const groups = await import("../../src/lib/db/apiKeyGroups.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const { filterCatalogModelsForKey } =
  await import("../../src/app/api/v1/models/catalogKeyFilter.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");

type Row = { id: string; root?: string; owned_by?: string };
type Rule = [pattern: string, access: "allow" | "deny", provider?: string];
type Group = { rules: Rule[]; inactive?: boolean };

for (const [provider, authType] of [
  ["openai", "apikey"],
  ["claude", "oauth"],
] as const) {
  await createProviderConnection({
    provider,
    authType,
    name: provider,
    ...(authType === "apikey" ? { apiKey: "fixture-key" } : { accessToken: "fixture-token" }),
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

test.beforeEach((t) => {
  // The anonymous image-worker list is a live request and has no part in key permissions.
  t.mock.method(aiHordeImageCatalog, "ensureFresh", async () => {});
  catalog.__resetCatalogBuilderRunsForTest();
});

test.after(async () => {
  if (originalBuildTimeout === undefined) delete process.env.CATALOG_BUILD_TIMEOUT_MS;
  else process.env.CATALOG_BUILD_TIMEOUT_MS = originalBuildTimeout;
  await cleanup();
});

async function list(key?: string): Promise<Row[]> {
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models", {
      headers: key ? { Authorization: "Bearer " + key } : {},
    })
  );
  assert.equal(response.status, 200);
  return ((await response.json()) as { data: Row[] }).data;
}

let created = 0;
async function newKey(
  memberships: Group[],
  permissions: Parameters<typeof apiKeys.updateApiKeyPermissions>[1] | null = null
) {
  const name = "key-" + ++created;
  const { id, key } = await apiKeys.createApiKey(name, "0000000000000000");
  if (permissions) await apiKeys.updateApiKeyPermissions(id, permissions);
  memberships.forEach(({ rules, inactive }, index) => {
    const group = groups.createKeyGroup(name + "-group-" + index);
    for (const [pattern, access, provider] of rules) {
      groups.addGroupPermission(group.id, pattern, access, provider);
    }
    groups.addKeyToGroup(id, group.id);
    if (inactive) groups.updateKeyGroup(group.id, { isActive: false });
  });
  return { id, key: key as string };
}

/** Counts the group statements the database receives while \`run\` is in progress. */
async function countGroupReads<T>(run: () => Promise<T>) {
  const db = getDbInstance() as unknown as { prepare: (sql: string) => unknown };
  const prepare = db.prepare;
  const reads = { memberships: 0, rules: 0 };
  db.prepare = (sql: string) => {
    if (/FROM group_model_permissions/.test(sql)) reads.rules++;
    else if (/JOIN key_group_members/.test(sql)) reads.memberships++;
    return prepare.call(db, sql);
  };
  try {
    return { result: await run(), reads };
  } finally {
    db.prepare = prepare;
  }
}

test("one listing reads the key's groups once, however many models it has", async () => {
  // The restricted key also authorizes the generated variants, a second pass over the list.
  for (const permissions of [
    null,
    { modelAccessMode: "restricted" as const, allowedModels: ["*"] },
  ]) {
    const { key } = await newKey([{ rules: [["*", "allow"]] }], permissions);
    const { result, reads } = await countGroupReads(() => list(key));
    assert.ok(result.length > 100, "fixture: the listing has " + result.length + " rows");
    // One more membership read identifies the cached listing the key may share.
    assert.deepEqual(reads, { memberships: 2, rules: 1 });
  }
});

test("a listing without any group does not repeat the membership read either", async () => {
  const { key } = await newKey([]);
  const { result, reads } = await countGroupReads(() => list(key));
  assert.ok(result.length > 100, "fixture: the listing has " + result.length + " rows");
  assert.deepEqual(reads, { memberships: 2, rules: 0 });
});

const SCENARIOS: Array<{
  name: string;
  groups: Group[];
  permissions?: Parameters<typeof apiKeys.updateApiKeyPermissions>[1];
  sees: "all" | "some" | "none";
}> = [
  { name: "no group", groups: [], sees: "all" },
  { name: "a group with no rule", groups: [{ rules: [] }], sees: "none" },
  { name: "one group, allow", groups: [{ rules: [["openai/*", "allow"]] }], sees: "some" },
  {
    name: "one group, allow by provider",
    groups: [{ rules: [["*", "allow", "openai"]] }],
    sees: "some",
  },
  {
    name: "one group, allow and deny",
    groups: [
      {
        rules: [
          ["*", "allow"],
          ["*mini*", "deny"],
        ],
      },
    ],
    sees: "some",
  },
  {
    name: "one group, deny on the provider behind an alias",
    groups: [
      {
        rules: [
          ["*", "allow"],
          ["*", "deny", "claude"],
        ],
      },
    ],
    sees: "some",
  },
  {
    name: "one group, Kimi under its older name",
    groups: [
      {
        rules: [
          ["*", "allow"],
          ["moonshot/*", "deny"],
        ],
      },
    ],
    sees: "some",
  },
  {
    name: "one group, switched off",
    groups: [{ rules: [["*", "allow"]], inactive: true }],
    sees: "none",
  },
  {
    name: "several groups, allow in each",
    groups: [{ rules: [["openai/*", "allow"]] }, { rules: [["cc/*", "allow"]] }],
    sees: "some",
  },
  {
    name: "several groups, allow in one and deny in another",
    groups: [{ rules: [["*", "allow"]] }, { rules: [["openai/*", "deny"]] }],
    sees: "some",
  },
  {
    name: "several groups, the deny in one that is switched off",
    groups: [{ rules: [["*", "allow"]] }, { rules: [["openai/*", "deny"]], inactive: true }],
    sees: "some",
  },
  {
    name: "several groups and the key's own lists",
    groups: [{ rules: [["openai/*", "allow"]] }, { rules: [["cc/*", "allow"]] }],
    permissions: {
      modelAccessMode: "restricted",
      allowedModels: ["openai/*", "claude-opus-5"],
      blockedModels: ["openai/*mini*"],
    },
    sees: "some",
  },
];

test("the listing admits exactly the rows the per-model check admits", async () => {
  const rows: Row[] = [
    ...(await list()),
    { id: "kimi/kimi-k2.5", root: "kimi-k2.5", owned_by: "kimi" },
    { id: "moonshot/kimi-k2.5", root: "kimi-k2.5", owned_by: "moonshot" },
  ];
  const providerRows = rows.filter((row) => row.owned_by !== "combo").length;
  assert.ok(providerRows > 100, "fixture: " + providerRows + " provider rows");
  const noYield = async () => {};

  for (const scenario of SCENARIOS) {
    const { key } = await newKey(scenario.groups, scenario.permissions ?? null);
    const meta = await apiKeys.getApiKeyMetadata(key);
    assert.ok(meta);
    const visible = async (isModelAllowedForKey: typeof apiKeys.isModelAllowedForKey) => {
      // Decisions remembered by the other pass would make the comparison pass by itself.
      apiKeys.clearApiKeyCaches();
      const deps = { ...apiKeys, isModelAllowedForKey };
      return (await filterCatalogModelsForKey(key, rows, meta, deps, noYield))
        .filter((row) => row.owned_by !== "combo")
        .map((row) => row.id);
    };

    const perModel = await visible(apiKeys.isModelAllowedForKey);
    const perListing = await visible(apiKeys.createListingModelAccess());
    assert.deepEqual(perListing, perModel, scenario.name);
    const amount =
      perModel.length === 0 ? "none" : perModel.length === providerRows ? "all" : "some";
    assert.equal(amount, scenario.sees, scenario.name + ": " + perModel.length + " rows");
  }
});

test("a rule changed during a listing applies to the rows still to be decided", async () => {
  const { id, key } = await newKey([{ rules: [["*", "allow"]] }]);
  const [group] = groups.getKeyGroupsForApiKey(id);
  const isAllowed = apiKeys.createListingModelAccess();
  assert.equal(await isAllowed(key, "openai/gpt-4o"), true);

  groups.addGroupPermission(group.id, "openai/*", "deny");
  assert.equal(await isAllowed(key, "openai/gpt-4o-mini"), false);
  assert.equal(await isAllowed(key, "openai/gpt-4o"), false);
  // The decision the listing leaves behind for chat requests follows the new rule too.
  assert.equal(await apiKeys.isModelAllowedForKey(key, "openai/gpt-4o-mini"), false);
});

test("two listings never share what was read about the groups", async () => {
  const { id, key } = await newKey([{ rules: [["openai/*", "allow"]] }]);
  assert.equal(await apiKeys.createListingModelAccess()(key, "openai/gpt-4o"), true);

  // Written straight to the table, so no cache is told about it.
  getDbInstance()
    .prepare("UPDATE key_groups SET is_active = 0 WHERE id = ?")
    .run(groups.getKeyGroupsForApiKey(id)[0].id);
  assert.equal(await apiKeys.createListingModelAccess()(key, "openai/gpt-4o-mini"), false);
});
