// Budget rule limits in the self-service status (GET /v1/me/status), for manual API keys and for
// Entra SSO users (whose requests the authz pipeline stamps as `sso_user`).
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import DatabaseSync from "better-sqlite3";
import { NextRequest } from "next/server";

type Period = "daily" | "weekly" | "monthly" | "total";
type Kind = "per_member" | "pooled";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-self-service-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = ["test", "secret-at-least-32-chars-long", "0123456789"].join("-");

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const groupsDb = await import("../../src/lib/db/apiKeyGroups.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const ssoDb = await import("../../src/lib/db/ssoIdentities.ts");
const windows = await import("../../src/lib/budget/windows.ts");
const planCache = await import("../../src/lib/budget/planCache.ts");
const budgetSelfService = await import("../../src/lib/budget/selfService.ts");
const { buildApiKeySelfServiceStatus } = await import("../../src/lib/usage/apiKeySelfService.ts");
const { SELF_USAGE_SCOPE } = await import("../../src/shared/constants/selfServiceScopes.ts");
const { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } =
  await import("../../src/server/authz/headers.ts");
const { classifyRoute } = await import("../../src/server/authz/classify.ts");
const pipeline = await import("../../src/server/authz/pipeline.ts");
const { authenticateSelfServiceRequest } = await import("../../src/server/selfService/auth.ts");
const statusRoute = await import("../../src/app/api/v1/me/status/route.ts");

type LimitEntry = import("../../src/lib/usage/apiKeySelfServiceLimits.ts").SelfServiceLimitEntry;

const store = counters.sqliteBudgetCounterStore;
const MACHINE = "budget-self-service-machine";
// A JWT-shaped bearer: what an Entra client sends. It is never an API key.
const ENTRA_LIKE_BEARER = "eyJhbGciOiJSUzI1NiJ9.eyJvaWQiOiJ4In0.c2lnbmF0dXJl";
let seq = 0;

const ORIGINAL_REQUIRE_API_KEY = process.env.REQUIRE_API_KEY;

test.beforeEach(() => {
  delete process.env.BUDGET_RULES_MODE;
  planCache.invalidateBudgetPlans();
  apiKeysDb.clearApiKeyCaches();
});

test.after(() => {
  delete process.env.BUDGET_RULES_MODE;
  delete process.env.QUOTA_SELF_PANEL;
  if (ORIGINAL_REQUIRE_API_KEY === undefined) delete process.env.REQUIRE_API_KEY;
  else process.env.REQUIRE_API_KEY = ORIGINAL_REQUIRE_API_KEY;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function newKey(scopes: string[] = [SELF_USAGE_SCOPE]) {
  const created = await apiKeysDb.createApiKey(`person-${++seq}`, MACHINE, scopes);
  return { id: created.id, key: created.key };
}

function newGroup(name: string, keyIds: string[]): string {
  const group = groupsDb.createKeyGroup(`${name}-${++seq}`);
  for (const keyId of keyIds) groupsDb.addKeyToGroup(keyId, group.id);
  return group.id;
}

function groupRule(groupId: string, period: Period, amountUsd: number, kind: Kind = "per_member") {
  return rules.upsertBudgetRule(
    { scopeType: "group", scopeId: groupId, kind, period, amountUsd },
    null
  );
}

function override(keyId: string, period: Period, amountUsd: number | null) {
  return rules.upsertBudgetRule(
    { scopeType: "key", scopeId: keyId, kind: "per_member", period, amountUsd },
    null
  );
}

function spend(subjectType: "key" | "group", subjectId: string, period: Period, usd: number) {
  store.set(
    { subjectType, subjectId, period, windowStart: windows.windowStartMs(period, Date.now()) },
    usd
  );
}

function groupName(groupId: string): string {
  const group = groupsDb.getKeyGroup(groupId);
  assert.ok(group, "group exists");
  return group.name;
}

async function statusFor(keyId: string, name = "person") {
  return buildApiKeySelfServiceStatus({
    id: keyId,
    name,
    scopes: [SELF_USAGE_SCOPE],
    allowedConnections: [],
  });
}

function budgetEntries(limits: LimitEntry[]): LimitEntry[] {
  return limits.filter((entry) => entry.source === "budget_rule");
}

const STANDARD_ENTRY_FIELDS = [
  "exceeded",
  "id",
  "label",
  "limit",
  "metric",
  "periodStartAt",
  "remaining",
  "resetAt",
  "scope",
  "source",
  "used",
  "utilization",
  "window",
];

// ---------------------------------------------------------------------------
// Limits shown in the status
// ---------------------------------------------------------------------------

test("status includes the personal allowance with used, remaining and resetAt", async () => {
  const person = await newKey();
  const groupId = newGroup("eng", [person.id]);
  groupRule(groupId, "monthly", 20);
  spend("key", person.id, "monthly", 5);

  const status = await statusFor(person.id);
  const allowance = status.limits.find((entry) => entry.id === "budget_rule:allowance:monthly");
  assert.ok(allowance, `allowance entry missing: ${JSON.stringify(status.limits)}`);

  const now = Date.now();
  assert.equal(allowance.source, "budget_rule");
  assert.equal(allowance.metric, "usd");
  assert.equal(allowance.window, "monthly");
  assert.deepEqual(allowance.scope, { type: "global", value: null });
  assert.equal(allowance.label, groupName(groupId));
  assert.equal(allowance.limit, 20);
  assert.equal(allowance.used, 5);
  assert.equal(allowance.remaining, 15);
  assert.equal(allowance.utilization, 0.25);
  assert.equal(allowance.exceeded, false);
  assert.equal(
    allowance.periodStartAt,
    new Date(windows.windowStartMs("monthly", now)).toISOString()
  );
  assert.equal(
    allowance.resetAt,
    new Date(windows.windowResetMs("monthly", now) as number).toISOString()
  );
});

test("a personal override is labelled personal allowance and reports exceeded at the cap", async () => {
  const person = await newKey();
  groupRule(newGroup("eng", [person.id]), "monthly", 20);
  override(person.id, "daily", 3);
  spend("key", person.id, "daily", 3);

  const entries = budgetEntries((await statusFor(person.id)).limits);
  // The override replaces the group allowance, exactly as the enforcer resolves it.
  assert.deepEqual(
    entries.map((entry) => entry.id),
    ["budget_rule:allowance:daily"]
  );
  assert.equal(entries[0].label, "personal allowance");
  assert.equal(entries[0].remaining, 0);
  assert.equal(entries[0].exceeded, true);
});

test("a total allowance has no reset time", async () => {
  const person = await newKey();
  override(person.id, "total", 50);
  spend("key", person.id, "total", 12.5);

  const [entry] = budgetSelfService.listBudgetRuleLimitEntries(person.id, Date.now());
  assert.equal(entry.id, "budget_rule:allowance:total");
  assert.equal(entry.window, "total");
  assert.equal(entry.resetAt, null);
  assert.equal(entry.periodStartAt, null);
  assert.equal(entry.used, 12.5);
  assert.equal(entry.remaining, 37.5);
});

test("status includes the pool entry without per-member data", async () => {
  const person = await newKey();
  const teammate = await newKey();
  const groupId = newGroup("pool", [person.id, teammate.id]);
  groupRule(groupId, "monthly", 100, "pooled");
  spend("group", groupId, "monthly", 40);
  spend("key", teammate.id, "monthly", 31.4159);

  const entries = budgetEntries((await statusFor(person.id)).limits);
  assert.equal(entries.length, 1, JSON.stringify(entries));
  const [pool] = entries;
  assert.equal(pool.id, `budget_rule:pool:${groupId}:monthly`);
  assert.equal(pool.label, groupName(groupId));
  assert.equal(pool.limit, 100);
  assert.equal(pool.used, 40);
  assert.equal(pool.remaining, 60);
  assert.equal(pool.exceeded, false);
  assert.deepEqual(Object.keys(pool).sort(), STANDARD_ENTRY_FIELDS);
  const raw = JSON.stringify(pool);
  assert.ok(!raw.includes(teammate.id), "no member id in the pool entry");
  assert.ok(!raw.includes("31.4159"), "no member spend in the pool entry");
});

test("exempt key has no allowance entry", async () => {
  const person = await newKey();
  const groupId = newGroup("eng", [person.id]);
  groupRule(groupId, "monthly", 20);
  groupRule(newGroup("pool", [person.id]), "weekly", 500, "pooled");
  override(person.id, "monthly", null);

  const entries = budgetEntries((await statusFor(person.id)).limits);
  assert.equal(
    entries.some((entry) => entry.id.startsWith("budget_rule:allowance:")),
    false,
    JSON.stringify(entries)
  );
  // Pools still bind an exempt person (the enforcer checks them), so they are still shown.
  assert.equal(entries.filter((entry) => entry.id.startsWith("budget_rule:pool:")).length, 1);
});

test("BUDGET_RULES_MODE=off hides budget_rule entries", async () => {
  const person = await newKey();
  groupRule(newGroup("eng", [person.id]), "monthly", 20);

  process.env.BUDGET_RULES_MODE = "off";
  assert.deepEqual(budgetEntries((await statusFor(person.id)).limits), []);

  process.env.BUDGET_RULES_MODE = "shadow";
  assert.equal(budgetEntries((await statusFor(person.id)).limits).length, 1);
});

test("budget_rule entries come after the other sources, and a failing read is omitted", async () => {
  const { buildSelfServiceLimits } = await import("../../src/lib/usage/apiKeySelfServiceLimits.ts");
  const budgetEntry = budgetSelfService.listBudgetRuleLimitEntries;
  const baseDeps = {
    now: () => Date.now(),
    checkBudget: () => ({}),
    getApiKeyUsageLimitStatus: async () => {
      throw new Error("not enabled");
    },
    listTokenLimits: () => [],
    getWindowUsage: () => 0,
    resetWindowIfElapsed: () => ({ periodStartAt: 0, nextResetAt: 0 }),
    getKeyQuotaStatus: () => ({
      enabled: true,
      limits: { tpmLimit: null, rpmLimit: 60, monthlyAmountUsd: null },
      counters: { tpmUsed: 0, rpmUsed: 1, monthlyAmountUsd: 0 },
      tpmExceeded: false,
      rpmExceeded: false,
      monthlyExceeded: false,
      windowResetAtIso: new Date(Date.now() + 60_000).toISOString(),
    }),
  };
  const person = await newKey();
  override(person.id, "weekly", 8);

  const limits = await buildSelfServiceLimits(
    { id: person.id },
    { ...baseDeps, listBudgetRuleLimits: (id: string, now: number) => budgetEntry(id, now) }
  );
  assert.deepEqual(
    limits.map((entry) => entry.id),
    ["key_quota:rpm", "budget_rule:allowance:weekly"]
  );

  const warn = console.warn;
  console.warn = () => {};
  try {
    const failing = await buildSelfServiceLimits(
      { id: person.id },
      {
        ...baseDeps,
        listBudgetRuleLimits: () => {
          throw new Error("db down");
        },
      }
    );
    assert.deepEqual(
      failing.map((entry) => entry.id),
      ["key_quota:rpm"]
    );
  } finally {
    console.warn = warn;
  }

  // Hand-built deps without the source keep their old output.
  const without = await buildSelfServiceLimits({ id: person.id }, baseDeps);
  assert.deepEqual(
    without.map((entry) => entry.id),
    ["key_quota:rpm"]
  );
});

test("a key without budget rules has no budget_rule entries", async () => {
  const person = await newKey();
  assert.deepEqual(budgetEntries((await statusFor(person.id)).limits), []);
});

// ---------------------------------------------------------------------------
// Who can read them: manual keys and SSO users
// ---------------------------------------------------------------------------

function statusRequest(headers: Record<string, string>): Request {
  return new Request("http://localhost/api/v1/me/status", { headers });
}

async function provisionSsoUser(oid: string) {
  const keyGroup = groupsDb.createKeyGroup(`sso-eng-${++seq}`);
  const secret = await ssoDb.provisionSsoIdentity({
    oid,
    tenantId: "tenant",
    upn: `${oid}@example.com`,
    displayName: oid,
    keyGroupIds: [keyGroup.id],
  });
  const identity = ssoDb.getSsoIdentity(oid);
  assert.ok(secret && identity, "SSO identity provisioned");
  return { secret, apiKeyId: identity.apiKeyId, groupId: keyGroup.id };
}

const ssoHeaders = (oid: string) => ({
  Authorization: `Bearer ${ENTRA_LIKE_BEARER}`,
  [AUTHZ_HEADER_AUTH_KIND]: "sso_user",
  [AUTHZ_HEADER_AUTH_ID]: oid,
});

test("shadow keys carry the self:usage scope", async () => {
  const { secret } = await provisionSsoUser(`oid-scope-${++seq}`);
  const metadata = await apiKeysDb.getApiKeyMetadata(secret, { bypassCache: true });
  assert.ok(metadata, "shadow key metadata");
  assert.ok(metadata.scopes.includes(SELF_USAGE_SCOPE), JSON.stringify(metadata.scopes));
});

test("the migration adds self:usage to existing shadow keys only", () => {
  const migrationsDir = path.join(repoRoot, "src/lib/db/migrations");
  const file = fs
    .readdirSync(migrationsDir)
    .find((name) => name.endsWith("_sso_shadow_key_self_usage_scope.sql"));
  assert.ok(file, "backfill migration exists");
  const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");

  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE api_keys (id TEXT PRIMARY KEY, scopes TEXT, source TEXT);
    INSERT INTO api_keys (id, scopes, source) VALUES
      ('sso-empty', '[]', 'sso'),
      ('sso-null', NULL, 'sso'),
      ('sso-has', '["self:usage"]', 'sso'),
      ('sso-other', '["custom:scope"]', 'sso'),
      ('manual-empty', '[]', 'manual');
  `);
  db.exec(sql);
  db.exec(sql);

  const rows = db.prepare("SELECT id, scopes FROM api_keys").all() as Array<{
    id: string;
    scopes: string | null;
  }>;
  const scopes = new Map(rows.map((row) => [row.id, row.scopes]));
  assert.deepEqual(JSON.parse(scopes.get("sso-empty") as string), [SELF_USAGE_SCOPE]);
  assert.deepEqual(JSON.parse(scopes.get("sso-null") as string), [SELF_USAGE_SCOPE]);
  assert.deepEqual(JSON.parse(scopes.get("sso-has") as string), [SELF_USAGE_SCOPE]);
  assert.deepEqual(JSON.parse(scopes.get("sso-other") as string), [
    "custom:scope",
    SELF_USAGE_SCOPE,
  ]);
  assert.equal(scopes.get("manual-empty"), "[]");
  db.close();
});

test("/v1/me/* is a client API route, so the SSO evaluation runs on it", () => {
  for (const pathname of ["/v1/me/status", "/api/v1/me/status", "/v1/me/usage"]) {
    assert.equal(classifyRoute(pathname, "GET").routeClass, "CLIENT_API", pathname);
  }
});

test("an sso_user request resolves the shadow key and gets its limits", async () => {
  const oid = `oid-status-${++seq}`;
  const { apiKeyId, groupId } = await provisionSsoUser(oid);
  groupRule(groupId, "weekly", 30);
  spend("key", apiKeyId, "weekly", 7.5);

  const response = await statusRoute.GET(statusRequest(ssoHeaders(oid)));
  assert.equal(response.status, 200);
  const raw = await response.text();
  const body = JSON.parse(raw) as { apiKey: { id: string }; limits: LimitEntry[] };
  assert.equal(body.apiKey.id, apiKeyId);
  const allowance = body.limits.find((entry) => entry.id === "budget_rule:allowance:weekly");
  assert.ok(allowance, raw);
  assert.equal(allowance.used, 7.5);
  assert.equal(allowance.remaining, 22.5);

  const secret = ssoDb.getSsoShadowSecret(oid);
  assert.ok(secret && !raw.includes(secret), "the shadow key secret never reaches the response");
});

test("an sso_user whose shadow key is deactivated gets 401, never a fallback credential", async () => {
  const oid = `oid-revoked-${++seq}`;
  const { apiKeyId } = await provisionSsoUser(oid);
  ssoDb.setSsoKeyActive(apiKeyId, false);

  const response = await statusRoute.GET(statusRequest(ssoHeaders(oid)));
  assert.equal(response.status, 401);
});

test("a manual key behaves as before", async () => {
  const person = await newKey();
  groupRule(newGroup("eng", [person.id]), "daily", 4);

  for (const headers of [{ Authorization: `Bearer ${person.key}` }, { "x-api-key": person.key }]) {
    const response = await statusRoute.GET(statusRequest(headers));
    assert.equal(response.status, 200);
    const body = (await response.json()) as { apiKey: { id: string }; limits: LimitEntry[] };
    assert.equal(body.apiKey.id, person.id);
    assert.ok(body.limits.some((entry) => entry.id === "budget_rule:allowance:daily"));
  }
});

test("a key without the self:usage scope still gets 403", async () => {
  const person = await newKey([]);
  const response = await statusRoute.GET(statusRequest({ Authorization: `Bearer ${person.key}` }));
  assert.equal(response.status, 403);

  process.env.QUOTA_SELF_PANEL = "true";
  const auth = await authenticateSelfServiceRequest(
    statusRequest({ Authorization: `Bearer ${person.key}` })
  );
  assert.equal(auth.ok ? 200 : auth.response.status, 403);
});

test("the self-service gate maps an sso_user request onto the shadow key only", async () => {
  process.env.QUOTA_SELF_PANEL = "true";
  const oid = `oid-gate-${++seq}`;
  const { apiKeyId, secret } = await provisionSsoUser(oid);
  const tried: string[] = [];
  const auth = await authenticateSelfServiceRequest(statusRequest(ssoHeaders(oid)), {
    validateApiKey: async (candidate: string) => {
      tried.push(candidate);
      return apiKeysDb.validateApiKey(candidate, { bypassCache: true });
    },
    getApiKeyMetadata: apiKeysDb.getApiKeyMetadata,
  });
  assert.equal(auth.ok, true);
  assert.equal(auth.key?.id, apiKeyId);
  assert.deepEqual(tried, [secret], "only the shadow key is tried, never the bearer JWT");
});

// ---------------------------------------------------------------------------
// Forged identity headers from an external client
// ---------------------------------------------------------------------------

async function forwardedHeaders(request: NextRequest): Promise<Headers> {
  const response = await pipeline.runAuthzPipeline(request, { enforce: true });
  assert.equal(response.headers.get("x-middleware-next"), "1", `blocked: ${response.status}`);
  const forwarded = new Headers();
  for (const [name, value] of response.headers) {
    if (name.startsWith("x-middleware-request-")) {
      forwarded.set(name.slice("x-middleware-request-".length), value);
    }
  }
  return forwarded;
}

test("forged sso_user headers cannot read another person's limits", async () => {
  process.env.REQUIRE_API_KEY = "true";
  (globalThis as Record<string, unknown>).__omnirouteShutdown = {
    init: false,
    shuttingDown: false,
    activeRequests: 0,
  };
  const victimOid = `oid-victim-${++seq}`;
  const victim = await provisionSsoUser(victimOid);
  groupRule(victim.groupId, "monthly", 999);
  const attacker = await newKey();

  // The attacker's own valid key plus forged identity headers naming the victim.
  const forwarded = await forwardedHeaders(
    new NextRequest("http://localhost/v1/me/status", {
      headers: {
        Authorization: `Bearer ${attacker.key}`,
        [AUTHZ_HEADER_AUTH_KIND]: "sso_user",
        [AUTHZ_HEADER_AUTH_ID]: victimOid,
      },
    })
  );
  assert.equal(forwarded.get(AUTHZ_HEADER_AUTH_KIND), "client_api_key");
  assert.notEqual(forwarded.get(AUTHZ_HEADER_AUTH_ID), victimOid);

  const response = await statusRoute.GET(statusRequest(Object.fromEntries(forwarded)));
  assert.equal(response.status, 200);
  const body = (await response.json()) as { apiKey: { id: string }; limits: LimitEntry[] };
  assert.equal(body.apiKey.id, attacker.id);
  assert.notEqual(body.apiKey.id, victim.apiKeyId);

  // Forged headers and no credential at all: refused before the route runs.
  const anonymous = await pipeline.runAuthzPipeline(
    new NextRequest("http://localhost/v1/me/status", {
      headers: { [AUTHZ_HEADER_AUTH_KIND]: "sso_user", [AUTHZ_HEADER_AUTH_ID]: victimOid },
    }),
    { enforce: true }
  );
  assert.equal(anonymous.status, 401);

  // Keyless installs serve the same request as anonymous; the route still finds no credential.
  process.env.REQUIRE_API_KEY = "false";
  const keyless = await forwardedHeaders(
    new NextRequest("http://localhost/v1/me/status", {
      headers: { [AUTHZ_HEADER_AUTH_KIND]: "sso_user", [AUTHZ_HEADER_AUTH_ID]: victimOid },
    })
  );
  assert.equal(keyless.get(AUTHZ_HEADER_AUTH_KIND), "anonymous");
  const keylessResponse = await statusRoute.GET(statusRequest(Object.fromEntries(keyless)));
  assert.equal(keylessResponse.status, 401);
});
