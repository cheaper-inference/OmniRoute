/**
 * #23884: an active key group rule `allow combo/<name>` lets an OIDC user run that stored
 * combo's targets only through the combo; explicit denies and key limits still win, and a
 * combo whose every target the group refuses answers 403 without Retry-After.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-oidc-combo-grant-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_DATA_DIR, "plugins");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.REQUIRE_API_KEY = "true";
process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "oidc-group-combo-grant";
process.env.STORAGE_ENCRYPTION_KEY = ["synthetic", "oidc", "combo", "grant", "0001"].join("-");
delete process.env.JWT_SECRET;
delete process.env.QUOTA_STORE_DRIVER;
delete process.env.QUOTA_STORE_REDIS_URL;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const groupsDb = await import("../../src/lib/db/apiKeyGroups.ts");
const ssoDb = await import("../../src/lib/db/ssoIdentities.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const mappingsDb = await import("../../src/lib/db/modelComboMappings.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const nodesDb = await import("../../src/lib/db/providers/nodes.ts");
const aliasesDb = await import("../../src/lib/db/models/aliases.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const proxyLogger = await import("../../src/lib/proxyLogger.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { comboTargetPassesKeyModelPolicy } =
  await import("../../src/sse/handlers/chat/comboTargetKeyPolicy.ts");
const { createResolvedModelGate } =
  await import("../../src/sse/handlers/chat/resolvedModelPolicy.ts");
const { createComboTargetKeyGate, createOidcComboTargetGate } =
  await import("../../src/sse/services/keyConnectionScope.ts");
const embeddingsRoute = await import("../../src/app/api/v1/embeddings/route.ts");
const rerankRoute = await import("../../src/app/api/v1/rerank/route.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { AUTHZ_HEADER_AUTH_KIND, AUTHZ_HEADER_AUTH_ID } =
  await import("../../src/server/authz/headers.ts");

const OID = "oidc:test-issuer:alice";
const NODE = "openai-compatible-chat-0a0a0a0a-0000-4000-8000-0000000023a8";
const ALPHA = "mock/alpha";
const BETA = "mock/beta";
const SMART = "mock/smart";

type Rule = [pattern: string, access: "allow" | "deny", provider?: string];

const upstreamModels: string[] = [];
const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    const model = String(JSON.parse(raw).model);
    upstreamModels.push(model);
    res.setHeader("content-type", "application/json");
    res.setHeader("connection", "close");
    const usage = { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
    if (req.url?.endsWith("/embeddings")) {
      res.end(
        JSON.stringify({
          object: "list",
          model,
          data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
          usage,
        })
      );
      return;
    }
    res.end(
      JSON.stringify({
        id: "chatcmpl-oidc-combo",
        object: "chat.completion",
        created: 1,
        model,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `ok ${model}` },
            finish_reason: "stop",
          },
        ],
        usage,
      })
    );
  });
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
const baseUrl = `http://127.0.0.1:${(server.address() as { port: number }).port}/v1`;

function resetStorage() {
  proxyLogger.flushProxyLogsSync();
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(path.join(TEST_DATA_DIR, "plugins"), { recursive: true });
  upstreamModels.length = 0;
}

test.after(() => {
  server.close();
  resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seed(rules: Rule[], perms?: Record<string, unknown>, secondGroup?: Rule[]) {
  resetStorage();
  await nodesDb.createProviderNode({
    id: NODE,
    type: "openai-compatible",
    name: "oidc combo mock",
    prefix: "mock",
    apiType: "chat",
    baseUrl,
  });
  await providersDb.createProviderConnection({
    provider: NODE,
    authType: "apikey",
    name: "mock",
    apiKey: "sk-mock-upstream",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { prefix: "mock", baseUrl },
  });
  await combo("team", [ALPHA, BETA]);
  const group = groupsDb.createKeyGroup("staff");
  for (const rule of rules) groupsDb.addGroupPermission(group.id, ...rule);
  const keyGroupIds = [group.id];
  if (secondGroup) {
    const second = groupsDb.createKeyGroup("contractors");
    for (const rule of secondGroup) groupsDb.addGroupPermission(second.id, ...rule);
    keyGroupIds.push(second.id);
  }
  const secret = await ssoDb.provisionSsoIdentity({
    oid: OID,
    tenantId: "test-issuer",
    upn: "alice",
    displayName: "Alice",
    keyGroupIds,
  });
  assert.ok(secret, "shadow key provisioned");
  const keyId = ssoDb.getSsoIdentity(OID)!.apiKeyId;
  if (perms) await apiKeysDb.updateApiKeyPermissions(keyId, perms);
  const apiKeyInfo = { ...(await apiKeysDb.getApiKeyMetadata(secret))!, id: keyId };
  return { groupId: group.id, secondGroupId: keyGroupIds[1], keyId, secret, apiKeyInfo };
}

function combo(name: string, models: unknown[], strategy = "priority", extra = {}) {
  return combosDb.createCombo({
    name,
    strategy,
    models,
    config: { maxRetries: 0, retryDelayMs: 0, ...extra },
  });
}

function alphaPassesIn(
  key: Awaited<ReturnType<typeof seed>>,
  requestedModelStr: string,
  record: unknown
) {
  return comboTargetPassesKeyModelPolicy({
    apiKey: key.secret,
    apiKeyInfo: key.apiKeyInfo,
    requestedModelStr,
    executedCombo: record ? { combo: record } : null,
    targetModelStr: ALPHA,
    isModelAllowedForKey: apiKeysDb.isModelAllowedForKey,
  });
}

function oidcRequest(route: string, body: Record<string, unknown>) {
  return new Request(`http://localhost/v1/${route}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer opaque-oidc-token",
      [AUTHZ_HEADER_AUTH_KIND]: "sso_user",
      [AUTHZ_HEADER_AUTH_ID]: OID,
    },
    body: JSON.stringify(body),
  });
}

async function read(response: Response) {
  const text = await response.text();
  return { status: response.status, text, retryAfter: response.headers.get("retry-after") };
}

async function chat(model: string, extra: Record<string, unknown> = {}) {
  upstreamModels.length = 0;
  const messages = [{ role: "user", content: "hi" }];
  const answer = await read(
    await handleChat(oidcRequest("chat/completions", { model, stream: false, messages, ...extra }))
  );
  return { ...answer, sent: [...upstreamModels] };
}

function assertRefused(answer: Awaited<ReturnType<typeof chat>>, name: string, label = name) {
  assert.equal(answer.status, 403, `${label}: ${answer.text}`);
  assert.equal(answer.retryAfter, null, `${label}: no retry time`);
  assert.deepEqual(answer.sent, [], `${label}: nothing dispatched`);
  assert.match(answer.text, new RegExp(`No target of combo \\\\"${name}\\\\" is allowed`), label);
  assert.doesNotMatch(
    answer.text,
    name === "alpha"
      ? /beta|reset after|ALL_TARGETS_SKIPPED/
      : /alpha|beta|reset after|ALL_TARGETS_SKIPPED/,
    label
  );
}

// ── Rule matching & combo grant ─────────────────────────────────────────────

test("only an exact un-denied allow combo/<name> rule without provider names a combo", async () => {
  const cases: Array<[string, Rule[], boolean]> = [
    ["exact", [["combo/team", "allow"]], true],
    ["other combo", [["combo/other", "allow"]], false],
    ["wildcard *", [["*", "allow"]], false],
    ["combo/*", [["combo/*", "allow"]], false],
    ["partial wildcard", [["combo/te*", "allow"]], false],
    ["bare name", [["team", "allow"]], false],
    ["provider-scoped", [["combo/team", "allow", "mock"]], false],
    ["wrong case", [["combo/Team", "allow"]], false],
    ["deny exact", [["combo/team", "allow"], ["combo/team", "deny"]], false], // prettier-ignore
    ["deny combo/*", [["combo/team", "allow"], ["combo/*", "deny"]], false], // prettier-ignore
    ["deny *", [["combo/team", "allow"], ["*", "deny"]], false], // prettier-ignore
  ];
  for (const [label, rules, named] of cases) {
    const { keyId } = await seed(rules);
    assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "team"), named, label);
  }
  const { keyId } = await seed([["combo/*", "allow"]]);
  assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "*"), false);
  assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, ""), false);
});

test("granted combo answers while direct requests, non-exact rules and /v1/models stay scoped", async () => {
  const { secret } = await seed([["combo/team", "allow"]]);
  for (const name of ["team", "combo/team"]) {
    const answer = await chat(name);
    assert.equal(answer.status, 200, `${name}: ${answer.text}`);
    assert.deepEqual(answer.sent, ["alpha"], name);
  }
  for (const model of [ALPHA, BETA, `${NODE}/alpha`]) {
    const direct = await chat(model);
    assert.equal(direct.status, 403, model);
    assert.deepEqual(direct.sent, [], model);
  }
  const list = await getUnifiedModelsResponse(
    new Request("http://localhost/v1/models", { headers: { Authorization: `Bearer ${secret}` } })
  );
  const ids = ((await list.json()) as { data: Array<{ id: string }> }).data.map((m) => m.id);
  assert.ok(ids.some((id) => id === "team" || id === "combo/team"));
  assert.deepEqual(
    ids.filter((id) => /(^|\/)(alpha|beta)$/.test(id)),
    []
  );

  for (const rule of [
    ["combo/*", "allow"],
    ["team", "allow"],
    ["combo/te*", "allow"],
    ["combo/team", "allow", "mock"],
  ] as Rule[]) {
    await seed([rule]);
    assertRefused(await chat("team"), "team", JSON.stringify(rule));
  }

  // Unnamed combo keeps per-target group allow checks.
  await seed([
    ["combo/other", "allow"],
    [BETA, "allow"],
  ]);
  assert.deepEqual((await chat("team")).sent, ["beta"]);
});

test("group denies (including aliases, node forms and other groups) and key limits win", async () => {
  const denies: Rule[] = [
    [ALPHA, "deny"],
    [`${NODE}/alpha`, "deny"],
    ["alpha", "deny", NODE],
    ["mock/al*", "deny"],
  ];
  for (const deny of denies) {
    const { groupId } = await seed([["combo/team", "allow"], deny]);
    await combo("by-node", [`${NODE}/alpha`]);
    await aliasesDb.setModelAlias("shortcut", ALPHA);
    await combo("by-alias", ["shortcut", BETA]);
    groupsDb.addGroupPermission(groupId, "combo/by-node", "allow");
    groupsDb.addGroupPermission(groupId, "combo/by-alias", "allow");
    const label = JSON.stringify(deny);
    assert.deepEqual((await chat("team")).sent, ["beta"], label);
    assert.deepEqual((await chat("by-alias")).sent, ["beta"], `${label} alias`);
    assertRefused(await chat("by-node"), "by-node", `${label} node id`);
  }

  await seed([["combo/team", "allow"]], undefined, [[ALPHA, "deny"]]);
  assert.deepEqual((await chat("team")).sent, ["beta"], "cross-group deny");

  await seed([["combo/team", "allow"]], { blockedModels: [ALPHA] });
  assert.deepEqual((await chat("team")).sent, ["beta"], "blockedModels");
  await seed([["combo/team", "allow"]], { modelAccessMode: "restricted", allowedModels: [BETA] });
  assert.deepEqual((await chat("team")).sent, ["beta"], "allowedModels");
});

test("inactive or deleted groups grant nothing", async () => {
  for (const remove of [
    (id: string) => groupsDb.updateKeyGroup(id, { isActive: false }),
    (id: string) => groupsDb.deleteKeyGroup(id),
  ]) {
    const { groupId, keyId } = await seed([["combo/team", "allow"]]);
    assert.equal((await chat("team")).status, 200);
    remove(groupId);
    assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "team"), false);
    const answer = await chat("team");
    assert.equal(answer.status, 403, answer.text);
    assert.deepEqual(answer.sent, []);
  }
  const { secondGroupId } = await seed([[BETA, "allow"]], undefined, [["combo/team", "allow"]]);
  assert.deepEqual((await chat("team")).sent, ["alpha"]);
  groupsDb.updateKeyGroup(secondGroupId, { isActive: false });
  assert.deepEqual((await chat("team")).sent, ["beta"]);
});

test("model-name collisions, mappings and nested combos resolve by the executed combo", async () => {
  // Combo sharing name with a model requires combo/<name>.
  await seed([["alpha", "allow"]]);
  await combo("alpha", [BETA]);
  assertRefused(await chat("alpha"), "alpha");
  await seed([["combo/alpha", "allow"]]);
  await combo("alpha", [BETA]);
  assert.deepEqual((await chat("alpha")).sent, ["beta"]);
  assert.equal((await chat(ALPHA)).status, 403);

  // Model-combo mapping is checked against the resolved combo name.
  const { groupId, keyId } = await seed([["combo/gpt-public", "allow"]]);
  const team = (await combosDb.getComboByName("team")) as { id: string };
  await mappingsDb.createModelComboMapping({ pattern: "gpt-public", comboId: team.id });
  assertRefused(await chat("gpt-public"), "team");
  groupsDb.addGroupPermission(groupId, "combo/team", "allow");
  assert.deepEqual((await chat("gpt-public")).sent, ["alpha"]);
  await apiKeysDb.updateApiKeyPermissions(keyId, { allowedCombos: ["combo/team"] });
  assert.deepEqual((await chat("gpt-public")).sent, ["alpha"]);

  // Nested combos: outer covers inner, not vice versa; denies reach nested targets.
  await seed([["combo/outer", "allow"]]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assert.deepEqual((await chat("outer")).sent, ["alpha"]);
  assertRefused(await chat("team"), "team");

  await seed([["combo/team", "allow"]]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assertRefused(await chat("outer"), "outer");

  await seed([
    ["combo/outer", "allow"],
    [ALPHA, "deny"],
  ]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assert.deepEqual((await chat("outer")).sent, ["beta"]);
});

test("grant binds to executed record, excludes empty/auto combos and stops swapped-in overrides", async () => {
  const key = await seed([
    ["combo/team", "allow"],
    ["combo/anything", "allow"],
    ["combo/wrapper", "allow"],
    ["combo/plain", "allow"],
    ["combo/auto", "allow"],
    ["combo/auto/best", "allow"],
    [BETA, "allow"],
  ]);
  await combo("anything", [], "auto");
  await combo("wrapper", [ALPHA, { kind: "combo-ref", comboName: "anything" }]);
  await combo("plain", [ALPHA, { kind: "model", model: "anything" }]);

  assert.equal(
    await alphaPassesIn(key, "anything", await combosDb.getComboByName("anything")),
    false
  );
  assert.equal(
    await alphaPassesIn(key, "wrapper", await combosDb.getComboByName("wrapper")),
    false
  );
  assert.equal(await alphaPassesIn(key, "plain", await combosDb.getComboByName("plain")), true);

  const team = await combosDb.getComboByName("team");
  assert.equal(await alphaPassesIn(key, "team", team), true);
  for (const bad of [
    null,
    { ...team, name: "secret" },
    { ...team, strategy: "auto", models: [] },
  ]) {
    assert.equal(await alphaPassesIn(key, "team", bad), false);
  }

  for (const requestedModelStr of ["auto", "auto/best"]) {
    const passes = (targetModelStr: string) =>
      comboTargetPassesKeyModelPolicy({
        apiKey: key.secret,
        apiKeyInfo: key.apiKeyInfo,
        requestedModelStr,
        isVirtualAutoCombo: true,
        targetModelStr,
        isModelAllowedForKey: apiKeysDb.isModelAllowedForKey,
      });
    assert.equal(await passes(ALPHA), false, requestedModelStr);
    assert.equal(await passes(BETA), true, requestedModelStr);
  }

  const gate = (contextModel: string, record: unknown = null) =>
    createResolvedModelGate({
      apiKeyInfo: key.apiKeyInfo,
      request: oidcRequest("chat/completions", {}),
      contextModel,
      comboGrantsTargets: true,
      executedCombo: record ? { combo: record } : null,
      provider: "mock",
      model: "alpha",
      modelStr: ALPHA,
    });
  assert.equal(await gate("team", team)([ALPHA]), null);
  assert.equal((await gate("team", team)([SMART]))?.status, 403);
  assert.equal((await gate(ALPHA)([ALPHA]))?.status, 403);
});

// ── 403 refusal, fallback, fusion judge and non-OIDC preservation ───────────

test("every strategy and streaming answer 403 when all targets are refused", async () => {
  const strategies = [
    "priority",
    "weighted",
    "round-robin",
    "random",
    "least-used",
    "cost-optimized",
    "auto",
    "fusion",
    "pipeline",
  ];
  for (const strategy of strategies) {
    const { groupId } = await seed([[SMART, "allow"]]);
    await combo("closed", [ALPHA, BETA], strategy);
    assertRefused(await chat("closed"), "closed", strategy);
    groupsDb.addGroupPermission(groupId, "combo/closed", "allow");
    const granted = await chat("closed");
    assert.equal(granted.status, 200, `${strategy}: ${granted.text}`);
    assert.ok(granted.sent.length > 0, strategy);
  }
  await seed([[SMART, "allow"]]);
  assertRefused(await chat("team", { stream: true }), "team", "streaming");
});

test("mixed skip reasons (availability, schedule, endpoint) and gate errors keep normal flow", async () => {
  // Permitted target whose only account is disabled -> retryable status, not 403.
  await seed([[BETA, "allow"]]);
  for (const c of await providersDb.getProviderConnections()) {
    await providersDb.updateProviderConnection(String(c.id), { isActive: false });
  }
  const unavailable = await chat("team");
  assert.ok(unavailable.status >= 429 && unavailable.status !== 403, unavailable.text);
  assert.deepEqual(unavailable.sent, []);

  // Scheduled-out target is a second exclusion reason.
  await seed([[SMART, "allow"]]);
  const futureDay = new Date(Date.now() + 3 * 86_400_000).toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
  await combo("scheduled", [
    ALPHA,
    {
      kind: "model",
      model: SMART,
      schedule: { timezone: "UTC", windows: [{ days: [futureDay], start: "10:00", end: "11:00" }] },
    },
  ]);
  const scheduled = await chat("scheduled");
  assert.notEqual(scheduled.status, 403, scheduled.text);
  assert.deepEqual(scheduled.sent, []);

  // Endpoint-incompatible target is a second exclusion reason.
  await combo("pictures", [ALPHA, { kind: "model", model: "openai/dall-e-3" }]);
  const pictures = await chat("pictures");
  assert.notEqual(pictures.status, 403, pictures.text);
  assert.deepEqual(pictures.sent, []);

  // Evaluation failure denies dispatch (false) but is not reported as a 403 refusal (true).
  const key = await seed([["combo/team", "allow"]]);
  const bad = {
    comboPolicyName: "team",
    combo: {
      name: "team",
      get models(): unknown[] {
        throw new Error("unreadable combo");
      },
    },
  };
  const policy = { apiKey: key.secret, apiKeyInfo: key.apiKeyInfo };
  assert.equal(await createComboTargetKeyGate(policy, bad)!(ALPHA), false);
  assert.equal(await createOidcComboTargetGate(policy, bad)!(ALPHA), true);
});

test("fusion tool-bearing judge, global fallback and manual keys keep required behavior", async () => {
  await seed([[SMART, "allow"]]);
  await combo("panel", [ALPHA, BETA], "fusion", { judgeModel: SMART });
  const tools = [{ type: "function", function: { name: "ping", parameters: { type: "object" } } }];
  assert.deepEqual((await chat("panel", { tools })).sent, ["smart"]);
  assertRefused(await chat("panel"), "panel");
  await combo("closed-panel", [ALPHA], "fusion", { judgeModel: BETA });
  assertRefused(await chat("closed-panel", { tools }), "closed-panel");

  // Permitted global fallback answers after 403; refused fallback keeps 403.
  await settingsDb.updateSettings({ globalFallbackModel: SMART });
  assert.deepEqual((await chat("team")).sent, ["smart"]);
  await settingsDb.updateSettings({ globalFallbackModel: "mock/not-allowed" });
  assertRefused(await chat("team"), "team");

  // Manual (non-OIDC) key keeps existing 503 when all targets are blocked.
  const manual = await apiKeysDb.createApiKey("manual", "machine-oidc-combo-grant");
  await apiKeysDb.updateApiKeyPermissions(manual.id, { blockedModels: ["mock/*"] });
  const res = await handleChat(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${manual.key}` },
      body: JSON.stringify({
        model: "team",
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      }),
    })
  );
  await res.text();
  assert.equal(res.status, 503);
});

// ── Non-chat routes ─────────────────────────────────────────────────────────

test("embeddings, rerank and media combos bind the record and apply the same 403/grant", async () => {
  const { groupId, secret } = await seed([[SMART, "allow"]]);
  await combo("vectors", [ALPHA]);
  const embed = async (model = "vectors") => {
    upstreamModels.length = 0;
    const response = await embeddingsRoute.POST(
      new Request("http://localhost/v1/embeddings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
        body: JSON.stringify({ model, input: "hi" }),
      })
    );
    return { ...(await read(response)), sent: [...upstreamModels] };
  };
  assertRefused(await embed(), "vectors");
  groupsDb.addGroupPermission(groupId, "combo/vectors", "allow");
  assert.deepEqual((await embed()).sent, ["alpha"]);

  await combosDb.createCombo({
    name: "vectors-only",
    models: [],
    routes: { embeddings: { models: [ALPHA], strategy: "priority" } },
  });
  assertRefused(await embed("vectors-only"), "vectors-only");
  groupsDb.addGroupPermission(groupId, "combo/vectors-only", "allow");
  assert.deepEqual((await embed("vectors-only")).sent, ["alpha"]);

  await combo("ranking", ["cohere/rerank-v3.5"]);
  upstreamModels.length = 0;
  const rerank = await rerankRoute.POST(
    oidcRequest("rerank", { model: "ranking", query: "q", documents: ["a", "b"] })
  );
  assertRefused({ ...(await read(rerank)), sent: [...upstreamModels] }, "ranking");

  await combo("media", ["openai/tts-1", "openai/gpt-image-1-mini", "runwayml/gen4_turbo"]);
  const { executeSpeechCombo } = await import("../../open-sse/services/speechCombo.ts");
  const { executeImageCombo } = await import("../../open-sse/services/imageCombo.ts");
  const { executeVideoCombo } = await import("../../open-sse/services/videoCombo.ts");
  const log = await import("../../src/sse/utils/logger.ts");
  const seen: string[] = [];
  const keyScope = {
    isTargetAllowed: async (_model: string, executed?: { combo: unknown; endpoint?: string }) => {
      seen.push(`${(executed?.combo as { name: string }).name}:${executed?.endpoint}`);
      return false;
    },
  };
  const auth = { request: oidcRequest("media", {}), policy: { apiKeyInfo: null }, keyScope };
  const answers = [
    await executeSpeechCombo("media", { input: "hi" }, 0, keyScope),
    await executeImageCombo("media", { prompt: "hi" }, auth, 0, log),
    await executeVideoCombo("media", { prompt: "hi" }, auth, 0, log),
  ];
  assert.deepEqual(
    answers.map((a) => a.status),
    [403, 403, 403]
  );
  assert.deepEqual([...new Set(seen)], ["media:audio-speech", "media:images", "media:videos"]);
});
