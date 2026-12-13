import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { quarantineConnection } from "../../src/lib/db/securityQuarantine.ts";
import { getProviderConnectionById, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { PUT } from "../../src/app/api/providers/[id]/route.ts";
import { POST as autopilotAction } from "../../src/app/api/providers/health-autopilot/actions/route.ts";
import { RETEST_AUTO_DISABLED_FLAG } from "../../src/lib/credentialHealth/retestAutoDisabledFlag.ts";
import { getAuditLog } from "../../src/lib/compliance/index.ts";
import { PATCH } from "../../src/app/api/providers/route.ts";
import {
  buildProviderHealthAutopilotReport,
  executeProviderHealthAutopilotAction,
} from "../../src/lib/monitoring/providerHealthAutopilot.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

beforeEach(() => {
  resetDbInstance();
  const db = getDbInstance();
  for (const table of [
    "security_quarantine_audit_members",
    "security_quarantine_audit",
    "security_connection_locks",
    "security_origin_locks",
    "security_quarantine_incidents",
    "domain_circuit_breakers",
    "provider_connections",
  ]) {
    db.exec(`DELETE FROM ${table}`);
  }
});
after(() => resetDbInstance());

function connection(id: string, origin: string, active: boolean) {
  getDbInstance()
    .prepare(
      "INSERT INTO provider_connections (id, provider, auth_type, is_active, provider_specific_data, created_at, updated_at) VALUES (?, 'openai', 'apikey', ?, ?, '2026-12-11', '2026-12-11')"
    )
    .run(id, Number(active), JSON.stringify({ baseUrl: origin }));
}

function lock(id: string) {
  return quarantineConnection({
    connectionId: id,
    reason: "Operator isolation",
    actor: { kind: "cli", id: "cli" },
  });
}

async function batch(ids: string[], isActive: boolean) {
  return PATCH(
    await makeManagementSessionRequest("http://localhost/api/providers", {
      method: "PATCH",
      headers: { "x-request-id": "activation-test" },
      body: { ids, isActive },
    })
  );
}

test("batch activation counts only applied states and separates blocked from missing ids", async () => {
  connection("locked", "https://locked.invalid/v1", true);
  connection("eligible", "https://eligible.invalid/v1", false);
  lock("locked");

  const response = await batch(["locked", "eligible", "missing"], true);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.updated, 1);
  assert.equal(body.message, "Activated 1 connection(s)");
  assert.deepEqual(body.blocked, ["locked"]);
  assert.deepEqual(body.notFound, ["missing"]);
  assert.equal((await getProviderConnectionById("locked"))?.isActive, false);
  assert.equal((await getProviderConnectionById("eligible"))?.isActive, true);

  const event = getAuditLog({ action: "provider.credentials.batch_updated" })[0];
  assert.ok(event);
  assert.equal(event.status, "warn");
  assert.deepEqual(event.metadata, {
    isActive: true,
    updated: 1,
    blocked: ["locked"],
    notFound: ["missing"],
    ids: ["locked", "eligible", "missing"],
  });
});

for (const isActive of [true, false]) {
  test(`batch ${isActive ? "activation" : "deactivation"} reports applied ordinary updates`, async () => {
    connection("eligible", "https://eligible.invalid/v1", !isActive);
    const response = await batch(["eligible"], isActive);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      message: `${isActive ? "Activated" : "Deactivated"} 1 connection(s)`,
      updated: 1,
      notFound: [],
      blocked: [],
    });
    assert.equal((await getProviderConnectionById("eligible"))?.isActive, isActive);
    const event = getAuditLog({ action: "provider.credentials.batch_updated" })[0];
    assert.ok(event);
    assert.equal(event.status, "success");
    assert.deepEqual(event.metadata, {
      isActive,
      updated: 1,
      notFound: [],
      blocked: [],
      ids: ["eligible"],
    });
  });
}

test("batch activation reports zero when every existing connection is quarantined", async () => {
  connection("locked", "https://locked.invalid/v1", true);
  lock("locked");
  const response = await batch(["locked"], true);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    message: "Activated 0 connection(s)",
    updated: 0,
    notFound: [],
    blocked: ["locked"],
  });
  assert.equal((await getProviderConnectionById("locked"))?.isActive, false);
});

test("autopilot can still reactivate an ordinary inactive connection", async () => {
  connection("eligible", "https://eligible.invalid/v1", false);
  const report = await buildProviderHealthAutopilotReport({
    provider: "openai",
    includeHealthy: true,
    includeActions: true,
  });
  const action = report.providers
    .flatMap((provider) => provider.issues)
    .flatMap((issue) => issue.actions)
    .find(
      (entry) => entry.type === "reactivate_connection" && entry.target.connectionId === "eligible"
    );
  assert.ok(action);
  const result = await executeProviderHealthAutopilotAction({ ...action, confirm: true });
  assert.equal(result.status, 200);
  assert.equal(result.body.success, true);
  assert.deepEqual(result.body.changed, { isActive: true });
  assert.equal((await getProviderConnectionById("eligible"))?.isActive, true);
});

test("autopilot reports refused reactivation instead of claiming a member was enabled", async () => {
  connection("locked", "https://locked.invalid/v1", true);
  lock("locked");
  const report = await buildProviderHealthAutopilotReport({
    provider: "openai",
    includeHealthy: true,
    includeActions: true,
  });
  const action = report.providers
    .flatMap((provider) => provider.issues)
    .flatMap((issue) => issue.actions)
    .find(
      (entry) => entry.type === "reactivate_connection" && entry.target.connectionId === "locked"
    );
  assert.ok(action, "the existing manual reactivation entry is reachable");
  const result = await executeProviderHealthAutopilotAction({ ...action, confirm: true });
  assert.equal(result.status, 409);
  assert.equal(result.body.success, false);
  assert.deepEqual(result.body.changed, { isActive: false });
  assert.equal((await getProviderConnectionById("locked"))?.isActive, false);
});

for (const flag of ["false", "true"]) {
  test(`autopilot HTTP refuses quarantined activation with retest flag=${flag}`, async (t) => {
    const previous = process.env[RETEST_AUTO_DISABLED_FLAG];
    process.env[RETEST_AUTO_DISABLED_FLAG] = flag;
    t.after(() => {
      if (previous === undefined) delete process.env[RETEST_AUTO_DISABLED_FLAG];
      else process.env[RETEST_AUTO_DISABLED_FLAG] = previous;
    });
    connection("locked", "https://locked.invalid/v1", true);
    lock("locked");
    const report = await buildProviderHealthAutopilotReport({
      provider: "openai",
      includeHealthy: true,
      includeActions: true,
    });
    const action = report.providers
      .flatMap((provider) => provider.issues)
      .flatMap((issue) => issue.actions)
      .find(
        (entry) => entry.type === "reactivate_connection" && entry.target.connectionId === "locked"
      );
    assert.ok(action);
    const response = await autopilotAction(
      await makeManagementSessionRequest(
        "http://localhost/api/providers/health-autopilot/actions",
        {
          method: "POST",
          body: { ...action, confirm: true },
        }
      )
    );
    assert.equal(response.status, 409);
    assert.deepEqual(await response.json(), {
      success: false,
      error: "connection activation was blocked",
      changed: { isActive: false },
    });
    assert.equal((await getProviderConnectionById("locked"))?.isActive, false);
  });
}

test("single-connection HTTP update returns the authoritative clamped boolean", async () => {
  connection("locked", "https://locked.invalid/v1", true);
  lock("locked");
  const response = await PUT(
    await makeManagementSessionRequest("http://localhost/api/providers/locked", {
      method: "PUT",
      body: { isActive: true },
    }),
    { params: Promise.resolve({ id: "locked" }) }
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.connection.id, "locked");
  assert.equal(body.connection.isActive, false);
  assert.equal((await getProviderConnectionById("locked"))?.isActive, false);
});

test("autopilot can still deactivate an eligible connection", async () => {
  connection("eligible", "https://eligible.invalid/v1", true);
  await updateProviderConnection("eligible", {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  const report = await buildProviderHealthAutopilotReport({
    provider: "openai",
    includeHealthy: true,
    includeActions: true,
  });
  const action = report.providers
    .flatMap((provider) => provider.issues)
    .flatMap((issue) => issue.actions)
    .find(
      (entry) => entry.type === "deactivate_connection" && entry.target.connectionId === "eligible"
    );
  assert.ok(action);
  const result = await executeProviderHealthAutopilotAction({ ...action, confirm: true });
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.changed, { isActive: false });
  assert.equal(result.body.success, true);
  assert.equal((await getProviderConnectionById("eligible"))?.isActive, false);
});
