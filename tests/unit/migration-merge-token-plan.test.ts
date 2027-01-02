import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-merge-token-plan-"));
process.env.DATA_DIR = DATA_DIR;
process.env.API_KEY_SECRET ||= "merge-token-plan-test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const tokenLimits = await import("../../src/lib/db/tokenLimits.ts");
const { getPricing, getPricingForModel, resetPricing, updatePricing } =
  await import("../../src/lib/db/settings/pricing.ts");
const { computeUsageRowCost } = await import("../../src/lib/usage/analyticsPricing.ts");
const { computeCostFromPricing } = await import("../../src/lib/usage/costCalculator.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getProviderAliases } = await import("../../src/lib/db/models/aliases.ts");
const { getHealthCheckHiddenModelIds } = await import("../../src/lib/db/modelHealthAutoHidden.ts");
const { deleteInterceptionRules, getInterceptionRules } =
  await import("../../src/lib/db/interceptionRules.ts");
const { deleteParamFilterConfig, getParamFilterConfig } =
  await import("../../src/lib/db/paramFilters.ts");
const { bumpProxyConfigGeneration, resolveProxyForConnection } =
  await import("../../src/lib/db/settings.ts");
const registeredKeys = await import("../../src/lib/db/registeredKeys.ts");
const { invalidateDbCache } = await import("../../src/lib/db/cacheInvalidation.ts");
const groups = await import("../../src/lib/db/apiKeyGroups.ts");
const subscriptions = await import("../../src/lib/proxySubscription/subscriptionService.ts");
const quotaPools = await import("../../src/lib/db/quotaPools.ts");
const quotaGroups = await import("../../src/lib/db/quotaGroups.ts");
const { getComboByName, getCombos } = await import("../../src/lib/db/combos.ts");
const { syncQuotaCombos } = await import("../../src/lib/quota/quotaCombos.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { resolveAlibabaProviderMediaBaseUrl } =
  await import("../../src/shared/constants/alibabaProviderRegions.ts");

const OLD = "bailian-coding-plan";
const NEW = "qwen-cloud-token-plan";
const SQL = fs.readFileSync(
  new URL(
    "../../src/lib/db/migrations/20270102072000_merge_alibaba_token_plan.sql",
    import.meta.url
  ),
  "utf8"
);

type Row = Record<string, string | number | null>;
type Db = ReturnType<typeof core.getDbInstance>;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** A database as it was before the migration, with only the rows of the calling test. */
function freshDb(): Db {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  return core.getDbInstance();
}

const all = (db: Db, sql: string) => db.prepare(sql).all() as Row[];
const one = (db: Db, sql: string) => db.prepare(sql).get() as Row;

function addConnection(db: Db, id: string, provider: string, data: object = {}, model?: string) {
  db.prepare(
    "INSERT INTO provider_connections (id, provider, auth_type, name, is_active, api_key, " +
      "default_model, provider_specific_data, created_at, updated_at) " +
      "VALUES (?, ?, 'apikey', ?, 1, ?, ?, ?, datetime('now'), datetime('now'))"
  ).run(id, provider, id, `${id}-secret`, model ?? null, JSON.stringify(data));
}

function setKeyValue(db: Db, namespace: string, key: string, value: unknown) {
  db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    namespace,
    key,
    JSON.stringify(value)
  );
}

function keyValue(db: Db, namespace: string, key: string): unknown {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(namespace, key) as { value: string } | undefined;
  return row ? JSON.parse(row.value) : undefined;
}

test("connections move with their key, and a second run changes nothing", () => {
  const db = freshDb();
  addConnection(
    db,
    "alibaba",
    OLD,
    { region: "global-sg", qwenCloudCookie: "c" },
    "bcp/qwen3.8-max"
  );
  addConnection(db, "other", "qwen-cloud", {}, "qwc/qwen3.8-max");
  db.exec(SQL);

  const moved = one(db, "SELECT * FROM provider_connections WHERE id = 'alibaba'");
  assert.equal(moved.provider, NEW);
  assert.equal(moved.is_active, 1);
  assert.equal(moved.api_key, "alibaba-secret");
  assert.equal(moved.default_model, "qct/qwen3.8-max");
  // No protocol is written: the merged provider follows the client.
  assert.deepEqual(JSON.parse(String(moved.provider_specific_data)), {
    region: "global-sg",
    qwenCloudCookie: "c",
  });
  const other = one(db, "SELECT * FROM provider_connections WHERE id = 'other'");
  assert.deepEqual([other.provider, other.default_model], ["qwen-cloud", "qwc/qwen3.8-max"]);

  const before = JSON.stringify(all(db, "SELECT * FROM provider_connections ORDER BY id"));
  db.exec(SQL);
  assert.equal(JSON.stringify(all(db, "SELECT * FROM provider_connections ORDER BY id")), before);
});

test("an address of its own keeps the Anthropic protocol, and a saved preset does not count", () => {
  const db = freshDb();
  const preset = "https://token-plan.ap-southeast-1.maas.aliyuncs.com/apps/anthropic/v1";
  addConnection(db, "own", OLD, { baseUrl: "https://gateway.example/anthropic" });
  addConnection(db, "preset", OLD, { baseUrl: `${preset}/` });
  addConnection(db, "preset-path", OLD, { baseUrl: `${preset}/messages` });
  addConnection(db, "none", OLD, { region: "china-beijing" });
  addConnection(db, "chosen", OLD, { baseUrl: "https://gateway.example", targetFormat: "openai" });
  addConnection(db, "qwen-own", NEW, { baseUrl: "https://gateway.example/v1" });
  db.exec(SQL);

  const formats = Object.fromEntries(
    all(db, "SELECT id, provider_specific_data AS data FROM provider_connections").map((row) => [
      row.id,
      JSON.parse(String(row.data)).targetFormat ?? null,
    ])
  );
  assert.deepEqual(formats, {
    own: "claude",
    preset: null,
    "preset-path": null,
    none: null,
    chosen: "openai",
    "qwen-own": null,
  });
});

test("an address of its own is called exactly as before", () => {
  const db = freshDb();
  // [saved address, URL that bailian-coding-plan called]
  const addresses = {
    bare: ["https://gateway.example/anthropic", "https://gateway.example/anthropic/messages"],
    slash: [" https://gateway.example/anthropic/ ", "https://gateway.example/anthropic/messages"],
    dashscope: [
      "https://gateway.example/apps/anthropic",
      "https://gateway.example/apps/anthropic/messages",
    ],
    version: ["https://gateway.example/v1", "https://gateway.example/v1/messages"],
    // The merged provider would turn this path into the one of DashScope.
    compatible: [
      "https://gateway.example/compatible-mode/v1",
      "https://gateway.example/compatible-mode/v1/messages",
    ],
    query: ["https://gateway.example/messages?beta=true", "https://gateway.example/messages"],
    full: ["https://gateway.example/x/messages", "https://gateway.example/x/messages"],
  };
  for (const [id, [baseUrl]] of Object.entries(addresses)) {
    addConnection(db, id, OLD, { baseUrl });
    addConnection(db, `${id}-chosen`, OLD, { baseUrl, targetFormat: "claude" });
  }
  addConnection(db, "openai", OLD, { baseUrl: "https://gateway.example", targetFormat: "openai" });
  db.exec(SQL);

  const unchanged = one(
    db,
    "SELECT provider_specific_data AS data FROM provider_connections WHERE id = 'openai'"
  );
  assert.equal(JSON.parse(String(unchanged.data)).baseUrl, "https://gateway.example");
  const calls = Object.entries(addresses).flatMap(([id, [, called]]) => [
    [id, called],
    [`${id}-chosen`, called],
  ]);
  for (const [id, called] of calls) {
    const row = one(
      db,
      `SELECT provider_specific_data AS data FROM provider_connections WHERE id = '${id}'`
    );
    const providerSpecificData = JSON.parse(String(row.data));
    const url = new DefaultExecutor(NEW).buildUrl("qwen3.8-max", true, 0, {
      apiKey: "k",
      providerSpecificData,
    });
    assert.equal(url, called, id);
    // Images and videos go next to it.
    const media = resolveAlibabaProviderMediaBaseUrl(NEW, providerSpecificData);
    const root = called
      .replace(/\/messages$/, "")
      .replace(/\/(?:apps\/anthropic|compatible-mode\/v1)$/, "/api/v1");
    assert.equal(media, root, id);
  }
});

const LEGACY = { type: "http", host: "legacy.example", port: "8080" };

/** Two connections of each provider, and a registry proxy per name. */
function proxyDb(...proxies: string[]): Db {
  const db = freshDb();
  for (const id of ["old-1", "old-2"]) addConnection(db, id, OLD);
  for (const id of ["new-1", "new-2"]) addConnection(db, id, NEW);
  const add = db.prepare(
    "INSERT INTO proxy_registry (id, name, type, host, port) VALUES (?, ?, 'http', ?, 8080)"
  );
  for (const id of proxies) add.run(id, id, `${id}.example`);
  return db;
}

const assign = (db: Db, proxy: string, scope: string, id: string) =>
  db
    .prepare("INSERT INTO proxy_assignments (proxy_id, scope, scope_id) VALUES (?, ?, ?)")
    .run(proxy, scope, id);

/** The host of the proxy that each connection uses, or null, for the ids in that order. */
async function proxyHosts(ids = ["old-1", "old-2", "new-1", "new-2"]): Promise<unknown[]> {
  bumpProxyConfigGeneration();
  const hosts: unknown[] = [];
  for (const id of ids) {
    const { proxy } = await resolveProxyForConnection(id);
    hosts.push((proxy as { host?: string } | null)?.host ?? null);
  }
  return hosts;
}

test("each connection keeps its proxy, and no connection of the merged provider gets a new one", async () => {
  const legacy = "legacy.example";
  const cases: Record<string, [() => Db, Array<string | null>]> = {
    "provider proxy, one connection with its own": [
      () => {
        const db = proxyDb("provider", "own");
        assign(db, "provider", "provider", OLD);
        assign(db, "own", "account", "old-2");
        return db;
      },
      ["provider.example", "own.example", null, null],
    ],
    "provider proxy, one connection with its own from before the registry": [
      () => {
        const db = proxyDb("provider");
        assign(db, "provider", "provider", OLD);
        setKeyValue(db, "proxyConfig", "keys", { "old-2": { ...LEGACY, host: "own.example" } });
        return db;
      },
      ["provider.example", "own.example", null, null],
    ],
    "proxies of both providers": [
      () => {
        const db = proxyDb("old", "new");
        assign(db, "old", "provider", OLD);
        assign(db, "new", "provider", NEW);
        return db;
      },
      ["old.example", "old.example", "new.example", "new.example"],
    ],
    "provider proxy from before the registry": [
      () => {
        const db = proxyDb();
        setKeyValue(db, "proxyConfig", "providers", { [OLD]: LEGACY, openai: null });
        return db;
      },
      [legacy, legacy, null, null],
    ],
    "both providers from before the registry": [
      () => {
        const db = proxyDb();
        const own = { ...LEGACY, host: "new.example" };
        setKeyValue(db, "proxyConfig", "providers", { [OLD]: LEGACY, [NEW]: own });
        return db;
      },
      [legacy, legacy, "new.example", "new.example"],
    ],
    "old provider from before the registry, merged one in it": [
      () => {
        const db = proxyDb("new");
        assign(db, "new", "provider", NEW);
        setKeyValue(db, "proxyConfig", "providers", { [OLD]: LEGACY });
        return db;
      },
      [legacy, legacy, "new.example", "new.example"],
    ],
    "no proxy": [() => proxyDb(), [null, null, null, null]],
  };
  for (const [name, [build, expected]] of Object.entries(cases)) {
    const db = build();
    db.exec(SQL);
    assert.deepEqual(await proxyHosts(), expected, name);
    db.exec(SQL);
    assert.deepEqual(await proxyHosts(), expected, `${name}, second run`);
    assert.deepEqual(
      all(db, `SELECT 1 FROM proxy_assignments WHERE scope_id = '${OLD}'`).concat(
        all(db, `SELECT 1 FROM key_value WHERE namespace = 'proxyConfig' AND value LIKE '%${OLD}%'`)
      ),
      [],
      name
    );
  }
});

test("without a connection of the merged provider, a provider proxy covers later accounts too", async () => {
  const setups: Record<string, (db: Db) => void> = {
    registry: (db) => assign(db, "p", "provider", OLD),
    "before the registry": (db) =>
      setKeyValue(db, "proxyConfig", "providers", { [OLD]: { ...LEGACY, host: "p.example" } }),
  };
  for (const [name, setup] of Object.entries(setups)) {
    const db = freshDb();
    addConnection(db, "old", OLD);
    db.prepare(
      "INSERT INTO proxy_registry (id, name, type, host, port) VALUES ('p', 'p', 'http', 'p.example', 8080)"
    ).run();
    setup(db);
    db.exec(SQL);
    addConnection(db, "later", NEW);
    assert.deepEqual(await proxyHosts(["old", "later"]), ["p.example", "p.example"], name);
  }
});

test("the next sync of a proxy subscription reaches the same connections as before", async () => {
  const subscribe = (db: Db, rules: string[]) => {
    db.prepare(
      "INSERT INTO proxy_subscriptions (id, name, url, enabled, mode, rule_providers, created_at, updated_at) " +
        "VALUES ('s', 's', 'https://feed.example/list', 1, 'rule', ?, 'x', 'x')"
    ).run(JSON.stringify(rules));
    db.prepare("UPDATE proxy_registry SET subscription_id = 's', source = 'subscription'").run();
  };
  const sync = async () => {
    await subscriptions.unapplySubscription("s");
    await subscriptions.applySubscription("s");
  };

  const both = proxyDb("feed");
  subscribe(both, ["openai", OLD]);
  assign(both, "feed", "provider", OLD);
  both.exec(SQL);
  await sync();
  assert.deepEqual(await proxyHosts(), ["feed.example", "feed.example", null, null]);
  const scopes = all(
    both,
    "SELECT scope, scope_id FROM proxy_assignments ORDER BY scope, scope_id"
  );
  assert.deepEqual(
    scopes.map(({ scope, scope_id }) => `${scope}:${scope_id}`),
    ["account:old-1", "account:old-2", "provider:openai"]
  );

  // A rule without any provider would bind every provider.
  const unused = proxyDb("feed");
  unused.prepare(`DELETE FROM provider_connections WHERE provider = '${OLD}'`).run();
  subscribe(unused, [OLD]);
  unused.exec(SQL);
  await sync();
  assert.deepEqual(await proxyHosts(["new-1", "new-2"]), [null, null]);

  const alone = freshDb();
  addConnection(alone, "old", OLD);
  alone
    .prepare(
      "INSERT INTO proxy_registry (id, name, type, host, port) VALUES ('feed', 'feed', 'http', 'feed.example', 8080)"
    )
    .run();
  subscribe(alone, [OLD]);
  alone.exec(SQL);
  addConnection(alone, "later", NEW);
  await sync();
  assert.deepEqual(await proxyHosts(["old", "later"]), ["feed.example", "feed.example"]);
});

test("a proxy saved as text moves too, and the proxy of a combo stays ahead of it", async () => {
  const text = proxyDb();
  setKeyValue(text, "proxyConfig", "providers", { [OLD]: "http://user:pw@legacy.example:3128" });
  text.exec(SQL);
  assert.deepEqual(await proxyHosts(), ["legacy.example", "legacy.example", null, null]);

  const combo = proxyDb("combo");
  combo
    .prepare(
      "INSERT INTO combos (id, name, data, created_at, updated_at) VALUES ('c', 'c', ?, 'x', 'x')"
    )
    .run(JSON.stringify({ name: "c", models: [{ model: "bcp/qwen3.8-max", provider: OLD }] }));
  assign(combo, "combo", "combo", "c");
  setKeyValue(combo, "proxyConfig", "providers", { [OLD]: LEGACY });
  combo.exec(SQL);
  assert.deepEqual(await proxyHosts(["old-1"]), ["combo.example"]);
});

test("a provider proxy of the merged provider does not replace the proxy of an old combo", async () => {
  for (const place of ["registry", "settings"]) {
    for (const hasOldEntry of [true, false]) {
      const db = proxyDb("combo", "merged");
      db.prepare(
        "INSERT INTO combos (id, name, data, created_at, updated_at) VALUES ('c', 'c', ?, 'x', 'x')"
      ).run(JSON.stringify({ name: "c", models: [{ model: "bcp/qwen3.8-max", provider: OLD }] }));
      assign(db, "merged", "provider", NEW);
      if (place === "registry") assign(db, "combo", "combo", "c");
      else {
        const proxy = { type: "http", host: "combo.example", port: "8080" };
        setKeyValue(db, "proxyConfig", "combos", { c: proxy });
      }
      if (hasOldEntry) setKeyValue(db, "proxyConfig", "providers", { [OLD]: LEGACY });
      const label = `${place} ${hasOldEntry}`;
      // What the release chose: it asks for a provider proxy before the one of a combo.
      const hosts = ["combo.example", "combo.example", "merged.example", "merged.example"];
      for (const run of ["first", "second"]) {
        db.exec(SQL);
        assert.deepEqual(await proxyHosts(), hosts, `${label} ${run}`);
      }
    }
  }
});

test("combos, custom models and synced models follow the connections", () => {
  const db = freshDb();
  const combo = {
    // A combo may have the old id as its name, which clients send.
    name: OLD,
    allowedProviders: [OLD, "openai"],
    config: { candidatePool: [OLD], handoffProviders: [OLD] },
    models: [
      { model: "bcp/qwen3.8-max", provider: OLD, providerId: OLD },
      { model: `${OLD}/glm-5.2` },
      { model: "qwc/qwen3.8-max", provider: "qwen-cloud" },
    ],
  };
  db.prepare(
    "INSERT INTO combos (id, name, data, created_at, updated_at) VALUES ('c', 'c', ?, 'x', 'x')"
  ).run(JSON.stringify(combo));
  db.prepare("INSERT INTO domain_fallback_chains (model, chain) VALUES ('m', ?)").run(
    JSON.stringify([{ provider: OLD, priority: 0, enabled: true }])
  );
  setKeyValue(db, "customModels", NEW, [{ id: "a", name: "kept" }]);
  setKeyValue(db, "customModels", OLD, [{ id: "a", name: "dropped" }, { id: "b" }]);
  setKeyValue(db, "syncedAvailableModels", `${OLD}:conn`, [{ id: "qwen4-max" }]);
  setKeyValue(db, "modelAliases", "fast", "bcp/qwen3.8-flash");
  db.exec(SQL);

  const data = one(db, "SELECT data FROM combos WHERE id = 'c'").data;
  assert.deepEqual(JSON.parse(String(data)), {
    name: OLD,
    allowedProviders: [NEW, "openai"],
    config: { candidatePool: [NEW], handoffProviders: [NEW] },
    models: [
      { model: "qct/qwen3.8-max", provider: NEW, providerId: NEW },
      { model: `${NEW}/glm-5.2` },
      { model: "qwc/qwen3.8-max", provider: "qwen-cloud" },
    ],
  });
  assert.equal(
    one(db, "SELECT chain FROM domain_fallback_chains").chain,
    JSON.stringify([{ provider: NEW, priority: 0, enabled: true }])
  );
  assert.deepEqual(keyValue(db, "customModels", NEW), [{ id: "a", name: "kept" }, { id: "b" }]);
  assert.equal(keyValue(db, "customModels", OLD), undefined);
  assert.deepEqual(keyValue(db, "syncedAvailableModels", `${NEW}:conn`), [{ id: "qwen4-max" }]);
  assert.equal(keyValue(db, "modelAliases", "fast"), "qct/qwen3.8-flash");
});

/** The migration writes past the caches. Deleting a rule of nobody drops the two private ones. */
function forgetCachedSettings() {
  invalidateDbCache();
  deleteInterceptionRules("nobody");
  deleteParamFilterConfig("nobody");
}

/** A setting that is saved under every name of both providers. */
function setUnderAllNames(db: Db, namespace: string, value: (name: string) => unknown) {
  for (const name of ["bcp", OLD, "qct", NEW]) setKeyValue(db, namespace, name, value(name));
}

test("a setting saved under any of the four names is found where it is read", async () => {
  const db = freshDb();
  // Each name has an entry of its own, and all four disagree on "all".
  const map = (entry: (name: string) => unknown) => (name: string) => ({
    [`only-${name}`]: entry(name),
    all: entry(name),
  });
  const list = (name: string) => [
    { id: `only-${name}`, name },
    { id: "all", name, noLog: name === NEW },
  ];
  setUnderAllNames(db, "customModels", list);
  setUnderAllNames(db, "modelCompatOverrides", list);
  setUnderAllNames(
    db,
    "providerAliases",
    map((name) => `model-${name}`)
  );
  setUnderAllNames(
    db,
    "modelHealthAutoHidden",
    map((name) => `connection-${name}`)
  );
  setUnderAllNames(db, "interception_rules", (name) => ({ fetchProxyUrl: name }));
  setUnderAllNames(db, "provider_param_filters", (name) => ({ block: [name], allow: [] }));
  const prices: Record<string, number> = { [NEW]: 1, qct: 2, [OLD]: 3, bcp: 4 };
  setUnderAllNames(
    db,
    "pricing",
    map((name) => ({ input: prices[name] }))
  );
  // A price from models.dev under the id must not hide the saved ones.
  setKeyValue(db, "models_dev_pricing", NEW, { other: { input: 9 } });
  db.exec(SQL);
  forgetCachedSettings();

  const ids = (rows: unknown) => (rows as Array<{ id: string }>).map(({ id }) => id);
  const names = [NEW, "qct", OLD, "bcp"];
  const everyId = [`only-${NEW}`, "all", ...names.slice(1).map((name) => `only-${name}`)];
  assert.deepEqual(ids(await modelsDb.getCustomModels(NEW)), everyId);
  assert.deepEqual(ids(modelsDb.getModelCompatOverrides(NEW)), everyId);
  assert.equal(modelsDb.getModelCompatOverrides(NEW)[1].noLog, true);

  for (const name of names) {
    assert.equal((await getPricingForModel(NEW, `only-${name}`))?.input, prices[name], name);
    // The pricing page reads and writes the alias, and past usage has the old id.
    assert.equal((await getPricing()).qct[`only-${name}`].input, prices[name], name);
    assert.equal((await getPricingForModel(OLD, `only-${name}`))?.input, prices[name], name);
  }
  // Usage from before the merge is priced in the analytics as well, ahead of any other provider.
  const table = { other: { all: { input: 50 } }, qct: (await getPricing()).qct };
  const row = { provider: OLD, model: "all", promptTokens: 1_000_000 };
  const aliases = { [NEW]: "qct" };
  assert.equal(
    computeUsageRowCost(row, table, aliases, (name) => name, computeCostFromPricing, false),
    1
  );
  assert.equal((await getPricingForModel(NEW, "all"))?.input, 1);
  assert.equal((await getPricingForModel(NEW, "other"))?.input, 9);

  // These were only ever read under an id.
  assert.deepEqual(getProviderAliases(NEW), {
    [`only-${NEW}`]: `model-${NEW}`,
    [`only-${OLD}`]: `model-${OLD}`,
    all: `model-${NEW}`,
  });
  assert.deepEqual([...getHealthCheckHiddenModelIds(NEW)].sort(), [
    "all",
    `only-${OLD}`,
    `only-${NEW}`,
  ]);
  assert.equal(getInterceptionRules(NEW)?.fetchProxyUrl, NEW);
  assert.deepEqual(getParamFilterConfig(NEW)?.block, [NEW]);
});

test("prices that were saved later, or under one old name only, are found too", async () => {
  for (const name of ["bcp", OLD, "qct", NEW]) {
    const db = freshDb();
    setKeyValue(db, "pricing", name, { a: { input: 5 }, b: { input: 6, output: 7 } });
    setKeyValue(db, "customModels", name, [{ id: "a" }]);
    setKeyValue(db, "provider_param_filters", name, { block: ["top_k"], allow: [] });
    db.exec(SQL);
    forgetCachedSettings();
    assert.deepEqual(await getPricingForModel(NEW, "b"), { input: 6, output: 7 }, name);
    assert.deepEqual(await modelsDb.getCustomModels(NEW), [{ id: "a" }], name);
    assert.deepEqual(getParamFilterConfig(NEW)?.block, ["top_k"], name);

    await updatePricing({ [name]: { a: { input: 8 } } });
    assert.equal((await getPricingForModel(NEW, "a"))?.input, 8, name);
    assert.equal((await getPricingForModel(NEW, "b"))?.input, 6, name);
    await resetPricing(name);
    assert.equal(await getPricingForModel(NEW, "a"), null, name);
  }
});

test("past usage keeps the provider id that it was written with", () => {
  const db = freshDb();
  db.prepare("INSERT INTO usage_history (provider, model, timestamp) VALUES (?, 'm', 'x')").run(
    OLD
  );
  db.exec(SQL);
  assert.equal(one(db, "SELECT provider FROM usage_history").provider, OLD);
});

/** A database in which the keys have these limits: [id, key, scope, value, metric, tokens, enabled]. */
function withLimits(rows: Array<[string, string, string, string, string, number, number]>): Db {
  const db = freshDb();
  for (const key of new Set(rows.map(([, key]) => key))) {
    db.prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, 'x')").run(
      key,
      key,
      `sk-${key}`
    );
  }
  const limit = db.prepare(
    "INSERT INTO api_key_token_limits (id, api_key_id, scope_type, scope_value, metric, " +
      "token_limit, enabled, reset_interval) VALUES (?, ?, ?, ?, ?, ?, ?, 'daily')"
  );
  for (const row of rows) limit.run(...row);
  return db;
}

/** The limits that a request of `key` has to respect, as `id:tokens`. */
const applied = (key: string, model = "qwen3.8-max") =>
  tokenLimits
    .getTokenLimitsForRequest(key, NEW, model)
    .map((limit) => `${limit.id}:${limit.tokenLimit}`)
    .sort();

test("every enabled token limit of both providers limits the merged provider", () => {
  const db = withLimits([
    ["new", "both", "provider", NEW, "total", 1000, 1],
    ["old", "both", "provider", OLD, "total", 400, 1],
    ["only", "only-old", "provider", OLD, "total", 700, 1],
    // A limit that is off must not take the place of one that is on.
    ["off", "disabled", "provider", NEW, "total", 1000, 0],
    ["on", "disabled", "provider", OLD, "total", 300, 1],
    // Input tokens say nothing about the total, and 0 is not a valid total.
    ["total", "metrics", "provider", NEW, "total", 1_000_000, 1],
    ["input", "metrics", "provider", OLD, "input", 0, 1],
  ]);
  db.prepare(
    "INSERT INTO api_key_token_counters (limit_id, window_start, tokens_used) VALUES ('only', '1', 50)"
  ).run();
  db.exec(SQL);

  assert.deepEqual(applied("both"), ["new:1000", "old:400"]);
  assert.deepEqual(applied("only-old"), ["only:700"]);
  assert.deepEqual(applied("disabled"), ["on:300"]);
  assert.deepEqual(applied("metrics"), ["input:0", "total:1000000"]);
  assert.equal(
    one(db, "SELECT scope_value FROM api_key_token_limits WHERE id = 'only'").scope_value,
    NEW
  );
  assert.equal(
    one(db, "SELECT tokens_used FROM api_key_token_counters WHERE limit_id = 'only'").tokens_used,
    50
  );
});

test("a token limit of one model still applies under its old prefixes", () => {
  const db = withLimits([
    ["id", "k", "model", `${OLD}/qwen3.8-max`, "total", 100, 1],
    ["alias", "k", "model", "bcp/glm-5.2", "total", 200, 1],
    ["taken", "k", "model", "bcp/deepseek-v4-pro", "total", 300, 1],
    ["taker", "k", "model", `${NEW}/deepseek-v4-pro`, "total", 400, 0],
    ["other", "k", "model", "qwc/qwen3.8-max", "total", 500, 1],
  ]);
  db.exec(SQL);

  assert.deepEqual(applied("k"), ["id:100"]);
  assert.deepEqual(applied("k", "glm-5.2"), ["alias:200"]);
  assert.deepEqual(applied("k", "deepseek-v4-pro"), ["taken:300"]);
  const values = all(db, "SELECT id, scope_value FROM api_key_token_limits ORDER BY id");
  assert.deepEqual(
    values.map((row) => `${row.id}:${row.scope_value}`),
    [
      `alias:${NEW}/glm-5.2`,
      `id:${NEW}/qwen3.8-max`,
      "other:qwc/qwen3.8-max",
      "taken:bcp/deepseek-v4-pro",
      `taker:${NEW}/deepseek-v4-pro`,
    ]
  );
});

test("usage from before the merge still counts in the window of an input limit", () => {
  const db = withLimits([
    ["provider", "k", "provider", OLD, "input", 1000, 1],
    ["model", "k", "model", "bcp/qwen3.8-max", "input", 1000, 1],
  ]);
  const usage = db.prepare(
    "INSERT INTO usage_history (provider, model, api_key_id, tokens_input, timestamp) VALUES (?, ?, 'k', ?, ?)"
  );
  const now = new Date().toISOString();
  usage.run(OLD, "qwen3.8-max", 600, now);
  usage.run(NEW, "qwen3.8-max", 30, now);
  usage.run(NEW, "glm-5.4", 4, now);
  usage.run("qwen-cloud", "qwen3.8-max", 5000, now);
  db.exec(SQL);

  const used = Object.fromEntries(
    tokenLimits.listTokenLimits("k").map((limit) => [limit.id, tokenLimits.getWindowUsage(limit)])
  );
  assert.deepEqual(used, { provider: 634, model: 630 });
});

test("shared quota lists and key templates name the merged provider", () => {
  const db = withLimits([["x", "k", "global", "", "total", 1, 1]]);
  db.prepare(
    "INSERT INTO api_key_self_service_settings (api_key_id, shared_quota_providers, updated_at) VALUES ('k', ?, 'x')"
  ).run(JSON.stringify(["openai", OLD]));
  const policy = (pattern: string) =>
    JSON.stringify({ related: { reasoningRules: [{ name: "bcp/", modelPattern: pattern }] } });
  const template = db.prepare(
    "INSERT INTO key_templates (id, name, policy, created_at, updated_at) VALUES (?, ?, ?, 'x', 'x')"
  );
  template.run("a", "a", policy("bcp/qwen*"));
  template.run("b", "b", policy(`${OLD}/glm*`));
  db.exec(SQL);

  const shared = one(
    db,
    "SELECT shared_quota_providers AS list FROM api_key_self_service_settings"
  );
  assert.deepEqual(JSON.parse(String(shared.list)), ["openai", NEW]);
  assert.deepEqual(
    all(db, "SELECT policy FROM key_templates ORDER BY id").map((row) => row.policy),
    [policy(`${NEW}/qwen*`), policy(`${NEW}/glm*`)]
  );
});

test("an address on an official host keeps its region", () => {
  const db = freshDb();
  const china = "https://token-plan.maas.qianwenaiapi.com";
  const singapore = "https://token-plan.maas.qwencloudapi.com";
  const rows: Record<string, [string, string, string | undefined, string]> = {
    "qwen-china": [NEW, `${china}/compatible-mode/v1`, undefined, china],
    "qwen-china-wrong": [NEW, `${china}/compatible-mode/v1`, "global-sg", china],
    "qwen-singapore": [NEW, `${singapore}/compatible-mode/v1`, "china-beijing", singapore],
    "old-china": [OLD, `${china}/apps/anthropic/v1`, undefined, china],
    "old-singapore": [OLD, `${singapore}/apps/anthropic/v1`, "china-beijing", singapore],
    "former-preset": [
      NEW,
      "https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",
      "china-beijing",
      china,
    ],
  };
  for (const [id, [provider, baseUrl, region]] of Object.entries(rows)) {
    addConnection(db, id, provider, { baseUrl, ...(region ? { region } : {}) });
  }
  db.exec(SQL);
  for (const [id, [, , , host]] of Object.entries(rows)) {
    const row = one(
      db,
      `SELECT provider_specific_data AS data FROM provider_connections WHERE id = '${id}'`
    );
    const url = new DefaultExecutor(NEW).buildUrl("qwen3.8-max", true, 0, {
      apiKey: "k",
      providerSpecificData: JSON.parse(String(row.data)),
    });
    assert.equal(new URL(url).origin, host, id);
  }
});

/** A quota pool of the old provider with one combo per model, and a key that may only use it. */
async function quotaDb(models: string[]) {
  const db = freshDb();
  apiKeysDb.resetApiKeyState();
  addConnection(db, "old", OLD);
  const group = quotaGroups.createGroup("Team");
  const pool = quotaPools.createPool({ connectionId: "old", name: "Team", groupId: group.id });
  const insert = db.prepare(
    "INSERT INTO combos (id, name, data, created_at, updated_at) VALUES (?, ?, ?, 'x', 'x')"
  );
  const add = (provider: string, model: string) => {
    const name = `qtSd/team/${provider}/${model}`;
    const step = { kind: "model", model: `${provider}/${model}`, providerId: provider };
    const models = [{ ...step, connectionId: "old", weight: 100 }];
    insert.run(
      name,
      name,
      JSON.stringify({ name, models, strategy: "quota-share", isHidden: true })
    );
  };
  for (const model of models) add(OLD, model);
  const key = await apiKeysDb.createApiKey("quota", "machine-1234567890");
  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedQuotas: [pool.id] });
  return { db, pool, key, add };
}

test("a quota pool of the old provider keeps working under both names", async () => {
  const { db, pool, key } = await quotaDb(["qwen3.7-max", "qwen3.8-max"]);
  db.exec(SQL);
  apiKeysDb.clearApiKeyCaches();
  invalidateDbCache();
  const refused = async (model: string) => {
    const request = new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key.key}` },
    });
    return (await enforceApiKeyPolicy(request, model)).rejection?.status ?? null;
  };
  const works = async (model: string) => {
    for (const provider of [OLD, NEW]) {
      const name = `qtSd/team/${provider}/${model}`;
      assert.equal(await refused(name), null, name);
      assert.equal((await getComboByName(name))?.name, `qtSd/team/${NEW}/${model}`, name);
    }
  };
  await works("qwen3.7-max");
  await works("qwen3.8-max");
  assert.equal(await refused("qtSd/team/openai/gpt-5.5"), 403);

  // The next sync adds the current models, keeps the older one and leaves no old name behind.
  await syncQuotaCombos(pool.id);
  await works("qwen3.7-max");
  await works("qwen4-max");
  const names = (await getCombos()).map(({ name }) => String(name));
  assert.deepEqual(
    names.filter((name) => name.includes(OLD)),
    []
  );
  assert.equal(names.includes(`qtSd/team/${NEW}/glm-5.2`), false, "a model that left is not added");
});

test("a pool combo that exists under both names is merged into one, and key rules follow", async () => {
  const { db, key, add } = await quotaDb(["qwen3.7-max"]);
  add(NEW, "qwen3.7-max");
  await apiKeysDb.updateApiKeyPermissions(key.id, {
    allowedCombos: [`qtSd/team/${OLD}/qwen3.7-max`],
  });
  db.exec(SQL);
  apiKeysDb.clearApiKeyCaches();
  assert.deepEqual(
    all(db, "SELECT name, json_extract(data, '$.name') AS inner FROM combos").map(
      ({ name, inner }) => [name, inner]
    ),
    [[`qtSd/team/${NEW}/qwen3.7-max`, `qtSd/team/${NEW}/qwen3.7-max`]]
  );
  const info = await apiKeysDb.getApiKeyMetadata(key.key);
  assert.deepEqual(info?.allowedCombos, [`qtSd/team/${NEW}/qwen3.7-max`]);
});

test("a combo with an old prefix in its name stays reachable from other combos", async () => {
  const db = freshDb();
  const insert = db.prepare(
    "INSERT INTO combos (id, name, data, created_at, updated_at) VALUES (?, ?, ?, 'x', 'x')"
  );
  const names = ["bcp/fast", OLD];
  for (const name of names) {
    insert.run(name, name, JSON.stringify({ name, models: [{ model: "openai/gpt-5.5" }] }));
  }
  const steps = names.map((comboName) => ({ kind: "combo-ref", comboName, weight: 1 }));
  const models = [...steps, "bcp/fast", { model: "bcp/glm-5.4", providerId: OLD }];
  insert.run("outer", "outer", JSON.stringify({ name: "outer", models }));
  setKeyValue(db, "modelAliases", "quick", "bcp/fast");
  setKeyValue(db, "settings", "activeCombo", OLD);
  db.exec(SQL);

  const outer = (await getComboByName("outer")) as { models: Array<Record<string, unknown>> };
  assert.deepEqual(
    outer.models.map(({ kind, comboName, providerId }) => [kind, comboName ?? providerId]),
    [
      ["combo-ref", "bcp/fast"],
      ["combo-ref", OLD],
      ["combo-ref", "bcp/fast"],
      ["model", NEW],
    ]
  );
  assert.equal(keyValue(db, "modelAliases", "quick"), "bcp/fast");
  assert.equal(keyValue(db, "settings", "activeCombo"), OLD);
});

test("damaged rows do not stop the migration", () => {
  const db = freshDb();
  addConnection(db, "old", OLD);
  addConnection(db, "new", NEW);
  setKeyValue(db, "customModels", NEW, ["bare", { id: "a" }]);
  setKeyValue(db, "customModels", OLD, ["other", { id: "b" }]);
  setKeyValue(db, "modelCompatOverrides", OLD, ["other", { id: "b" }]);
  // Earlier versions saved a list of models here.
  setKeyValue(db, "modelHealthAutoHidden", OLD, ["glm-5.2"]);
  db.prepare(
    "INSERT INTO key_value (namespace, key, value) VALUES ('providerAliases', ?, 'not json')"
  ).run(OLD);
  db.exec("PRAGMA foreign_keys = OFF");
  assign(db, "deleted-proxy", "provider", OLD);
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(SQL);
  assert.deepEqual(keyValue(db, "customModels", NEW), ["bare", { id: "a" }, "other", { id: "b" }]);
  assert.deepEqual(keyValue(db, "modelCompatOverrides", NEW), ["other", { id: "b" }]);
  assert.deepEqual([...getHealthCheckHiddenModelIds(NEW)], ["glm-5.2"]);
  assert.deepEqual(all(db, "SELECT * FROM proxy_assignments"), []);
});

test("something is hidden for the merged provider only if each connected provider had it hidden", () => {
  const cases: Array<[string[], string[], boolean]> = [
    // [connected, blocked, blocked afterwards]
    [[OLD, NEW], [OLD], false],
    [[OLD, NEW], ["bcp"], false],
    [[OLD, NEW], [NEW], false],
    [[OLD, NEW], [OLD, NEW], true],
    [[OLD, NEW], ["bcp", "qct"], true],
    [[OLD], [OLD], true],
    [[OLD], [NEW], false],
    [[NEW], [NEW], true],
    [[NEW], [OLD], false],
  ];
  for (const [connected, blocked, hidden] of cases) {
    const db = freshDb();
    for (const provider of connected) addConnection(db, provider, provider);
    setKeyValue(db, "settings", "blockedProviders", ["auto", ...blocked]);
    const patterns = blocked.filter((name) => name === OLD || name === NEW);
    setKeyValue(db, "settings", "modelVisibilityDenylist", [
      "glm*",
      ...patterns.map((name) => `${name}/qwen*`),
    ]);
    db.exec(SQL);
    const label = `${connected.join("+")}: ${blocked.join("+")}`;
    assert.deepEqual(
      keyValue(db, "settings", "blockedProviders"),
      hidden ? ["auto", NEW] : ["auto"],
      label
    );
    if (patterns.length === blocked.length) {
      // A pattern is not lifted for connections that it applied to.
      const applied = hidden || (connected.includes(NEW) && blocked.includes(NEW));
      assert.deepEqual(
        keyValue(db, "settings", "modelVisibilityDenylist"),
        applied ? ["glm*", `${NEW}/qwen*`] : ["glm*"],
        label
      );
    }
  }

  for (const connected of [[OLD], [OLD, NEW]]) {
    const db = freshDb();
    for (const provider of connected) addConnection(db, provider, provider);
    const entry = {
      id: "qwen3.7-max",
      isHidden: true,
      hiddenModalities: { chat: true },
      noLog: true,
    };
    setKeyValue(db, "modelCompatOverrides", OLD, [entry]);
    setKeyValue(db, "settings", "quotaVisibility", { [OLD]: { hidden: ["week"] } });
    setKeyValue(db, "settings", "modelVisibilityAllowlist", [`${OLD}/qwen*`]);
    db.exec(SQL);
    const alone = connected.length === 1;
    assert.deepEqual(keyValue(db, "modelCompatOverrides", NEW), [
      alone ? entry : { id: "qwen3.7-max", noLog: true },
    ]);
    assert.deepEqual(
      keyValue(db, "settings", "quotaVisibility"),
      alone ? { [NEW]: { hidden: ["week"] } } : {}
    );
    assert.deepEqual(keyValue(db, "settings", "modelVisibilityAllowlist"), [`${NEW}/qwen*`]);
  }
});

test("content that one of the providers kept out of the call log stays out of it", () => {
  const db = freshDb();
  const perProtocol = (protocol: string, noLog: boolean) => ({
    compatByProtocol: { [protocol]: { noLog } },
  });
  setKeyValue(db, "modelCompatOverrides", OLD, [
    { id: "both", noLog: true },
    { id: "claude", ...perProtocol("claude", true) },
    { id: "responses", ...perProtocol("openai-responses", true) },
    { id: "logged", noLog: false },
  ]);
  setKeyValue(db, "modelCompatOverrides", NEW, [
    { id: "both", normalizeToolCallId: true, ...perProtocol("claude", false) },
    { id: "claude", normalizeToolCallId: true },
    { id: "responses", ...perProtocol("openai", false) },
    { id: "logged", normalizeToolCallId: true },
  ]);
  db.exec(SQL);
  const withheld = (id: string) =>
    ["openai", "openai-responses", "claude"].filter((protocol) =>
      modelsDb.getModelNoLog(NEW, id, protocol)
    );
  assert.deepEqual(withheld("both"), ["openai", "openai-responses", "claude"]);
  assert.deepEqual(withheld("claude"), ["claude"]);
  assert.deepEqual(withheld("responses"), ["openai-responses"]);
  assert.deepEqual(withheld("logged"), []);
  assert.deepEqual(keyValue(db, "modelCompatOverrides", NEW), [
    {
      id: "both",
      normalizeToolCallId: true,
      compatByProtocol: { claude: { noLog: true } },
      noLog: true,
    },
    { id: "claude", normalizeToolCallId: true, ...perProtocol("claude", true) },
    {
      id: "responses",
      compatByProtocol: { openai: { noLog: false }, "openai-responses": { noLog: true } },
    },
    { id: "logged", normalizeToolCallId: true },
  ]);
});

test("a model that was hidden under both providers stays hidden", () => {
  const db = freshDb();
  for (const provider of [OLD, NEW]) addConnection(db, provider, provider);
  setKeyValue(db, "settings", "modelVisibilityDenylist", [`${NEW}/*`, `${OLD}/glm-5.2`]);
  db.exec(SQL);
  assert.deepEqual(keyValue(db, "settings", "modelVisibilityDenylist"), [`${NEW}/*`]);
});

test("a key is issued under the limits of the merged provider, whichever name asks", () => {
  const db = freshDb();
  registeredKeys.setProviderKeyLimit(OLD, { dailyIssueLimit: 1 });
  db.exec(SQL);
  for (const name of ["bcp", OLD, "qct", NEW]) {
    assert.equal(registeredKeys.getProviderKeyLimit(name)?.dailyIssueLimit, 1, name);
  }
  registeredKeys.issueRegisteredKey({ name: "first", provider: OLD });
  for (const name of ["bcp", OLD, "qct", NEW]) {
    assert.equal(registeredKeys.checkQuota(name).allowed, false, name);
    assert.equal(registeredKeys.listRegisteredKeys({ provider: name }).length, 1, name);
  }
});

test("the limits for issuing keys are the lower ones, with the keys of both providers", () => {
  const hour = new Date().toISOString().slice(0, 13);
  const day = hour.slice(0, 10);
  const limitsDb = (rows: Array<Array<string | number | null>>) => {
    const db = freshDb();
    const insert = db.prepare(
      "INSERT INTO provider_key_limits (provider, max_active_keys, daily_issue_limit, " +
        "hourly_issue_limit, daily_issued, hourly_issued, last_reset_day, last_reset_hour) " +
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const row of rows) insert.run(...row);
    db.exec(SQL);
    const merged = all(db, "SELECT * FROM provider_key_limits");
    assert.deepEqual(
      merged.map(({ provider }) => provider),
      [NEW]
    );
    return merged[0];
  };

  // Issuing a key creates a row without any limit.
  const exhausted = limitsDb([
    [NEW, null, null, null, 1, 1, day, hour],
    [OLD, null, 5, null, 5, 0, day, hour],
  ]);
  assert.deepEqual([exhausted.daily_issue_limit, exhausted.daily_issued], [5, 6]);
  assert.equal(registeredKeys.checkQuota(NEW).allowed, false);

  const both = limitsDb([
    [NEW, 9, 20, 4, 2, 2, "2026-12-31", "2026-12-31T23"],
    [OLD, 7, 30, null, 3, 1, day, hour],
  ]);
  const { max_active_keys, daily_issue_limit, hourly_issue_limit } = both;
  assert.deepEqual([max_active_keys, daily_issue_limit, hourly_issue_limit], [7, 20, 4]);
  // Yesterday's keys do not count today.
  assert.deepEqual([both.daily_issued, both.hourly_issued, both.last_reset_day], [3, 1, day]);

  const only = limitsDb([[OLD, 7, null, null, 3, 1, day, hour]]);
  assert.deepEqual([only.max_active_keys, only.daily_issued], [7, 3]);
});

test("settings that name the old provider name the merged one, which keeps its own entries", () => {
  const db = freshDb();
  const rule = (status: number) => [{ status, scope: "model" }];
  const settings: Record<string, [unknown, unknown]> = {
    providerStrategies: [
      { [OLD]: { fallbackStrategy: "old" }, openai: {} },
      { [NEW]: { fallbackStrategy: "old" }, openai: {} },
    ],
    providerErrorRules: [{ [OLD]: rule(429), [NEW]: rule(500) }, { [NEW]: rule(500) }],
    providerErrorDefaults: [{ [OLD]: { cooldownMs: 60000 } }, { [NEW]: { cooldownMs: 60000 } }],
    providerOverrides: [{ [OLD]: { maxRetries: 1 } }, { [NEW]: { maxRetries: 1 } }],
    quotaVisibility: [{ [OLD]: { hidden: ["a"] } }, { [NEW]: { hidden: ["a"] } }],
    revokedCredentialFailover: [
      { mode: "none", providers: { [OLD]: "none", [NEW]: "any-account" } },
      { mode: "none", providers: { [NEW]: "any-account" } },
    ],
    systemTransforms: [{ providers: { [OLD]: { a: 1 } } }, { providers: { [NEW]: { a: 1 } } }],
    resilienceSettings: [
      {
        providerQuotaOverrides: { [OLD]: { rpm: 1 }, [NEW]: { rpm: 2 } },
        quotaPreflight: { providerWindowDefaults: { [OLD]: { week: 5 } } },
        preferredAccountFailover: {
          providerTimeoutsMs: { [OLD]: 1, [NEW]: 2 },
          modelTimeoutsMs: { [`${OLD}/glm-5.4`]: 3, "bcp/qwen4-max": 4 },
        },
      },
      {
        providerQuotaOverrides: { [NEW]: { rpm: 2 } },
        quotaPreflight: { providerWindowDefaults: { [NEW]: { week: 5 } } },
        preferredAccountFailover: {
          providerTimeoutsMs: { [NEW]: 2 },
          modelTimeoutsMs: { [`${NEW}/glm-5.4`]: 3, "qct/qwen4-max": 4 },
        },
      },
    ],
    quotaProviderOrder: [
      ["openai", OLD],
      ["openai", NEW],
    ],
    modelVisibilityDenylist: [[`${OLD}/glm*`], [`${NEW}/glm*`]],
    chaosModeConfig: [
      { providerOverrides: [{ providerId: OLD, modelId: "glm-5.4" }] },
      { providerOverrides: [{ providerId: NEW, modelId: "glm-5.4" }] },
    ],
    // A client may still send the old name.
    modelAliases: [{ "bcp/fast": "bcp/glm-5.4" }, { "bcp/fast": "bcp/glm-5.4" }],
    instanceName: ["bailian-coding-plan and bcp", "bailian-coding-plan and bcp"],
  };
  for (const [key, [saved]] of Object.entries(settings)) setKeyValue(db, "settings", key, saved);
  const tiers = (provider: string) =>
    JSON.stringify({ providerOverrides: [{ provider, tier: "cheap" }], freeProviders: [provider] });
  db.prepare("INSERT INTO tier_config (key, value) VALUES ('tier_config', ?)").run(tiers(OLD));
  db.exec(SQL);

  for (const [key, [, expected]] of Object.entries(settings)) {
    assert.deepEqual(keyValue(db, "settings", key), expected, key);
  }
  assert.equal(one(db, "SELECT value FROM tier_config").value, tiers(NEW));
});

test("rules, switches and marks that are saved per provider move with it", () => {
  const db = freshDb();
  setKeyValue(db, "interception_rules", OLD, { interceptSearch: true });
  setKeyValue(db, "provider_param_filters", OLD, { block: ["top_k"] });
  setKeyValue(db, "provider_param_filters", NEW, { block: ["seed"] });
  setKeyValue(db, "modelHealthAutoHidden", OLD, { "glm-5.2": "c1" });
  setKeyValue(db, "modelHealthAutoHidden", NEW, { "glm-5.4": "c2" });
  setKeyValue(db, "discoveryState", `${OLD}:c1`, { status: "healthy" });
  setKeyValue(db, "lkgp", "combo:model", { provider: OLD, connectionId: "c1" });
  const keyed = db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, 'on')");
  for (const key of [`provider:${OLD}`, `model:${OLD}/glm-5.4`, "model:bcp/glm-5.4"]) {
    keyed.run("ccDiscoveryAliases", key);
  }
  const seen = db.prepare(
    "INSERT INTO seen_models (provider, model_id, first_seen_at) VALUES (?, ?, 'x')"
  );
  seen.run(OLD, "glm-5.2");
  seen.run(OLD, "glm-5.4");
  seen.run(NEW, "glm-5.4");
  db.exec(SQL);

  assert.deepEqual(keyValue(db, "interception_rules", NEW), { interceptSearch: true });
  assert.deepEqual(keyValue(db, "provider_param_filters", NEW), { block: ["seed"] });
  assert.deepEqual(keyValue(db, "modelHealthAutoHidden", NEW), {
    "glm-5.4": "c2",
    "glm-5.2": "c1",
  });
  assert.deepEqual(keyValue(db, "discoveryState", `${NEW}:c1`), { status: "healthy" });
  assert.deepEqual(keyValue(db, "lkgp", "combo:model"), { provider: NEW, connectionId: "c1" });
  assert.deepEqual(
    all(db, "SELECT key FROM key_value WHERE namespace = 'ccDiscoveryAliases' ORDER BY key").map(
      ({ key }) => key
    ),
    ["model:qct/glm-5.4", `model:${NEW}/glm-5.4`, `provider:${NEW}`]
  );
  assert.deepEqual(
    all(db, "SELECT provider, model_id FROM seen_models ORDER BY model_id").map(
      (row) => `${row.provider}:${row.model_id}`
    ),
    [`${NEW}:glm-5.2`, `${NEW}:glm-5.4`]
  );
  assert.deepEqual(all(db, `SELECT key FROM key_value WHERE key LIKE '%${OLD}%'`), []);
});

test("a group rule covers the plan under each of its names", async () => {
  const db = freshDb();
  const allowed = await apiKeysDb.createApiKey("allowed", "machine-1234567890");
  const denied = await apiKeysDb.createApiKey("denied", "machine-1234567890");
  const scoped = await apiKeysDb.createApiKey("scoped", "machine-1234567890");
  const member = (key: { id: string }, name: string) => {
    const { id } = groups.createKeyGroup(name);
    groups.addKeyToGroup(key.id, id);
    return id;
  };
  groups.addGroupPermission(member(allowed, "allowed"), "bcp/*", "allow");
  const deny = member(denied, "denied");
  groups.addGroupPermission(deny, "*", "allow");
  groups.addGroupPermission(deny, "bcp/glm*", "deny");
  groups.addGroupPermission(member(scoped, "scoped"), "qwen3.8-max", "allow", OLD);
  db.exec(SQL);
  apiKeysDb.clearApiKeyCaches();

  const can = (key: string, model: string) => apiKeysDb.isModelAllowedForKey(key, model);
  for (const prefix of ["bcp", OLD, "qct", NEW]) {
    assert.equal(await can(allowed.key, `${prefix}/qwen3.8-max`), true, `allow ${prefix}`);
    assert.equal(await can(denied.key, `${prefix}/glm-5.4`), false, `deny ${prefix}`);
    assert.equal(await can(denied.key, `${prefix}/qwen3.8-max`), true, `not denied ${prefix}`);
    assert.equal(await can(scoped.key, `${prefix}/qwen3.8-max`), true, `scoped ${prefix}`);
    assert.equal(await can(scoped.key, `${prefix}/glm-5.4`), false, `scoped ${prefix}`);
  }
  for (const key of [allowed.key, scoped.key]) {
    assert.equal(await can(key, "qwc/qwen3.8-max"), false);
  }
});

test("the allowed and blocked models of an API key cover the merged provider", async () => {
  const db = freshDb();
  addConnection(db, "alibaba", OLD);
  const allowed = await apiKeysDb.createApiKey("allowed", "machine-1234567890");
  const blocked = await apiKeysDb.createApiKey("blocked", "machine-1234567890");
  await apiKeysDb.updateApiKeyPermissions(allowed.id, { allowedModels: ["bcp/*"] });
  await apiKeysDb.updateApiKeyPermissions(blocked.id, {
    blockedModels: [`${OLD}/qwen3.8-max`],
  });
  db.exec(SQL);

  const can = (key: string, model: string) => apiKeysDb.isModelAllowedForKey(key, model);
  for (const prefix of ["bcp", OLD, "qct", NEW]) {
    assert.equal(await can(allowed.key, `${prefix}/qwen3.8-max`), true, `allowed ${prefix}`);
    assert.equal(await can(blocked.key, `${prefix}/qwen3.8-max`), false, `blocked ${prefix}`);
    assert.equal(await can(blocked.key, `${prefix}/glm-5.2`), true, `not blocked ${prefix}`);
  }
  assert.equal(await can(allowed.key, "qwc/qwen3.8-max"), false);
});
