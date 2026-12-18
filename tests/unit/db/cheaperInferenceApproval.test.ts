import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { openMemorySqliteAdapter } from "../_helpers/memorySqliteAdapter.ts";
import {
  approvalSchema,
  savingsService,
  InvalidSavingsCredential,
} from "../../../src/lib/usage/cheaperInferenceApproval.ts";
import {
  revokeSavingsOnCredentialEdit,
  lookupSavingsRoute,
  savingsRouteStore,
  SavingsConflict,
} from "../../../src/lib/db/cheaperInferenceRouteStore.ts";
import { parseSavingsCatalog } from "../../../src/lib/usage/cheaperInferenceSavings.ts";

function setup(t: TestContext) {
  const db = openMemorySqliteAdapter();
  t.after(() => db.close());
  db.exec(
    "CREATE TABLE key_value(namespace TEXT, key TEXT, value TEXT, PRIMARY KEY(namespace,key))"
  );
  db.exec(
    "CREATE TABLE provider_connections(id TEXT PRIMARY KEY, provider TEXT, is_active INTEGER)"
  );
  for (const id of ["saved", "existing", "first", "second"]) {
    db.prepare("INSERT INTO provider_connections VALUES (?, 'cheaperinference', 1)").run(id);
  }
  const store = savingsRouteStore(db);
  const models = ["a", "b"].map((id) => ({
    id,
    model_type: "text",
    input_per_million: "1",
    output_per_million: "1",
    supported_endpoints: ["/v1/chat/completions"],
    supports_streaming: true,
  }));
  const key = "test-only-key";
  const probes: string[] = [];
  const connections: string[] = [];
  const deps: Parameters<typeof savingsService>[0] = {
    store,
    usage: async () =>
      ["a", "b", "a"].map((model, i) => ({
        provider: "source" + i,
        model,
        requests: 1,
        inputTokens: 1000,
        cachedTokens: 0,
        cacheWriteTokens: 0,
        outputTokens: 10,
        maxInputTokens: 1000,
        currentCost: 0.01,
      })),
    catalog: async () => parseSavingsCatalog({ models }, Date.now()),
    connection: async () => null,
    validateKey: async () => {},
    connect: async (input) => {
      assert.equal(input, key);
      connections.push("saved");
      return "saved";
    },
    benchmark: async (model, input) => {
      assert.equal(input, key);
      probes.push(model);
      return { model, passed: model === "a", latencyMs: 10, cost: null };
    },
  };
  const service = savingsService(deps);
  async function approval() {
    const report = await service.report("30d");
    return approvalSchema.parse({
      action: "switch",
      approved: true,
      range: "30d",
      quoteId: report.quoteId,
      apiKey: key,
    });
  }
  return { db, store, models, probes, connections, deps, service, approval, key };
}

test("one approval saves one tested connection and only exact passing routes, undo preserves unrelated settings", async (t) => {
  const { db, service, probes, connections, approval, key } = setup(t);
  db.exec("INSERT INTO key_value VALUES('settings','keep','yes')");
  const input = await approval();
  assert.deepEqual(probes, []);
  const result = await service.approve(input);
  assert.deepEqual(probes, ["a", "b"]);
  assert.deepEqual(connections, ["saved"]);
  assert.equal(result.active.length, 2);
  assert.deepEqual(lookupSavingsRoute(db, "source0", "a"), {
    provider: "cheaperinference",
    model: "a",
    connectionId: "saved",
  });
  assert.equal(lookupSavingsRoute(db, "source1", "b"), null);
  assert.equal(lookupSavingsRoute(db, "source1", "a"), null);
  assert.ok(!JSON.stringify(result).includes(key));
  assert.ok(!JSON.stringify(db.prepare("SELECT * FROM key_value").all()).includes(key));
  await assert.rejects(service.approve(input), SavingsConflict);
  await assert.rejects(
    service.approve({ action: "undo", approved: true, revision: "stale" }),
    SavingsConflict
  );
  const undone = await service.approve({
    action: "undo",
    approved: true,
    revision: result.revision,
  });
  assert.deepEqual(undone.active, []);
  assert.equal(lookupSavingsRoute(db, "source0", "a"), null);
  assert.equal(
    db.prepare<{ value: string }>("SELECT value FROM key_value WHERE namespace='settings'").get()
      ?.value,
    "yes"
  );
});

test("missing approval, caller-supplied routes, absent keys and stale rates cannot trigger probes", async (t) => {
  const { service, approval, probes, models } = setup(t);
  const input = await approval();
  assert.equal(approvalSchema.safeParse({ ...input, approved: false }).success, false);
  assert.equal(approvalSchema.safeParse({ ...input, routes: ["other"] }).success, false);
  assert.equal(approvalSchema.safeParse({ ...input, apiKey: "header\ninjection" }).success, false);
  await assert.rejects(
    service.approve(approvalSchema.parse({ ...input, apiKey: undefined })),
    InvalidSavingsCredential
  );
  models[0].input_per_million = "2";
  await assert.rejects(service.approve(input), SavingsConflict);
  assert.deepEqual(probes, []);
});

test("all failed probes leave both provider and routes untouched", async (t) => {
  const { deps, connections, service, approval } = setup(t);
  deps.benchmark = async (model) => ({ model, passed: false, latencyMs: 10, cost: null });
  const result = await service.approve(await approval());
  assert.deepEqual(result.active, []);
  assert.deepEqual(connections, []);
  assert.equal(result.revision, "initial");
});

test("reuses the existing provider without exposing credentials, rejects a rotated account", async (t) => {
  const { deps, service, connections, key } = setup(t);
  deps.connection = async () => ({ id: "existing", apiKey: key });
  const report = await service.report("30d");
  assert.equal(report.connected, true);
  assert.ok(!JSON.stringify(report).includes(key));
  const input = approvalSchema.parse({
    action: "switch",
    approved: true,
    range: "30d",
    quoteId: report.quoteId,
  });
  const benchmark = deps.benchmark;
  deps.benchmark = async (model, k) => {
    deps.connection = async () => ({ id: "existing", apiKey: "rotated" });
    return benchmark(model, k);
  };
  await assert.rejects(service.approve(input), SavingsConflict);
  deps.connection = async () => ({ id: "existing", apiKey: key });
  deps.benchmark = benchmark;
  assert.equal((await service.approve(input)).active.length, 2);
  assert.deepEqual(connections, []);
});

test("concurrent changes and undo invalidate a pending benchmark, no open transaction or half-written route", async (t) => {
  const { store, service, approval, probes, db } = setup(t);
  const token = store.reserve("initial");
  await assert.rejects(service.approve(await approval()), SavingsConflict);
  assert.deepEqual(probes, []);
  assert.ok(!db.inTransaction);
  const a = { provider: "original", model: "a", targetModel: "a" };
  assert.throws(
    () => store.enable(token, [a, { ...a, targetModel: "b" }], "saved"),
    SavingsConflict
  );
  assert.deepEqual(store.snapshot().active, []);
  store.undo("initial");
  assert.throws(() => store.enable(token, [a], "saved"), SavingsConflict);
  assert.deepEqual(store.snapshot().active, []);
});

test("rotating a key revokes just its tested routes and invalidates in-flight approvals", (t) => {
  const { db, store } = setup(t);
  const original = { provider: "cheaperinference" };
  const a = { provider: "source", model: "a", targetModel: "a" };
  const b = { ...a, model: "b", targetModel: "b" };
  store.enable(store.reserve("initial"), [a], "first");
  store.enable(store.reserve(store.snapshot().revision), [b], "second");
  const before = store.snapshot();
  const token = store.reserve(before.revision);
  revokeSavingsOnCredentialEdit(db, "first", original, { name: "new label" });
  assert.deepEqual(store.snapshot(), before);
  revokeSavingsOnCredentialEdit(db, "first", original, { apiKey: "replacement" });
  assert.equal(lookupSavingsRoute(db, "source", "a"), null);
  assert.deepEqual(store.snapshot().active, [b]);
  assert.notEqual(store.snapshot().revision, before.revision);
  assert.throws(() => store.enable(token, [a], "first"), SavingsConflict);
  revokeSavingsOnCredentialEdit(db, "second", original, { isActive: false });
  assert.deepEqual(store.snapshot().active, []);
});

test("deleting a provider makes its routes available to benchmark again", async (t) => {
  const { db, service, approval } = setup(t);
  const initial = await service.approve(await approval());
  assert.equal(initial.active.length, 2);
  db.exec("DELETE FROM provider_connections WHERE id='saved'");
  const report = await service.report("30d");
  assert.deepEqual(report.active, []);
  assert.ok(report.quoteId);
});
