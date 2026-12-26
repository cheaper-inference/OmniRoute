import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { quarantineConnection } from "../../src/lib/db/securityQuarantine.ts";
import { getProviderConnectionById, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { PUT } from "../../src/app/api/providers/[id]/route.ts";
import { POST as autopilotAction } from "../../src/app/api/providers/health-autopilot/actions/route.ts";
import * as quarantineRoute from "../../src/app/api/providers/quarantine/route.ts";
import { RETEST_AUTO_DISABLED_FLAG } from "../../src/lib/credentialHealth/retestAutoDisabledFlag.ts";
import { getAuditLog } from "../../src/lib/compliance/index.ts";
import { PATCH } from "../../src/app/api/providers/route.ts";
import {
  buildProviderHealthAutopilotReport,
  executeProviderHealthAutopilotAction,
} from "../../src/lib/monitoring/providerHealthAutopilot.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";
import { runWithCodexConnectionFence } from "../../open-sse/services/codexAccount/fences.ts";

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

test("autopilot reports a codex-owned write as a conflict, not as a missing connection", async () => {
  connection("held-by-codex", "https://relay.example/v1", false);
  const report = await buildProviderHealthAutopilotReport({
    provider: "openai",
    includeHealthy: true,
    includeActions: true,
  });
  const action = report.providers
    .flatMap((provider) => provider.issues)
    .flatMap((issue) => issue.actions)
    .find(
      (entry) =>
        entry.type === "reactivate_connection" && entry.target.connectionId === "held-by-codex"
    );
  assert.ok(action);
  // A codex operation owns another connection, so the write is refused before it
  // reaches the row. That must not read as "this connection does not exist".
  const otherFence = {
    connectionId: "some-other-connection",
    ownerEpoch: "epoch",
    credentialRevision: 1,
    failureRevision: 1,
    connectionBinding: "[]",
  };
  const result = await runWithCodexConnectionFence(otherFence, () =>
    executeProviderHealthAutopilotAction({ ...action, confirm: true })
  );
  assert.equal(result.status, 409);
  assert.equal(result.body.success, false);
  assert.equal(result.body.error, "connection write was not applied");
  assert.equal((await getProviderConnectionById("held-by-codex"))?.isActive, false);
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

async function requireLoginForManagementRoutes() {
  process.env.INITIAL_PASSWORD = "quarantine-route-password";
  const settings = await import("../../src/lib/db/settings.ts");
  await settings.updateSettings({ requireLogin: true, password: "" });
}

test("the quarantine route holds an origin and releases it through management auth", async () => {
  await requireLoginForManagementRoutes();
  connection("route-target", "https://route.example/v1", true);
  connection("route-sibling", "https://route.example/other", true);
  const url = "http://localhost/api/providers/quarantine";

  const unauthenticated = await quarantineRoute.POST(
    new Request(url, {
      method: "POST",
      body: JSON.stringify({ connectionId: "route-target", reason: "Relay compromised" }),
    })
  );
  assert.equal(unauthenticated.status, 401);

  const missingReason = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { connectionId: "route-target" },
    })
  );
  assert.equal(missingReason.status, 400);

  const held = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { connectionId: "route-target", reason: "Relay compromised" },
    })
  );
  assert.equal(held.status, 200);
  const heldBody = await held.json();
  assert.equal(heldBody.success, true);
  assert.deepEqual(heldBody.result.addedConnectionIds.slice().sort(), [
    "route-sibling",
    "route-target",
  ]);
  assert.equal((await getProviderConnectionById("route-target"))?.isActive, false);

  const status = await quarantineRoute.GET(
    await makeManagementSessionRequest(`${url}?connectionId=route-target`, { method: "GET" })
  );
  assert.equal(status.status, 200);
  assert.equal((await status.json()).status.origin, "https://route.example");

  const released = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: {
        action: "unlock",
        origin: heldBody.result.origin,
        incidentId: heldBody.result.incidentId,
        reason: "Relay repaired",
        reactivate: true,
      },
    })
  );
  assert.equal(released.status, 200);
  assert.deepEqual(
    (await released.json()).result.members.map((member: { outcome: string }) => member.outcome),
    ["reactivated", "reactivated"]
  );
  assert.equal((await getProviderConnectionById("route-target"))?.isActive, true);
});

test("the quarantine route rejects an unknown action instead of holding the connection", async () => {
  await requireLoginForManagementRoutes();
  connection("route-typo", "https://typo.example/v1", true);
  const url = "http://localhost/api/providers/quarantine";

  const unknown = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { action: "relaese", connectionId: "route-typo", reason: "Typo" },
    })
  );
  assert.equal(unknown.status, 400);
  assert.equal((await getProviderConnectionById("route-typo"))?.isActive, true);

  const nullBody = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, { method: "POST", body: "null" })
  );
  assert.equal(nullBody.status, 400);

  const noSession = await quarantineRoute.GET(
    new Request(`${url}?connectionId=route-typo`, { method: "GET" })
  );
  assert.equal(noSession.status, 401);

  const missing = await quarantineRoute.GET(
    await makeManagementSessionRequest(`${url}?connectionId=not-a-connection`, { method: "GET" })
  );
  assert.equal(missing.status, 404);

  const tooLong = await quarantineRoute.GET(
    await makeManagementSessionRequest(`${url}?connectionId=${"a".repeat(300)}`, {
      method: "GET",
    })
  );
  assert.equal(tooLong.status, 400);
});

test("the quarantine route stays closed on an instance that never enabled login", async () => {
  // requireLogin=false leaves most management routes anonymous; holding every account
  // behind an origin must not be one of them.
  const settings = await import("../../src/lib/db/settings.ts");
  await settings.updateSettings({ requireLogin: false, password: "" });
  connection("route-open", "https://open.example/v1", true);
  const url = "http://localhost/api/providers/quarantine";
  const anonymous = await quarantineRoute.POST(
    new Request(url, {
      method: "POST",
      body: JSON.stringify({ connectionId: "route-open", reason: "Hold" }),
    })
  );
  assert.equal(anonymous.status, 401);
  assert.equal((await getProviderConnectionById("route-open"))?.isActive, true);
});

test("the quarantine route refuses a stale incident instead of releasing it", async () => {
  connection("route-stale", "https://stale.example/v1", true);
  const url = "http://localhost/api/providers/quarantine";
  const held = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { connectionId: "route-stale", reason: "Hold" },
    })
  );
  const heldBody = await held.json();
  const stale = await quarantineRoute.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: {
        action: "unlock",
        origin: heldBody.result.origin,
        incidentId: "not-the-incident",
        reason: "Release",
      },
    })
  );
  assert.equal(stale.status, 409);
  assert.equal((await getProviderConnectionById("route-stale"))?.isActive, false);
});
