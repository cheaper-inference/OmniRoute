/**
 * A Kiro account's synced catalog must follow its plan: a Free and a Pro account serve different
 * models and routing picks the account for a paid model from that catalog
 * (perAccountCatalogFilter). Covered here:
 * - Kiro connections take part in the model sync by default (also right after they are created);
 * - a plan change seen by the quota poll reads the catalog again;
 * - a `400 Invalid model ID` from Kiro reads that account's catalog again.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { isAutoSyncEnabled } = await import("../../src/shared/services/modelSyncScheduler.ts");
const { __resetReactiveModelSyncForTests, __setReactiveSyncFnForTests } =
  await import("../../src/lib/providerModels/reactiveModelSync.ts");
const { resyncKiroCatalogOnPlanChange } =
  await import("../../src/lib/usage/providerLimits/kiroPlanResync.ts");
const { resyncCatalogOnInvalidModel } = await import("../../open-sse/executors/kiro.ts");

function countingSync() {
  const calls: Array<{ connectionId: string; provider: string }> = [];
  __resetReactiveModelSyncForTests();
  __setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return true;
  });
  return calls;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

test.after(() => __resetReactiveModelSyncForTests());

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

test("a 400 Invalid model ID from Kiro reads that account's catalog again", async () => {
  const calls = countingSync();
  const response = new Response(
    JSON.stringify({ message: "Invalid model ID. Please select a different model to continue." }),
    { status: 400 }
  );
  assert.equal(await resyncCatalogOnInvalidModel(response, "conn-3"), true);
  await flush();
  assert.deepEqual(calls, [{ connectionId: "conn-3", provider: "kiro" }]);
  // the caller still gets the whole body
  assert.match(await response.text(), /Invalid model ID/);
});

test("other Kiro errors do not sync", async () => {
  const calls = countingSync();
  const other400 = new Response(JSON.stringify({ message: "Improperly formed request." }), {
    status: 400,
  });
  const credits = new Response(JSON.stringify({ message: "Invalid model ID" }), { status: 402 });
  assert.equal(await resyncCatalogOnInvalidModel(other400, "conn-4"), false);
  assert.equal(await resyncCatalogOnInvalidModel(credits, "conn-4"), false);
  assert.equal(
    await resyncCatalogOnInvalidModel(new Response("Invalid model ID", { status: 400 }), undefined),
    false
  );
  await flush();
  assert.equal(calls.length, 0);
});
