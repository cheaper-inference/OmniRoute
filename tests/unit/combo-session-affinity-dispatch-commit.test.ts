import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

/**
 * A combo's availability preflight selects credentials with `affinityReadOnly`, so a
 * check of one candidate can never rebind or extend a session's account binding.
 * Non-OAuth preflight credentials used to be cached and reused at dispatch, which
 * meant the account that actually served the request never got its binding created
 * or refreshed: session continuity silently stopped working for API-key combo
 * targets. Dispatch must commit the binding for the account it really uses.
 */
const harness = await createChatPipelineHarness("combo-affinity-dispatch-commit");
const {
  apiKeysDb,
  buildOpenAIResponse,
  buildRequest,
  combosDb,
  handleChat,
  resetStorage,
  seedApiKey,
  seedConnection,
  settingsDb,
} = harness;
const affinity = await import("../../src/lib/db/sessionAccountAffinity.ts");
const leaseDb = await import("../../src/lib/db/exclusiveConnectionLeases.ts");

const TTL_MS = 1_800_000;

test.beforeEach(async () => {
  await resetStorage();
});

test.afterEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

async function sendComboRequest(comboName: string, sessionId: string, authKey?: string) {
  return handleChat(
    buildRequest({
      body: {
        model: comboName,
        stream: false,
        messages: [{ role: "user", content: "hello" }],
      },
      authKey,
      headers: { "x-session-id": sessionId },
    })
  );
}

test("an API-key combo target dispatched after the read-only preflight binds the session", async () => {
  await settingsDb.updateSettings({
    sessionAffinityTtlMs: TTL_MS,
    requestRetry: 0,
    maxRetryIntervalSec: 0,
  });
  const connection = await seedConnection("openai", { apiKey: "sk-openai-affinity-commit" });
  await combosDb.createCombo({
    name: "affinity-dispatch-combo",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4.1-mini", "openai/gpt-4o-mini"],
  });

  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls += 1;
    return buildOpenAIResponse("ok", "gpt-4.1-mini");
  };

  const response = await sendComboRequest("affinity-dispatch-combo", "affinity-dispatch");

  assert.equal(response.status, 200);
  assert.equal(upstreamCalls, 1);
  const binding = affinity.getSessionAccountAffinity("header:affinity-dispatch", "openai", TTL_MS);
  assert.equal(
    binding?.connectionId,
    connection.id,
    "the account that served the request must hold the session binding"
  );
});

test("two API keys using the same auto combo session keep independent account pins", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: TTL_MS, requestRetry: 0 });
  const a = await seedConnection("openai", { name: "scoped-a", apiKey: "sk-scoped-a" });
  const b = await seedConnection("openai", { name: "scoped-b", apiKey: "sk-scoped-b" });
  const first = await seedApiKey({ name: "first combo key" });
  const second = await seedApiKey({ name: "second combo key" });
  const sessionId = "shared-combo-session";
  const unscoped = `header:${sessionId}`;
  const firstScope = `${unscoped}#${first.id}`;
  const secondScope = `${unscoped}#${second.id}`;
  const seedTime = Date.now() - 60_000;
  affinity.upsertSessionAccountAffinity(firstScope, "openai", a.id, seedTime, TTL_MS);
  affinity.upsertSessionAccountAffinity(secondScope, "openai", b.id, seedTime, TTL_MS);
  affinity.upsertSessionAccountAffinity(unscoped, "openai", a.id, seedTime, TTL_MS);
  const unscopedBefore = affinity.getSessionAccountAffinity(unscoped, "openai", TTL_MS);
  const comboName = "scoped-affinity-auto";
  const model = "openai/gpt-4.1-mini";
  await combosDb.createCombo({
    name: comboName,
    strategy: "auto",
    config: { explorationRate: 0, routerStrategy: "rules", maxRetries: 0, retryDelayMs: 0 },
    models: [
      { model, connectionId: a.id },
      { model, connectionId: b.id },
    ],
  });

  const dispatched: (string | null)[] = [];
  globalThis.fetch = async (_input, init) => {
    dispatched.push(new Headers(init?.headers).get("authorization"));
    return buildOpenAIResponse("ok", "gpt-4.1-mini");
  };

  for (const key of [first, second, first]) {
    const response = await sendComboRequest(comboName, sessionId, key.key);
    assert.equal(response.status, 200);
    await response.text();
  }

  assert.deepEqual(dispatched, ["Bearer sk-scoped-a", "Bearer sk-scoped-b", "Bearer sk-scoped-a"]);
  for (const [scope, id] of [
    [firstScope, a.id],
    [secondScope, b.id],
  ]) {
    const binding = affinity.getSessionAccountAffinity(scope, "openai", TTL_MS);
    assert.ok(binding);
    assert.equal(binding.connectionId, id);
    assert.ok(Date.parse(binding.lastUsedAt) > seedTime);
  }
  assert.deepEqual(affinity.getSessionAccountAffinity(unscoped, "openai", TTL_MS), unscopedBefore);
});

test("managed combo dispatch binds the account selected by the active lease", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: TTL_MS, requestRetry: 0 });
  const connection = await seedConnection("openai");
  const key = await apiKeysDb.createApiKey("lease combo key", "test", ["lease:exclusive"], {
    allowedConnections: [connection.id],
  });
  const leaseOwnerId = `vlo_${"A".repeat(43)}`;
  const acquired = leaseDb.acquireExclusiveConnectionLease({
    leaseOwnerId,
    apiKeyId: key.id,
    provider: "openai",
    connectionId: connection.id,
  });
  assert.equal(acquired.kind, "ACQUIRED");
  const lease = leaseDb.getActiveExclusiveConnectionLease(leaseOwnerId);
  assert.ok(lease);
  const model = "openai/gpt-4.1-mini";
  const comboName = "managed-affinity-combo";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: [model] });
  globalThis.fetch = async () => buildOpenAIResponse("ok", "gpt-4.1-mini");

  const response = await handleChat(
    buildRequest({
      authKey: key.key,
      headers: {
        "x-session-id": "managed-combo-session",
        "x-omniroute-lease-owner": leaseOwnerId,
        "x-omniroute-lease-generation": String(lease.generation),
      },
      body: { model: comboName, stream: false, messages: [{ role: "user", content: "hello" }] },
    })
  );

  assert.equal(response.status, 200);
  await response.text();
  assert.equal(
    affinity.getSessionAccountAffinity(`header:managed-combo-session#${key.id}`, "openai", TTL_MS)
      ?.connectionId,
    connection.id
  );
});

test("without session affinity the combo still dispatches and writes no binding", async () => {
  await settingsDb.updateSettings({
    sessionAffinityTtlMs: 0,
    requestRetry: 0,
    maxRetryIntervalSec: 0,
  });
  await seedConnection("openai", { apiKey: "sk-openai-affinity-off" });
  await combosDb.createCombo({
    name: "affinity-off-combo",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4.1-mini", "openai/gpt-4o-mini"],
  });

  globalThis.fetch = async () => buildOpenAIResponse("ok", "gpt-4.1-mini");

  const response = await sendComboRequest("affinity-off-combo", "affinity-off");

  assert.equal(response.status, 200);
  assert.equal(affinity.getSessionAccountAffinity("header:affinity-off", "openai", TTL_MS), null);
});
