import test, { after, beforeEach } from "node:test";
import assert from "node:assert/strict";

process.env.STORAGE_ENCRYPTION_KEY = ["synthetic", "combo", "target", "group", "policy"].join("-");
const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const harness = await createChatPipelineHarness("combo-target-group-policy");
const { addGroupPermission, createKeyGroup, updateKeyGroup } =
  await import("../../src/lib/db/apiKeyGroups.ts");
const { createApiKey, isModelAllowedForKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { getSsoIdentity, provisionSsoIdentity } = await import("../../src/lib/db/ssoIdentities.ts");
const { comboTargetPassesKeyModelPolicy } =
  await import("../../src/sse/handlers/chat/comboTargetKeyPolicy.ts");
const { createResolvedModelGate } =
  await import("../../src/sse/handlers/chat/resolvedModelPolicy.ts");

const IN_GROUP = "openai/gpt-4o-mini";
const ALSO_IN_GROUP = "openai/gpt-4o";
const OUTSIDE_GROUP = "openai/gpt-4.1";
const CUSTOM_NODE = "openai-compatible-chat-11111111-2222-4333-8444-555555555555";
const upstreamName = (model: string) => model.slice(model.indexOf("/") + 1);

let called: string[] = [];
let groupId = "";

beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await harness.seedConnection("openai", { apiKey: "sk-fixture-openai" });
  groupId = createKeyGroup("team").id;
  addGroupPermission(groupId, IN_GROUP, "allow");
  addGroupPermission(groupId, ALSO_IN_GROUP, "allow");
  called = [];
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    const body = init.body ? JSON.parse(String(init.body)) : {};
    called.push(String(body.model));
    return harness.buildOpenAIResponse(`answer from ${body.model}`, body.model);
  }) as typeof fetch;
});

after(() => harness.cleanup());

async function oidcUserKey(oid = "oidc:user-1") {
  const key = await provisionSsoIdentity({
    oid,
    tenantId: "issuer",
    upn: "user",
    displayName: "User",
    keyGroupIds: [groupId],
  });
  assert.ok(key);
  return { key, id: getSsoIdentity(oid)!.apiKeyId };
}

async function askCombo(strategy: string, authKey: string) {
  await harness.combosDb.createCombo({
    name: "team-combo",
    strategy,
    models: [IN_GROUP, ALSO_IN_GROUP],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const response = await harness.handleChat(
    harness.buildRequest({
      authKey,
      body: {
        model: "team-combo",
        stream: false,
        messages: [{ role: "user", content: "Hello" }],
      },
    })
  );
  await response.text();
  return response.status;
}

for (const strategy of ["priority", "fusion", "pipeline"]) {
  test(`a combo inside the user's group answers: ${strategy}`, async () => {
    const { key } = await oidcUserKey();
    assert.equal(await askCombo(strategy, key), 200);
    assert.ok(called.includes(upstreamName(IN_GROUP)));
  });

  test(`a key without a group keeps its combo targets: ${strategy}`, async () => {
    const { key } = await createApiKey("manual", "0000000000000000", []);
    assert.equal(await askCombo(strategy, key), 200);
    assert.ok(called.includes(upstreamName(IN_GROUP)));
  });
}

async function comboChecks() {
  const { key, id } = await oidcUserKey();
  const apiKeyInfo = { id, allowedCombos: ["combo/*"] };
  return {
    preflight: (targetModelStr: string) =>
      comboTargetPassesKeyModelPolicy({
        apiKey: key,
        apiKeyInfo,
        requestedModelStr: "team-combo",
        targetModelStr,
        isModelAllowedForKey,
      }),
    gate: (target: string, comboGrantsTargets = true) =>
      createResolvedModelGate({
        apiKeyInfo,
        request: harness.buildRequest({ authKey: key, body: { model: "team-combo" } }),
        contextModel: "team-combo",
        comboGrantsTargets,
        provider: target.slice(0, target.indexOf("/")),
        model: upstreamName(target),
        modelStr: target,
      })([target]),
  };
}

test("the dispatch gate asks the user's group about a combo target", async () => {
  const { gate } = await comboChecks();

  assert.equal(await gate(IN_GROUP), null);
  assert.equal((await gate(OUTSIDE_GROUP))?.status, 403);
  assert.equal((await gate(OUTSIDE_GROUP, false))?.status, 403);

  updateKeyGroup(groupId, { isActive: false });
  assert.equal((await gate(IN_GROUP))?.status, 403);
});

test("a model allowed under a custom provider's prefix is allowed as a combo target", async () => {
  await createProviderNode({
    id: CUSTOM_NODE,
    type: "openai-compatible",
    name: "Mock",
    prefix: "mock",
    apiType: "chat",
    baseUrl: "https://mock.example/v1",
  });
  addGroupPermission(groupId, "mock/in-group", "allow");
  const { preflight, gate } = await comboChecks();

  // The combo builder saves a custom provider's target under its node id.
  assert.equal(await preflight(`${CUSTOM_NODE}/in-group`), true);
  assert.equal(await gate(`${CUSTOM_NODE}/in-group`), null);
  assert.equal(await preflight(`${CUSTOM_NODE}/outside`), false);
  assert.equal((await gate(`${CUSTOM_NODE}/outside`))?.status, 403);
});
