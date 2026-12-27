/**
 * Requests that the native pipeline serves even with the Bifrost sidecar configured: with an
 * operator hook or plugin active, with logging off, or from a key with a rule on accounts,
 * outbound proxy, sessions, spend or tokens.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const directory = mkdtempSync(join(tmpdir(), "bifrost-native-only-rules-"));
process.env.DATA_DIR = directory;
process.env.API_KEY_SECRET = "bifrost-native-only-rules-fixture-only";

const SIDECAR = "http://127.0.0.1:8080";
const { gateBifrostFastPath } =
  await import("../../../../src/shared/services/bifrost/bifrostFastPathGate.ts");
const { resetBifrostCooldowns } =
  await import("../../../../src/shared/services/bifrost/bifrostRouting.ts");
const { enforceApiKeyPolicy } = await import("../../../../src/shared/utils/apiKeyPolicy.ts");
const keys = await import("../../../../src/lib/db/apiKeys.ts");
const core = await import("../../../../src/lib/db/core.ts");
const { upsertKeyQuotaLimits } = await import("../../../../src/lib/db/keyQuota.ts");
const { upsertTokenLimit } = await import("../../../../src/lib/db/tokenLimits.ts");
const { upsertBudgetRule } = await import("../../../../src/lib/db/budgetRules.ts");
const { addKeyToGroup, createKeyGroup } = await import("../../../../src/lib/db/apiKeyGroups.ts");
const teams = await import("../../../../src/lib/db/teams.ts");
const { createMiddlewareHook, deleteMiddlewareHook } =
  await import("../../../../src/lib/db/middleware.ts");
const registry = await import("../../../../src/lib/middleware/registry.ts");
const plugins = await import("../../../../src/lib/plugins/hooks.ts");
const pluginDb = await import("../../../../src/lib/db/plugins.ts");
const { setBudget } = await import("../../../../src/domain/costRules.ts");
const chat = await import("../../../../src/app/api/v1/chat/completions/handler.ts");
const messages = await import("../../../../src/app/api/v1/messages/handler.ts");

type HookConfig = Parameters<typeof createMiddlewareHook>[0];
type Permissions = Parameters<typeof keys.updateApiKeyPermissions>[1];
type PluginStatus = Parameters<typeof pluginDb.insertPlugin>[0]["status"];

const originalFetch = globalThis.fetch;
const NATIVE = { status: null, allow: false };
const SIDECAR_SERVES = { status: null, allow: true };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  registry.clearAllHooks();
  plugins.resetHooks();
  for (const name of ["BUDGET_RULES_MODE", "BIFROST_BASE_URL", "OMNIROUTE_RELAY_BACKEND"])
    delete process.env[name];
});
test.after(() => {
  core.resetDbInstance();
  rmSync(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function createKey(permissions?: Permissions) {
  const created = await keys.createApiKey("sidecar-rules", "fixture-machine");
  if (permissions) await keys.updateApiKeyPermissions(created.id, permissions);
  return created;
}

function chatRequest(key: string | null, headers: Record<string, string> = {}) {
  return new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: key ? { ...headers, authorization: `Bearer ${key}` } : headers,
  });
}

async function gate(key: string | null, headers?: Record<string, string>) {
  const result = await gateBifrostFastPath(chatRequest(key, headers), {
    model: "openai/gpt-4o-mini",
    messages: [],
  });
  return { status: result.rejection?.status ?? null, allow: result.allow };
}

function hook(overrides: Partial<HookConfig> = {}): HookConfig {
  const now = new Date().toISOString();
  return {
    name: "operator-hook",
    description: "",
    priority: 200,
    scope: { type: "global" },
    enabled: true,
    code: "return {};",
    createdAt: now,
    updatedAt: now,
    runCount: 0,
    ...overrides,
  };
}

// ── Key rules ────────────────────────────────────────────────────────────────

const RULES_ON_THE_KEY: Record<string, Permissions> = {
  "allowed accounts": { allowedConnections: ["account-a"] },
  "preferred accounts": { preferredConnections: ["account-a"] },
  "exclusive account lease": { scopes: ["lease:exclusive"], allowedConnections: ["account-a"] },
  "outbound proxy of the key": { proxyId: "proxy-a" },
  "quota pools": { allowedQuotas: ["pool-a"] },
  "no log": { noLog: true },
  "simultaneous sessions": { maxSessions: 1 },
  "dollar usage limit": { usageLimitEnabled: true, dailyUsageLimitUsd: 5 },
};
for (const [name, permissions] of Object.entries(RULES_ON_THE_KEY)) {
  test(`${name}: the key stays on the native pipeline`, async () => {
    assert.deepEqual(await gate((await createKey(permissions)).key), NATIVE);
  });
}

const RULES_IN_OTHER_TABLES: Record<string, (keyId: string) => void> = {
  "daily budget": (id) => setBudget(id, { dailyLimitUsd: 5 }),
  "weekly budget": (id) => setBudget(id, { weeklyLimitUsd: 5 }),
  "monthly budget": (id) => setBudget(id, { monthlyLimitUsd: 5 }),
  "token limit": (id) =>
    void upsertTokenLimit({ apiKeyId: id, scopeType: "global", tokenLimit: 100 }),
  "requests per minute of the key quota": (id) => void upsertKeyQuotaLimits(id, { rpmLimit: 1 }),
  "tokens per minute of the key quota": (id) => void upsertKeyQuotaLimits(id, { tpmLimit: 100 }),
  "monthly amount of the key quota": (id) => void upsertKeyQuotaLimits(id, { monthlyAmountUsd: 5 }),
  "budget rule": (id) =>
    void upsertBudgetRule(
      { scopeType: "key", scopeId: id, kind: "per_member", period: "monthly", amountUsd: 5 },
      null
    ),
  "shared budget of the key's group": (id) => {
    const group = createKeyGroup(`group ${id}`);
    addKeyToGroup(id, group.id);
    upsertBudgetRule(
      { scopeType: "group", scopeId: group.id, kind: "pooled", period: "monthly", amountUsd: 5 },
      null
    );
  },
  "team budget": (id) => {
    const team = teams.createTeam({
      name: `team ${id}`,
      maxBudgetUsd: 5,
      budgetDuration: "30d",
    });
    teams.assignApiKeyBillingTeam(id, team.id);
  },
};
for (const [name, configure] of Object.entries(RULES_IN_OTHER_TABLES)) {
  test(`${name}: the key stays on the native pipeline`, async () => {
    const created = await createKey();
    assert.deepEqual(await gate(created.key), SIDECAR_SERVES, "without the rule");
    configure(created.id);
    assert.deepEqual(await gate(created.key), NATIVE, "with the rule");
  });
}

const NOTHING_TO_APPLY: Record<string, (keyId: string) => unknown> = {
  "a dollar limit that is switched off": (id) =>
    keys.updateApiKeyPermissions(id, { usageLimitEnabled: false, dailyUsageLimitUsd: 5 }),
  "a budget of zero": (id) => setBudget(id, { dailyLimitUsd: 0 }),
  "a token limit that is switched off": (id) =>
    upsertTokenLimit({ apiKeyId: id, scopeType: "global", tokenLimit: 100, enabled: false }),
  "a team without a budget": (id) =>
    teams.assignApiKeyBillingTeam(id, teams.createTeam({ name: `no budget ${id}` }).id),
  "a budget rule while budget rules are off": (id) => {
    process.env.BUDGET_RULES_MODE = "off";
    upsertBudgetRule(
      { scopeType: "key", scopeId: id, kind: "per_member", period: "monthly", amountUsd: 5 },
      null
    );
  },
};
for (const [name, configure] of Object.entries(NOTHING_TO_APPLY)) {
  test(`${name}: the key may use the sidecar`, async () => {
    const created = await createKey();
    await configure(created.id);
    assert.deepEqual(await gate(created.key), SIDECAR_SERVES);
  });
}

test("the request limit of the key still applies before the sidecar", async () => {
  const created = await createKey({ maxRequestsPerMinute: 1 });
  assert.deepEqual(await gate(created.key), SIDECAR_SERVES);
  assert.deepEqual(await gate(created.key), { status: 429, allow: false });
});

test("a request left to the native pipeline is not counted by the gate", async () => {
  const created = await createKey({ maxRequestsPerMinute: 1, maxSessions: 1 });
  assert.deepEqual(await gate(created.key), NATIVE);
  assert.deepEqual(await gate(created.key), NATIVE);
  const native = await enforceApiKeyPolicy(chatRequest(created.key), "openai/gpt-4o-mini");
  assert.equal(native.rejection, null);
});

test("a rule that cannot be read leaves the request to the native pipeline", async () => {
  const created = await createKey();
  const db = core.getDbInstance();
  db.exec("ALTER TABLE api_key_quota_limits RENAME TO api_key_quota_limits_away");
  try {
    assert.deepEqual(await gate(created.key), NATIVE);
  } finally {
    db.exec("ALTER TABLE api_key_quota_limits_away RENAME TO api_key_quota_limits");
  }
  assert.deepEqual(await gate(created.key), SIDECAR_SERVES);
});

// ── Operator hooks and plugins ───────────────────────────────────────────────

test("a saved hook keeps every request on the native pipeline, before the first one ran", async () => {
  createMiddlewareHook(hook());
  try {
    assert.deepEqual(await gate(null), NATIVE, "without a key");
    assert.deepEqual(await gate((await createKey()).key), NATIVE, "with a key");
  } finally {
    deleteMiddlewareHook("operator-hook");
  }
});

test("a hook that would not run does not keep requests off the sidecar", async () => {
  registry.registerHook(hook({ name: "switched-off", enabled: false }));
  registry.registerHook(hook({ name: "combo", scope: { type: "combo", comboId: "combo-a" } }));
  registry.registerHook(
    hook({ name: "paused", disabledUntil: new Date(Date.now() + 60_000).toISOString() })
  );
  assert.deepEqual(await gate(null), SIDECAR_SERVES);
});

/** Runs `check` with a plugin saved in the database and not loaded, as after a restart. */
async function withSavedPlugin(status: PluginStatus, check: () => Promise<void>) {
  const [id, version, main] = ["operator-plugin", "1.0.0", "index.js"];
  pluginDb.insertPlugin({
    id,
    name: id,
    version,
    main,
    status,
    manifest: {},
    pluginDir: directory,
  });
  try {
    await check();
  } finally {
    pluginDb.deletePlugin(id);
  }
}

test("an active plugin keeps every request on the native pipeline, before it is loaded", () =>
  withSavedPlugin("active", async () => {
    assert.deepEqual(plugins.getActiveEvents(), []);
    assert.deepEqual(await gate(null), NATIVE, "without a key");
    assert.deepEqual(await gate((await createKey()).key), NATIVE, "with a key");
  }));

for (const status of ["installed", "inactive", "error"] as const) {
  test(`a plugin whose status is ${status} does not keep requests off the sidecar`, () =>
    withSavedPlugin(status, async () => {
      assert.deepEqual(await gate(null), SIDECAR_SERVES);
    }));
}

test("a loaded plugin keeps requests on the native pipeline", async () => {
  plugins.registerHook("onResponse", "operator-plugin", () => {});
  assert.deepEqual(await gate(null), NATIVE);
});

// ── Logging ──────────────────────────────────────────────────────────────────

test("a request that asks for no log stays on the native pipeline", async () => {
  const { key } = await createKey();
  for (const caller of [null, key]) {
    assert.deepEqual(await gate(caller, { "x-omniroute-no-log": "true" }), NATIVE);
    assert.deepEqual(await gate(caller, { "x-omniroute-no-log": "false" }), SIDECAR_SERVES);
  }
});

// ── Routes ───────────────────────────────────────────────────────────────────

const ROUTES = { "/v1/chat/completions": chat.POST, "/v1/messages": messages.POST };
for (const [path, post] of Object.entries(ROUTES)) {
  test(`${path}: only the key without a limit reaches the sidecar`, async () => {
    resetBifrostCooldowns();
    process.env.BIFROST_BASE_URL = SIDECAR;
    process.env.OMNIROUTE_RELAY_BACKEND = "bifrost";
    let sidecarCalls = 0;
    globalThis.fetch = async (url) => {
      if (String(url).startsWith(SIDECAR)) sidecarCalls++;
      return new Response("data: [DONE]\n\n", {
        headers: { "content-type": "text/event-stream" },
      });
    };
    const send = async (key: string) => {
      sidecarCalls = 0;
      const response = await (post as (request: Request, context: unknown) => Promise<Response>)(
        new Request("http://localhost" + path, {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: "openai/gpt-4o-mini",
            max_tokens: 16,
            stream: true,
            messages: [{ role: "user", content: "hello" }],
          }),
        }),
        {}
      );
      await response.text();
      return { sidecarCalls, fallback: response.headers.get("X-Routing-Fallback") };
    };

    assert.deepEqual(await send((await createKey()).key), { sidecarCalls: 1, fallback: null });
    const limited = await createKey({ usageLimitEnabled: true, dailyUsageLimitUsd: 5 });
    assert.deepEqual(await send(limited.key), {
      sidecarCalls: 0,
      fallback: "bifrost-ineligible",
    });
  });
}
