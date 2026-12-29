/**
 * A Kiro account's synced catalog must follow its plan: a Free and a Pro account serve different
 * models and routing picks the account for a paid model from that catalog
 * (perAccountCatalogFilter). Covered here:
 * - Kiro connections take part in the model sync by default (also right after they are created);
 * - a plan change seen by the quota poll reads the catalog again, and a change seen while the
 *   reactive sync is cooling down is retried by the next poll;
 * - an explicit refresh reads Kiro even when a cached catalog is still fresh.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { isAutoSyncEnabled } = await import("../../src/shared/services/modelSyncScheduler.ts");
const { __resetReactiveModelSyncForTests, __setReactiveSyncFnForTests } =
  await import("../../src/lib/providerModels/reactiveModelSync.ts");
const { resyncKiroCatalogOnPlanChange, __resetKiroPlanResyncForTests } =
  await import("../../src/lib/usage/providerLimits/kiroPlanResync.ts");
const { fetchKiroAvailableModels, clearKiroModelCache } =
  await import("../../open-sse/services/kiroModels.ts");

function countingSync(cooldownMs?: number) {
  const calls: Array<{ connectionId: string; provider: string }> = [];
  __resetReactiveModelSyncForTests(cooldownMs);
  __resetKiroPlanResyncForTests();
  __setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return true;
  });
  return calls;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

test.after(() => {
  __resetReactiveModelSyncForTests();
  __resetKiroPlanResyncForTests();
  clearKiroModelCache();
});

test("Kiro connections take part in the model sync unless the operator turned it off", () => {
  assert.equal(isAutoSyncEnabled("kiro", {}), true);
  assert.equal(isAutoSyncEnabled("kiro", { autoSync: false }), false);
  assert.equal(isAutoSyncEnabled("kiro", { autoSync: true }), true);
});

test("a Kiro plan change reads the account's catalog again", async () => {
  const calls = countingSync();
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-1", "KIRO PRO", "KIRO FREE"), true);
  await flush();
  assert.deepEqual(calls, [{ connectionId: "conn-1", provider: "kiro" }]);
});

test("the same plan, an unknown plan or another provider do not sync", async () => {
  const calls = countingSync();
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-2", "KIRO PRO", "KIRO PRO"), false);
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-2", undefined, "KIRO FREE"), false);
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-2", "KIRO PRO", null), false);
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-2", " ", "KIRO FREE"), false);
  assert.equal(resyncKiroCatalogOnPlanChange("codex", "conn-2", "plus", "free"), false);
  await flush();
  assert.equal(calls.length, 0);
});

test("a plan change seen during the cooldown is retried by a later poll", async () => {
  const calls = countingSync(60_000);
  // An earlier sync of the same connection starts the cooldown.
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-3", "KIRO FREE", "KIRO PRO"), true);
  await flush();
  // The account goes back to Free while the sync is cooling down: nothing can start now.
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-3", "KIRO PRO", "KIRO FREE"), false);
  // The cooldown ends; the next poll sees Free again, and the pending change still syncs.
  __resetReactiveModelSyncForTests(0);
  __setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return true;
  });
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-3", "KIRO FREE", "KIRO FREE"), true);
  await flush();
  assert.equal(calls.length, 2);
  // Done: an unchanged plan no longer syncs.
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-3", "KIRO FREE", "KIRO FREE"), false);
});

test("a failed sync keeps the plan change pending until a later sync succeeds", async () => {
  __resetReactiveModelSyncForTests(0);
  __resetKiroPlanResyncForTests();
  const calls: Array<{ connectionId: string; provider: string }> = [];
  __setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return false;
  });
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-5", "KIRO PRO", "KIRO FREE"), true);
  await flush();
  // The catalog read failed (e.g. Kiro unavailable): the next poll sees the same plan and retries.
  __setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return true;
  });
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-5", "KIRO FREE", "KIRO FREE"), true);
  await flush();
  assert.equal(calls.length, 2);
  // Once a sync succeeds the pending change clears.
  assert.equal(resyncKiroCatalogOnPlanChange("kiro", "conn-5", "KIRO FREE", "KIRO FREE"), false);
});

test("an explicit refresh reads Kiro even when the cached catalog is still fresh", async () => {
  clearKiroModelCache();
  let served = ["claude-opus-4.8", "claude-sonnet-4.5"];
  let requests = 0;
  const fetchImpl = (async () => {
    requests += 1;
    return new Response(JSON.stringify({ models: served.map((modelId) => ({ modelId })) }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as unknown as typeof fetch;
  const options = {
    accessToken: "tok",
    connectionId: "conn-4",
    providerSpecificData: {
      region: "us-east-1",
      profileArn: "arn:aws:codewhisperer:us-east-1:123:profile/ABC",
    },
    fetchImpl,
  };
  const ids = (r: { models: Array<{ id: string }> }) => r.models.map((m) => m.id);

  assert.deepEqual(ids(await fetchKiroAvailableModels(options)), served);
  // The account went to Free: Kiro now lists only the free model.
  served = ["claude-sonnet-4.5"];
  // A normal read keeps the cached catalog.
  assert.deepEqual(ids(await fetchKiroAvailableModels(options)), [
    "claude-opus-4.8",
    "claude-sonnet-4.5",
  ]);
  assert.equal(requests, 1);
  // A refresh reads Kiro and caches the new catalog.
  assert.deepEqual(ids(await fetchKiroAvailableModels({ ...options, forceRefresh: true })), [
    "claude-sonnet-4.5",
  ]);
  assert.equal(requests, 2);
  assert.deepEqual(ids(await fetchKiroAvailableModels(options)), ["claude-sonnet-4.5"]);
  assert.equal(requests, 2);
});
