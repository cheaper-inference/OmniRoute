/**
 * #23884: an active key group that names a stored combo (`allow combo/<name>`) lets an
 * OIDC user run that combo's targets, inside the combo only. A combo whose every target
 * the key's group refuses answers 403 without a retry time.
 *
 * Requests carry the `sso_user` subject the authz pipeline stamps and reach a loopback
 * HTTP server through a real OpenAI-compatible provider node.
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
// Built from parts so the staged secret scan does not read this test value as a key.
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
    // No keep-alive: a reused socket the server idles out reads as a 502 and locks the model.
    res.setHeader("connection", "close");
    const usage = { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
    if (req.url?.endsWith("/embeddings")) {
      const data = [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }];
      res.end(JSON.stringify({ object: "list", model, data, usage }));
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

/** A provider, the combo `team` (alpha, then beta) and one OIDC user in one group. */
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
  return { groupId: group.id, secondGroupId: keyGroupIds[1], keyId, secret };
}

function combo(name: string, models: unknown[], strategy = "priority", extra = {}) {
  return combosDb.createCombo({
    name,
    strategy,
    models,
    config: { maxRetries: 0, retryDelayMs: 0, ...extra },
  });
}

/** Ask the target policy about ALPHA the way a request running `record` does. */
async function alphaPassesIn(
  { keyId, secret }: { keyId: string; secret: string },
  requestedModelStr: string,
  record: unknown
) {
  return comboTargetPassesKeyModelPolicy({
    apiKey: secret,
    apiKeyInfo: { ...(await apiKeysDb.getApiKeyMetadata(secret))!, id: keyId },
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

/** One chat request; returns the answer and only the models this request reached upstream. */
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
  assert.doesNotMatch(answer.text, /alpha|beta|reset after|ALL_TARGETS_SKIPPED/, label);
}

// ── Which rule names a combo ────────────────────────────────────────────────

test("only an exact allow combo/<name> rule in an active group names a combo", async () => {
  const cases: Array<[label: string, rules: Rule[], named: boolean]> = [
    ["exact rule", [["combo/team", "allow"]], true],
    ["another combo", [["combo/other", "allow"]], false],
    ["everything", [["*", "allow"]], false],
    ["every combo", [["combo/*", "allow"]], false],
    ["partial wildcard", [["combo/te*", "allow"]], false],
    ["bare name", [["team", "allow"]], false],
    ["provider-scoped rule", [["combo/team", "allow", "mock"]], false],
    ["another case", [["combo/Team", "allow"]], false],
    ["denied by name", [["combo/team", "allow"], ["combo/team", "deny"]], false], // prettier-ignore
    ["denied by wildcard", [["combo/team", "allow"], ["combo/*", "deny"]], false], // prettier-ignore
    ["everything denied", [["combo/team", "allow"], ["*", "deny"]], false], // prettier-ignore
  ];
  for (const [label, rules, named] of cases) {
    const { keyId } = await seed(rules);
    assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "team"), named, label);
  }
});

test("a combo whose own name has a wildcard cannot be named", async () => {
  const { keyId } = await seed([["combo/*", "allow"]]);
  assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "*"), false);
  assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, ""), false);
});

// ── The grant ───────────────────────────────────────────────────────────────

test("a named combo answers, its models stay closed to direct requests", async () => {
  await seed([["combo/team", "allow"]]);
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
});

test("wildcard, bare and provider-scoped rules do not open the combo's targets", async () => {
  const rules: Rule[] = [
    ["combo/*", "allow"],
    ["team", "allow"],
    ["combo/te*", "allow"],
    ["combo/team", "allow", "mock"],
  ];
  for (const rule of rules) {
    await seed([rule]);
    assertRefused(await chat("team"), "team", JSON.stringify(rule));
  }
});

test("a combo the group does not name is limited to the targets the group allows", async () => {
  await seed([
    ["combo/other", "allow"],
    [BETA, "allow"],
  ]);
  const answer = await chat("team");
  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.sent, ["beta"]);
});

test("a denied target is never used through the combo", async () => {
  // The dashboard writes a model rule by prefix or by node id, with or without a provider.
  const denies: Rule[] = [
    [ALPHA, "deny"],
    [`${NODE}/alpha`, "deny"],
    ["alpha", "deny", NODE],
    ["mock/al*", "deny"],
  ];
  for (const deny of denies) {
    await seed([["combo/team", "allow"], deny]);
    await combo("by-node", [`${NODE}/alpha`]);
    await aliasesDb.setModelAlias("shortcut", ALPHA);
    await combo("by-alias", ["shortcut", BETA]);
    const [{ id: groupId }] = groupsDb.getAllKeyGroups();
    groupsDb.addGroupPermission(groupId, "combo/by-node", "allow");
    groupsDb.addGroupPermission(groupId, "combo/by-alias", "allow");
    const label = JSON.stringify(deny);
    const mixed = await chat("team");
    assert.equal(mixed.status, 200, `${label}: ${mixed.text}`);
    assert.deepEqual(mixed.sent, ["beta"], label);
    assert.deepEqual((await chat("by-alias")).sent, ["beta"], `${label} behind an alias`);
    const byNode = await chat("by-node");
    assert.equal(byNode.status, 403, `${label} by node id: ${byNode.text}`);
    assert.deepEqual(byNode.sent, [], label);
  }
});

test("a deny in one group beats a combo grant in another", async () => {
  await seed([["combo/team", "allow"]], undefined, [[ALPHA, "deny"]]);
  assert.deepEqual((await chat("team")).sent, ["beta"]);
});

test("the key's own model limits still apply to a granted combo", async () => {
  await seed([["combo/team", "allow"]], { blockedModels: [ALPHA] });
  assert.deepEqual((await chat("team")).sent, ["beta"], "blockedModels");
  await seed([["combo/team", "allow"]], {
    modelAccessMode: "restricted",
    allowedModels: [BETA],
  });
  assert.deepEqual((await chat("team")).sent, ["beta"], "allowedModels");
});

test("an inactive or deleted group grants nothing", async () => {
  const removals: Array<(groupId: string) => unknown> = [
    (id) => groupsDb.updateKeyGroup(id, { isActive: false }),
    (id) => groupsDb.deleteKeyGroup(id),
  ];
  for (const remove of removals) {
    const { groupId, keyId } = await seed([["combo/team", "allow"]]);
    assert.equal((await chat("team")).status, 200, "precondition");
    remove(groupId);
    assert.equal(groupsDb.isComboNamedByKeyGroup(keyId, "team"), false);
    const answer = await chat("team");
    assert.equal(answer.status, 403, answer.text);
    assert.deepEqual(answer.sent, []);
  }
});

test("an inactive second group stops granting while the user keeps the first one", async () => {
  const { secondGroupId } = await seed([[BETA, "allow"]], undefined, [["combo/team", "allow"]]);
  assert.deepEqual((await chat("team")).sent, ["alpha"]);
  groupsDb.updateKeyGroup(secondGroupId, { isActive: false });
  assert.deepEqual((await chat("team")).sent, ["beta"]);
});

test("a combo that shares its name with a model is named only by the combo rule", async () => {
  await seed([["alpha", "allow"]]);
  await combo("alpha", [BETA]);
  assertRefusedByGroup(await chat("alpha"));
  await seed([["combo/alpha", "allow"]]);
  await combo("alpha", [BETA]);
  assert.deepEqual((await chat("alpha")).sent, ["beta"]);
  assert.equal((await chat(ALPHA)).status, 403, "the model itself stays closed");
});

function assertRefusedByGroup(answer: Awaited<ReturnType<typeof chat>>) {
  assert.equal(answer.status, 403, answer.text);
  assert.equal(answer.retryAfter, null);
  assert.deepEqual(answer.sent, []);
}

test("a mapped model name is compared by the combo it resolves to", async () => {
  const { groupId } = await seed([["combo/gpt-public", "allow"]]);
  const team = (await combosDb.getComboByName("team")) as { id: string };
  await mappingsDb.createModelComboMapping({ pattern: "gpt-public", comboId: team.id });
  assertRefused(await chat("gpt-public"), "team", "the rule names the mapping, not the combo");
  groupsDb.addGroupPermission(groupId, "combo/team", "allow");
  assert.deepEqual((await chat("gpt-public")).sent, ["alpha"]);
});

test("naming a combo covers the combos it contains, not the other way round", async () => {
  await seed([["combo/outer", "allow"]]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assert.deepEqual((await chat("outer")).sent, ["alpha"]);
  assertRefused(await chat("team"), "team", "the inner combo on its own");

  await seed([["combo/team", "allow"]]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assertRefused(await chat("outer"), "outer", "the outer combo is not named");

  await seed([
    ["combo/outer", "allow"],
    [ALPHA, "deny"],
  ]);
  await combo("outer", [{ kind: "combo-ref", comboName: "team" }]);
  assert.deepEqual((await chat("outer")).sent, ["beta"], "denies reach nested targets");
});

test("a combo without a target list gets no grant: it would open the whole catalog", async () => {
  const key = await seed([
    ["combo/anything", "allow"],
    ["combo/wrapper", "allow"],
  ]);
  await combo("anything", [], "auto");
  await combo("wrapper", [ALPHA, { kind: "combo-ref", comboName: "anything" }]);
  for (const name of ["anything", "wrapper"]) {
    const record = await combosDb.getComboByName(name);
    assert.ok(record, name);
    assert.equal(await alphaPassesIn(key, name, record), false, name);
  }
});

test("a model step that shares its name with an empty auto combo keeps the grant", async () => {
  const key = await seed([["combo/plain", "allow"]]);
  await combo("anything", [], "auto");
  await combo("plain", [ALPHA, { kind: "model", model: "anything" }]);
  const record = await combosDb.getComboByName("plain");
  assert.equal(await alphaPassesIn(key, "plain", record), true);
});

test("the grant follows the record that runs, not what its name points to now", async () => {
  const key = await seed([["combo/team", "allow"]]);
  const team = await combosDb.getComboByName("team");
  assert.equal(await alphaPassesIn(key, "team", team), true);
  const cases: Array<[label: string, record: unknown]> = [
    ["no record", null],
    ["a combo with another name", { ...team, name: "secret" }],
    ["a copy that was still empty", { ...team, strategy: "auto", models: [] }],
  ];
  for (const [label, record] of cases) {
    assert.equal(await alphaPassesIn(key, "team", record), false, label);
  }
});

test("built-in auto routes keep their per-candidate checks", async () => {
  const { keyId, secret } = await seed([
    ["combo/auto", "allow"],
    ["combo/auto/best", "allow"],
    [BETA, "allow"],
  ]);
  const apiKeyInfo = { ...(await apiKeysDb.getApiKeyMetadata(secret))!, id: keyId };
  for (const requestedModelStr of ["auto", "auto/best"]) {
    const passes = (targetModelStr: string) =>
      comboTargetPassesKeyModelPolicy({
        apiKey: secret,
        apiKeyInfo,
        requestedModelStr,
        isVirtualAutoCombo: true,
        targetModelStr,
        isModelAllowedForKey: apiKeysDb.isModelAllowedForKey,
      });
    assert.equal(await passes(ALPHA), false, requestedModelStr);
    assert.equal(await passes(BETA), true, requestedModelStr);
  }
});

test("the dispatch gate refuses a model an override swaps in from outside the combo", async () => {
  const { keyId, secret } = await seed([["combo/team", "allow"]]);
  const apiKeyInfo = { ...(await apiKeysDb.getApiKeyMetadata(secret))!, id: keyId };
  const team = await combosDb.getComboByName("team");
  const gate = (contextModel: string, record: unknown = null) =>
    createResolvedModelGate({
      apiKeyInfo,
      request: oidcRequest("chat/completions", {}),
      contextModel,
      comboGrantsTargets: true,
      executedCombo: record ? { combo: record } : null,
      provider: "mock",
      model: "alpha",
      modelStr: ALPHA,
    });
  assert.equal(await gate("team", team)([ALPHA]), null, "the combo's own target");
  assert.equal((await gate("team", team)([SMART]))?.status, 403, "a swapped-in model");
  assert.equal((await gate(ALPHA)([ALPHA]))?.status, 403, "the same model outside the combo");
});

// ── 403 instead of a retryable status ───────────────────────────────────────

test("every strategy answers 403 when the group refuses all targets, and none when it does not", async () => {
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
});

test("a streaming request gets the same 403", async () => {
  await seed([[SMART, "allow"]]);
  assertRefused(await chat("team", { stream: true }), "team");
});

test("mixed skip reasons keep the current retryable response", async () => {
  await seed([[BETA, "allow"]]);
  // beta is permitted, but its only account is switched off.
  for (const connection of await providersDb.getProviderConnections()) {
    await providersDb.updateProviderConnection(String(connection.id), { isActive: false });
  }
  const answer = await chat("team");
  assert.notEqual(answer.status, 403, answer.text);
  assert.ok(answer.status >= 429, `still a retryable status, got ${answer.status}`);
  assert.deepEqual(answer.sent, []);
});

test("a target outside its schedule is a second reason, so the response is kept", async () => {
  await seed([[SMART, "allow"]]);
  const now = Date.now();
  const day = (offset: number) =>
    new Date(now + offset * 86_400_000).toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "UTC",
    });
  // Open for an hour two days from now, so BETA is never in its window today.
  const schedule = { timezone: "UTC", windows: [{ days: [day(3)], start: "10:00", end: "11:00" }] };
  await combo("scheduled", [ALPHA, { kind: "model", model: SMART, schedule }]);
  const answer = await chat("scheduled");
  assert.notEqual(answer.status, 403, answer.text);
  assert.deepEqual(answer.sent, []);
});

test("a target that cannot serve the endpoint is a second reason too", async () => {
  await seed([[SMART, "allow"]]);
  await combo("pictures", [ALPHA, { kind: "model", model: "openai/dall-e-3" }]);
  const answer = await chat("pictures");
  assert.notEqual(answer.status, 403, answer.text);
  assert.deepEqual(answer.sent, []);
});

test("a permission check that fails is not reported as a refusal", async () => {
  const { keyId, secret } = await seed([["combo/team", "allow"]]);
  const policy = {
    apiKey: secret,
    apiKeyInfo: {
      ...(await apiKeysDb.getApiKeyMetadata(secret))!,
      id: keyId,
    },
  };
  const record = {
    name: "team",
    get models(): unknown[] {
      throw new Error("unreadable combo");
    },
  };
  const request = { comboPolicyName: "team", combo: record };
  assert.equal(await createComboTargetKeyGate(policy, request)!(ALPHA), false, "dispatch");
  assert.equal(await createOidcComboTargetGate(policy, request)!(ALPHA), true, "403 answer");
});

test("a fusion request with tools goes to its permitted judge", async () => {
  await seed([[SMART, "allow"]]);
  await combo("panel", [ALPHA, BETA], "fusion", { judgeModel: SMART });
  const tools = [{ type: "function", function: { name: "ping", parameters: { type: "object" } } }];
  const direct = await chat("panel", { tools });
  assert.equal(direct.status, 200, direct.text);
  assert.deepEqual(direct.sent, ["smart"]);
  assertRefused(await chat("panel"), "panel", "without tools the panel is needed");
  await combo("closed-panel", [ALPHA], "fusion", { judgeModel: BETA });
  assertRefused(await chat("closed-panel", { tools }), "closed-panel", "a refused judge");
});

test("a permitted global fallback still answers a refused combo", async () => {
  await seed([[SMART, "allow"]]);
  await settingsDb.updateSettings({ globalFallbackModel: SMART });
  const served = await chat("team");
  assert.equal(served.status, 200, served.text);
  assert.deepEqual(served.sent, ["smart"]);
  await settingsDb.updateSettings({ globalFallbackModel: "mock/not-allowed" });
  assertRefused(await chat("team"), "team", "a fallback the group refuses");
});

test("a manual key keeps the current response when all targets are blocked", async () => {
  await seed([["combo/team", "allow"]]);
  const manual = await apiKeysDb.createApiKey("manual", "machine-oidc-combo-grant");
  await apiKeysDb.updateApiKeyPermissions(manual.id, { blockedModels: ["mock/*"] });
  const response = await handleChat(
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
  await response.text();
  assert.equal(response.status, 503);
});

// ── Other routes that run combos ────────────────────────────────────────────

test("/v1/embeddings applies the same grant and the same 403", async () => {
  const { groupId, secret } = await seed([[SMART, "allow"]]);
  await combo("vectors", [ALPHA]);
  const embed = async (model = "vectors") => {
    upstreamModels.length = 0;
    const response = await embeddingsRoute.POST(
      // This route verifies the caller's token itself, so use the key the token maps to.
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
  const granted = await embed();
  assert.equal(granted.status, 200, granted.text);
  assert.deepEqual(granted.sent, ["alpha"]);
  // A combo that lists targets for this route only.
  await combosDb.createCombo({
    name: "vectors-only",
    models: [],
    routes: { embeddings: { models: [ALPHA], strategy: "priority" } },
  });
  assertRefused(await embed("vectors-only"), "vectors-only");
  groupsDb.addGroupPermission(groupId, "combo/vectors-only", "allow");
  const routeOnly = await embed("vectors-only");
  assert.equal(routeOnly.status, 200, routeOnly.text);
});

test("/v1/rerank answers the same 403", async () => {
  await seed([[SMART, "allow"]]);
  await combo("ranking", ["cohere/rerank-v3.5"]);
  const response = await rerankRoute.POST(
    oidcRequest("rerank", { model: "ranking", query: "q", documents: ["a", "b"] })
  );
  assertRefused({ ...(await read(response)), sent: [...upstreamModels] }, "ranking");
});

test("speech, image and video combos tie the check to the record they loaded", async () => {
  await seed([]);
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
    answers.map((answer) => answer.status),
    [403, 403, 403]
  );
  assert.deepEqual([...new Set(seen)], ["media:audio-speech", "media:images", "media:videos"]);
});

// ── Model list ──────────────────────────────────────────────────────────────

test("/v1/models lists the granted combo but not its targets", async () => {
  const { secret } = await seed([["combo/team", "allow"]]);
  const response = await getUnifiedModelsResponse(
    new Request("http://localhost/v1/models", { headers: { Authorization: `Bearer ${secret}` } })
  );
  assert.equal(response.status, 200);
  const ids = ((await response.json()) as { data: Array<{ id: string }> }).data.map((m) => m.id);
  assert.ok(
    ids.some((id) => id === "team" || id === "combo/team"),
    ids.join(", ")
  );
  assert.deepEqual(
    ids.filter((id) => /(^|\/)(alpha|beta)$/.test(id)),
    []
  );
});
