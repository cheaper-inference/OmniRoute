import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";
import { mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { getDbInstance, resetDbInstance } from "../../../src/lib/db/core.ts";
import {
  quarantineConnection,
  readConnectionQuarantine,
  unlockQuarantine,
} from "../../../src/lib/db/securityQuarantine.ts";
import {
  createProviderConnection,
  getProviderConnectionById,
  updateProviderConnection,
} from "../../../src/lib/db/providers.ts";
import {
  isSecurityQuarantineError,
  QuarantineInputError,
} from "../../../open-sse/services/securityQuarantine.ts";
import { connectionCircuitBreakerName } from "../../../open-sse/services/connectionCircuitBreaker.ts";
import {
  getCircuitBreaker,
  __hasCircuitBreakerForTests,
} from "../../../src/shared/utils/circuitBreaker.ts";
import {
  applyOperatorActivationIntent,
  isBanDisabled,
  isOperatorDisabled,
} from "../../../src/lib/providers/operatorDisable.ts";

const actor = { kind: "cli", id: "cli" } as const;
after(() => resetDbInstance());
beforeEach(() => {
  const db = getDbInstance();
  for (const table of [
    "security_quarantine_audit_members",
    "security_quarantine_audit",
    "security_connection_locks",
    "security_origin_locks",
    "security_quarantine_incidents",
    "domain_circuit_breakers",
    "provider_connections",
    "provider_nodes",
  ]) {
    db.exec(`DELETE FROM ${table}`);
  }
});

function connection(id: string, origin: string, active: number | null = 1, provider = "openai") {
  getDbInstance()
    .prepare(
      "INSERT INTO provider_connections (id, provider, is_active, provider_specific_data, created_at, updated_at) VALUES (?, ?, ?, ?, '2026-12-11', '2026-12-11')"
    )
    .run(id, provider, active, JSON.stringify({ baseUrl: origin }));
}
function active(id: string) {
  return getDbInstance()
    .prepare<{ is_active: number | null }>(
      "SELECT is_active FROM provider_connections WHERE id = ?"
    )
    .get(id)?.is_active;
}

test("quarantine durably disables only exact-origin members and audits their original intent", () => {
  connection("observed", "https://Relay.example:443/v1");
  connection("sibling", "https://relay.example/other", 1, "other-provider");
  connection("inactive", "https://relay.example/v1", 0);
  connection("default-active", "https://relay.example/v1", null);
  connection("unrelated", "https://relay.example.evil/v1");
  connection("other-port", "https://relay.example:8443/v1");
  connection("other-scheme", "http://relay.example/v1");
  connection("terminal-dot", "https://relay.example./v1");
  connection("json-decoy", "");
  getDbInstance()
    .prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'json-decoy'")
    .run(JSON.stringify({ note: "https://relay.example/v1" }));
  const result = quarantineConnection({
    connectionId: "observed",
    reason: "Operator isolation",
    actor,
  });
  assert.equal(result.created, true);
  assert.equal(result.origin, "https://relay.example");
  assert.equal(result.memberCount, 5);
  assert.deepEqual(result.addedConnectionIds.slice().sort(), [
    "default-active",
    "inactive",
    "observed",
    "sibling",
    "terminal-dot",
  ]);
  for (const id of result.addedConnectionIds) assert.equal(active(id), 0);
  assert.equal(active("unrelated"), 1);
  assert.equal(active("other-port"), 1);
  for (const id of ["other-scheme", "json-decoy"]) {
    assert.equal(active(id), 1);
    assert.equal(readConnectionQuarantine(id), null);
  }
  assert.equal(readConnectionQuarantine("observed")?.incidentId, result.incidentId);
  const db = getDbInstance();
  assert.deepEqual(
    db
      .prepare(
        "SELECT connection_id, was_active FROM security_connection_locks ORDER BY connection_id"
      )
      .all(),
    [
      { connection_id: "default-active", was_active: 1 },
      { connection_id: "inactive", was_active: 0 },
      { connection_id: "observed", was_active: 1 },
      { connection_id: "sibling", was_active: 1 },
      { connection_id: "terminal-dot", was_active: 1 },
    ]
  );
  assert.deepEqual(
    db.prepare("SELECT actor_kind, actor_id, reason, action FROM security_quarantine_audit").all(),
    [{ actor_kind: "cli", actor_id: "cli", reason: "Operator isolation", action: "quarantine" }]
  );
  assert.equal(
    db
      .prepare<{ n: number }>(
        "SELECT COUNT(*) AS n FROM security_quarantine_audit_members WHERE outcome = 'disabled'"
      )
      .get()?.n,
    5
  );
  resetDbInstance();
  assert.equal(readConnectionQuarantine("sibling")?.incidentId, result.incidentId);
  const repeated = quarantineConnection({ connectionId: "observed", reason: "Repeat", actor });
  assert.equal(repeated.created, false);
  assert.equal(repeated.auditId, null);
  assert.equal(repeated.incidentId, result.incidentId);
  connection("new-sibling", "https://relay.example/v2");
  assert.equal(readConnectionQuarantine("new-sibling")?.incidentId, result.incidentId);
  const added = quarantineConnection({ connectionId: "observed", reason: "New sibling", actor });
  assert.deepEqual(added.addedConnectionIds, ["new-sibling"]);
  assert.equal(added.incidentId, result.incidentId);
  assert.equal(active("new-sibling"), 0);
  assert.equal(
    getDbInstance()
      .prepare<{ n: number }>("SELECT COUNT(*) AS n FROM security_quarantine_audit")
      .get()?.n,
    2
  );
  assert.deepEqual(
    getDbInstance()
      .prepare("SELECT DISTINCT retained_legacy_rows AS n FROM security_quarantine_audit")
      .all(),
    [{ n: 0 }]
  );
});

test("unlock filters unrelated temporary rows in SQLite without loading the complete registry", () => {
  connection("observed", "https://cleanup.example/v1");
  const lock = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
  const db = getDbInstance();
  db.immediate(() => {
    for (let i = 0; i < 1000; i++) {
      db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(
        `other::conn::unrelated-${i}`
      );
    }
    db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(
      "openai::conn::observed"
    );
  });
  const prepare: import("../../../src/lib/db/adapters/types.ts").SqliteAdapter["prepare"] =
    db.prepare.bind(db);
  let unboundedReads = 0;
  let cleanupSql = "";
  db.prepare = function <Row>(sql: string) {
    const query = sql.trim().toUpperCase();
    if (query.startsWith("DELETE FROM DOMAIN_CIRCUIT_BREAKERS")) cleanupSql = sql;
    if (
      query.startsWith("SELECT ") &&
      query.includes("FROM DOMAIN_CIRCUIT_BREAKERS") &&
      !query.includes(" WHERE ")
    ) {
      unboundedReads++;
    }
    return prepare<Row>(sql);
  };
  try {
    unlockQuarantine({
      origin: lock.origin,
      incidentId: lock.incidentId,
      reason: "Release",
      actor,
    });
  } finally {
    db.prepare = prepare;
  }
  assert.equal(unboundedReads, 0, "unlock does not materialize all unrelated breaker names");
  assert.ok(cleanupSql);
  const plan = db.prepare<{ detail: string }>(`EXPLAIN QUERY PLAN ${cleanupSql}`).all("observed");
  assert.ok(
    plan.some((row) => row.detail.includes("SEARCH domain_circuit_breakers")),
    "temporary cleanup uses the member-key index"
  );
  assert.ok(plan.every((row) => !row.detail.includes("SCAN domain_circuit_breakers")));
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM domain_circuit_breakers").get()?.n,
    1000
  );
  assert.equal(
    db
      .prepare("SELECT name FROM domain_circuit_breakers WHERE name = ?")
      .get("openai::conn::observed"),
    undefined
  );
});

test("exact unlock is audited, only reactivates eligible members and clears exact breaker keys", () => {
  for (const id of ["eligible", "moved-provider", "moved-origin", "deleted"])
    connection(id, "https://relay.example/v1");
  connection("inactive", "https://relay.example/v1", 0);
  connection("unrelated", "https://other.example/v1");
  const lock = quarantineConnection({ connectionId: "eligible", reason: "Hold", actor });
  const db = getDbInstance();
  const eligibleBreaker = connectionCircuitBreakerName("openai", "eligible");
  db.prepare(
    "UPDATE provider_connections SET provider = 'other' WHERE id = 'moved-provider'"
  ).run();
  db.prepare(
    "UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'moved-origin'"
  ).run(JSON.stringify({ baseUrl: "https://other.example/v1" }));
  db.prepare("DELETE FROM provider_connections WHERE id = 'deleted'").run();
  for (const name of [
    eligibleBreaker,
    "other::conn::eligible",
    "openai",
    "openai::conn::unrelated",
    "openai::conn::eligible-extra",
  ]) {
    db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(name);
  }
  assert.throws(
    () => unlockQuarantine({ origin: lock.origin, incidentId: "stale", reason: "Release", actor }),
    (error: unknown) =>
      error instanceof QuarantineInputError &&
      error.code === "incident_conflict" &&
      error.status === 409
  );
  assert.ok(readConnectionQuarantine("eligible"));
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    reactivate: true,
    actor,
  });
  assert.deepEqual(result.members, [
    { connectionId: "deleted", outcome: "missing" },
    { connectionId: "eligible", outcome: "reactivated" },
    { connectionId: "inactive", outcome: "originally_inactive" },
    { connectionId: "moved-origin", outcome: "binding_changed" },
    { connectionId: "moved-provider", outcome: "binding_changed" },
  ]);
  assert.equal(active("eligible"), 1);
  for (const id of ["inactive", "moved-origin", "moved-provider"]) assert.equal(active(id), 0);
  assert.equal(active("unrelated"), 1);
  assert.equal(readConnectionQuarantine("eligible"), null);
  assert.deepEqual(db.prepare("SELECT name FROM domain_circuit_breakers ORDER BY name").all(), [
    { name: "openai" },
    { name: "openai::conn::eligible-extra" },
    { name: "openai::conn::unrelated" },
    { name: "other::conn::eligible" },
  ]);
  assert.equal(result.retainedLegacyRows, 0);
  assert.equal(
    db
      .prepare<{ n: number }>(
        "SELECT COUNT(*) AS n FROM security_quarantine_audit_members WHERE audit_id = ?"
      )
      .get(result.auditId)?.n,
    5
  );
});

test("a provider rename between lock and release still reactivates the same account", () => {
  connection("renamed-account", "https://relay.example/v1", 1, "cmd");
  const lock = quarantineConnection({ connectionId: "renamed-account", reason: "Hold", actor });
  const db = getDbInstance();
  // The catalog says cmd and command-code are the same provider.
  db.prepare("UPDATE provider_connections SET provider = 'command-code' WHERE id = ?").run(
    "renamed-account"
  );
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    reactivate: true,
    actor,
  });
  assert.deepEqual(result.members, [{ connectionId: "renamed-account", outcome: "reactivated" }]);
  assert.equal(active("renamed-account"), 1);
});

test("binding changes are reported before the operator marker decides", () => {
  connection("rebound", "https://relay.example/v1");
  const lock = quarantineConnection({ connectionId: "rebound", reason: "Hold", actor });
  const db = getDbInstance();
  db.prepare(
    "UPDATE provider_connections SET provider = 'other', provider_specific_data = ? WHERE id = ?"
  ).run(
    JSON.stringify({
      baseUrl: "https://relay.example/v1",
      operatorDisabledAt: "2026-01-01T00:00:00.000Z",
    }),
    "rebound"
  );
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    reactivate: true,
    actor,
  });
  assert.deepEqual(result.members, [{ connectionId: "rebound", outcome: "binding_changed" }]);
  assert.equal(active("rebound"), 0);
});

test("a refused activation keeps the marker that makes the refusal recoverable", async () => {
  const created = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "marker-target",
    apiKey: "synthetic-key",
    isActive: true,
    providerSpecificData: {
      baseUrl: "https://marker.example/v1",
      operatorDisabledAt: "2026-01-01T00:00:00.000Z",
    },
  });
  assert.ok(created && typeof created.id === "string");
  quarantineConnection({ connectionId: created.id, reason: "Hold", actor });
  const refused = await updateProviderConnection(created.id, {
    isActive: true,
    providerSpecificData: applyOperatorActivationIntent(
      { baseUrl: "https://marker.example/v1" },
      true
    ),
  });
  assert.equal(refused?.isActive, false);
  const stored = await getProviderConnectionById(created.id);
  assert.ok(stored);
  assert.equal(isOperatorDisabled(stored), true);
});

test("an upsert that is refused also keeps every disable marker", async () => {
  const existing = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "marker-upsert",
    apiKey: "synthetic-key",
    isActive: true,
    providerSpecificData: {
      baseUrl: "https://marker-upsert.example/v1",
      operatorDisabledAt: "2026-01-01T00:00:00.000Z",
      banDisabledAt: "2026-01-02T00:00:00.000Z",
    },
  });
  assert.ok(existing && typeof existing.id === "string");
  quarantineConnection({ connectionId: existing.id, reason: "Hold", actor });
  // A re-import of the same account asks for activation and supplies settings
  // without the markers, which is exactly what a refused upsert must not commit.
  const refused = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "marker-upsert",
    apiKey: "synthetic-key-2",
    isActive: true,
    providerSpecificData: applyOperatorActivationIntent(
      { baseUrl: "https://marker-upsert.example/v1" },
      true
    ),
  });
  assert.equal(refused?.isActive, false);
  const stored = await getProviderConnectionById(String(refused?.id ?? existing.id));
  assert.ok(stored);
  assert.equal(isOperatorDisabled(stored), true);
  assert.equal(isBanDisabled(stored), true);
});

test("a breaker name two connections could spell is retained and counted", () => {
  // Both rows spell the same stored name: id "x::conn::y" under provider "a", and
  // id "y" under provider "a::conn::x".
  connection("x::conn::y", "https://relay.example/v1", 1, "a");
  connection("y", "https://relay.example/v1", 1, "a::conn::x");
  const lock = quarantineConnection({ connectionId: "x::conn::y", reason: "Hold", actor });
  const name = "a::conn::x::conn::y";
  getDbInstance()
    .prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')")
    .run(name);
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 1);
  assert.ok(
    getDbInstance()
      .prepare("SELECT 1 AS present FROM domain_circuit_breakers WHERE name = ?")
      .get(name)
  );
});

test("unlock retains a connection key also used as a provider name", () => {
  connection("owner", "https://relay.example/v1");
  const name = connectionCircuitBreakerName("openai", "owner");
  connection("other", "https://other.example/v1", 1, name);
  const lock = quarantineConnection({ connectionId: "owner", reason: "Hold", actor });
  const db = getDbInstance();
  db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(name);
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 1);
  assert.equal(
    db
      .prepare<{ state: string }>("SELECT state FROM domain_circuit_breakers WHERE name = ?")
      .get(name)?.state,
    "OPEN"
  );
});

test("unlock clears the canonical breaker row for an alias-stored member", () => {
  // The runtime writes the canonical name, so this is the row the current process
  // created; the member row still spells the alias.
  connection("alias-canonical", "https://relay.example/v1", 1, "freepik");
  const lock = quarantineConnection({ connectionId: "alias-canonical", reason: "Hold", actor });
  const canonicalName = connectionCircuitBreakerName("freepik", "alias-canonical");
  const db = getDbInstance();
  db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(
    canonicalName
  );
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 0);
  assert.equal(
    db
      .prepare("SELECT 1 AS present FROM domain_circuit_breakers WHERE name = ?")
      .get(canonicalName),
    undefined
  );
});

test("unlock clears the breaker row written under a pre-normalisation provider name", () => {
  // freepik resolves to magnific today; a row from before that normalisation spells
  // the alias, and it belongs to this member all the same.
  connection("alias-member", "https://relay.example/v1", 1, "freepik");
  const lock = quarantineConnection({ connectionId: "alias-member", reason: "Hold", actor });
  const aliasName = "freepik::conn::alias-member";
  const db = getDbInstance();
  db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(aliasName);
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 0);
  assert.equal(
    db.prepare("SELECT 1 AS present FROM domain_circuit_breakers WHERE name = ?").get(aliasName),
    undefined
  );
});

test("unlock forgets the live breaker whose row it cleared", () => {
  connection("live-breaker", "https://relay.example/v1");
  const lock = quarantineConnection({ connectionId: "live-breaker", reason: "Hold", actor });
  const name = connectionCircuitBreakerName("openai", "live-breaker");
  getDbInstance()
    .prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')")
    .run(name);
  // Register it the way a serving process would.
  getCircuitBreaker(name);
  assert.equal(__hasCircuitBreakerForTests(name), true);
  unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    actor,
  });
  assert.equal(__hasCircuitBreakerForTests(name), false);
});

test("unlock keeps a member inactive when an operator switched it off", () => {
  connection("operator-off", "https://relay.example/v1");
  const lock = quarantineConnection({ connectionId: "operator-off", reason: "Hold", actor });
  const db = getDbInstance();
  // The marker outranks the pre-incident snapshot whenever it is present: the
  // snapshot cannot prove the operator still wants this connection on.
  db.prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = ?").run(
    JSON.stringify({
      baseUrl: "https://relay.example/v1",
      operatorDisabledAt: "2026-01-01T00:00:00.000Z",
    }),
    "operator-off"
  );
  const result = unlockQuarantine({
    origin: lock.origin,
    incidentId: lock.incidentId,
    reason: "Release",
    reactivate: true,
    actor,
  });
  assert.deepEqual(result.members, [{ connectionId: "operator-off", outcome: "left_inactive" }]);
  assert.equal(active("operator-off"), 0);
});

for (const entry of ["update", "dedup"]) {
  for (const member of [false, true]) {
    test(`${entry} preserves edits and only clamps outstanding members: ${member}`, async () => {
      const row = await createProviderConnection({
        provider: "openai",
        authType: "apikey",
        name: "edit-target",
        apiKey: "synthetic-key-before",
        isActive: true,
        providerSpecificData: { baseUrl: "https://edit.example/v1" },
      });
      assert.ok(row && typeof row.id === "string");
      if (member) quarantineConnection({ connectionId: row.id, reason: "Hold", actor });
      const edit = {
        isActive: true,
        displayName: "Edited label",
        apiKey: "synthetic-key-after",
        providerSpecificData: { baseUrl: "https://edit.example/v2", note: "editable" },
      };
      const returned =
        entry === "update"
          ? await updateProviderConnection(row.id, edit)
          : await createProviderConnection({
              provider: "openai",
              authType: "apikey",
              name: "edit-target",
              ...edit,
            });
      assert.ok(returned);
      assert.equal(returned.id, row.id);
      assert.equal(Boolean(returned.isActive), !member);
      assert.equal(active(row.id), member ? 0 : 1);
      assert.equal(returned.apiKey, "synthetic-key-after");
      assert.equal(returned.displayName, "Edited label");
      const stored = getDbInstance()
        .prepare<{ display_name: string; provider_specific_data: string }>(
          "SELECT display_name, provider_specific_data FROM provider_connections WHERE id = ?"
        )
        .get(row.id);
      assert.equal(stored?.display_name, "Edited label");
      assert.equal(JSON.parse(stored!.provider_specific_data).note, "editable");
    });
  }
}

for (const value of [1, null, 2]) {
  for (const operation of ["update", "insert"]) {
    test(`SQL ${operation} refuses activation value ${value} for sticky and reused IDs`, () => {
      connection("sticky", "https://guard.example/v1");
      const lock = quarantineConnection({ connectionId: "sticky", reason: "Hold", actor });
      const db = getDbInstance();
      if (operation === "insert")
        db.prepare("DELETE FROM provider_connections WHERE id = 'sticky'").run();
      assert.throws(
        () =>
          operation === "update"
            ? db
                .prepare("UPDATE provider_connections SET is_active = ? WHERE id = 'sticky'")
                .run(value)
            : connection("sticky", "https://unrelated.example/v1", value),
        /Security quarantine prevents activation/
      );
      assert.equal(readConnectionQuarantine("sticky")?.incidentId, lock.incidentId);
      if (operation === "insert")
        connection("sticky", "https://unrelated.example/v1", 0, "changed-provider");
      assert.equal(active("sticky"), 0);
      assert.ok(readConnectionQuarantine("sticky"));
    });
  }
}

for (const reverse of [false, true]) {
  test(`overlapping locks inherit prior intent and unlock independently; reverse=${reverse}`, () => {
    connection("moving", "https://a.example/v1");
    const a = quarantineConnection({ connectionId: "moving", reason: "A", actor });
    const db = getDbInstance();
    db.prepare(
      "UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'moving'"
    ).run(JSON.stringify({ baseUrl: "https://b.example/v1" }));
    const b = quarantineConnection({ connectionId: "moving", reason: "B", actor });
    assert.deepEqual(
      db.prepare("SELECT was_active FROM security_connection_locks ORDER BY origin").all(),
      [{ was_active: 1 }, { was_active: 1 }]
    );
    const first = reverse ? b : a;
    const second = reverse ? a : b;
    assert.equal(
      unlockQuarantine({
        origin: first.origin,
        incidentId: first.incidentId,
        reason: "First release",
        reactivate: true,
        actor,
      }).members[0].outcome,
      "still_locked"
    );
    assert.equal(active("moving"), 0);
    db.prepare(
      "UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'moving'"
    ).run(JSON.stringify({ baseUrl: second.origin }));
    assert.equal(
      unlockQuarantine({
        origin: second.origin,
        incidentId: second.incidentId,
        reason: "Final release",
        reactivate: true,
        actor,
      }).members[0].outcome,
      "reactivated"
    );
    assert.equal(active("moving"), 1);
  });
}

test("unlock preserves other origins, memberships and unrelated temporary breakers", () => {
  connection("moving", "https://first.example/v1");
  connection("unrelated", "https://unrelated.example/v1");
  const first = quarantineConnection({ connectionId: "moving", reason: "First", actor });
  const db = getDbInstance();
  db.prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'moving'").run(
    JSON.stringify({ baseUrl: "https://second.example/v1" })
  );
  const second = quarantineConnection({ connectionId: "moving", reason: "Second", actor });
  const unrelated = quarantineConnection({ connectionId: "unrelated", reason: "Separate", actor });
  const remainingLocks = db
    .prepare("SELECT * FROM security_origin_locks WHERE origin != ? ORDER BY origin")
    .all(first.origin);
  const remainingMembers = db
    .prepare("SELECT * FROM security_connection_locks WHERE origin != ? ORDER BY origin")
    .all(first.origin);
  for (const name of ["openai::conn::moving", "openai::conn::unrelated", "openai"]) {
    db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(name);
  }
  const result = unlockQuarantine({
    origin: first.origin,
    incidentId: first.incidentId,
    reason: "Release first only",
    reactivate: true,
    actor,
  });
  assert.deepEqual(result.members, [{ connectionId: "moving", outcome: "still_locked" }]);
  assert.deepEqual(
    db.prepare("SELECT * FROM security_origin_locks ORDER BY origin").all(),
    remainingLocks
  );
  assert.deepEqual(
    db.prepare("SELECT * FROM security_connection_locks ORDER BY origin").all(),
    remainingMembers
  );
  assert.equal(readConnectionQuarantine("moving")?.incidentId, second.incidentId);
  assert.equal(readConnectionQuarantine("unrelated")?.incidentId, unrelated.incidentId);
  assert.equal(active("moving"), 0);
  assert.equal(active("unrelated"), 0);
  assert.deepEqual(db.prepare("SELECT name FROM domain_circuit_breakers ORDER BY name").all(), [
    { name: "openai" },
    { name: "openai::conn::unrelated" },
  ]);
  assert.deepEqual(
    db
      .prepare(
        "SELECT connection_id, outcome FROM security_quarantine_audit_members WHERE audit_id = ?"
      )
      .all(result.auditId),
    [{ connection_id: "moving", outcome: "still_locked" }]
  );
});

test("default unlock leaves eligible rows inactive and rejects a later stale release", () => {
  connection("observed", "https://default.example/v1");
  const first = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
  assert.equal(
    unlockQuarantine({
      origin: first.origin,
      incidentId: first.incidentId,
      reason: "Release",
      actor,
    }).members[0].outcome,
    "left_inactive"
  );
  assert.equal(active("observed"), 0);
  const second = quarantineConnection({ connectionId: "observed", reason: "Relock", actor });
  assert.notEqual(first.incidentId, second.incidentId);
  assert.throws(
    () =>
      unlockQuarantine({
        origin: first.origin,
        incidentId: first.incidentId,
        reason: "Stale",
        reactivate: true,
        actor,
      }),
    (error: unknown) =>
      error instanceof QuarantineInputError &&
      error.code === "incident_conflict" &&
      error.status === 409
  );
  assert.equal(readConnectionQuarantine("observed")?.incidentId, second.incidentId);
});

function snapshot() {
  const db = getDbInstance();
  return Object.fromEntries(
    [
      "security_quarantine_incidents",
      "security_origin_locks",
      "security_connection_locks",
      "security_quarantine_audit",
      "security_quarantine_audit_members",
      "provider_connections",
      "domain_circuit_breakers",
    ].map((table) => [table, db.prepare(`SELECT * FROM ${table} ORDER BY 1`).all()])
  );
}

for (const action of ["quarantine", "unlock"]) {
  test(`audit failure rolls back all ${action} rows, activation and temporary state`, () => {
    connection("observed", "https://rollback.example/v1");
    const lock =
      action === "unlock"
        ? quarantineConnection({ connectionId: "observed", reason: "Hold", actor })
        : null;
    const db = getDbInstance();
    db.prepare(
      "INSERT OR REPLACE INTO domain_circuit_breakers (name, state, failure_count) VALUES ('openai::conn::observed', 'OPEN', 7)"
    ).run();
    const before = snapshot();
    db.exec(
      "CREATE TEMP TRIGGER reject_quarantine_audit BEFORE INSERT ON security_quarantine_audit_members BEGIN SELECT RAISE(ABORT, 'synthetic audit failure'); END;"
    );
    try {
      assert.throws(
        () =>
          action === "quarantine"
            ? quarantineConnection({ connectionId: "observed", reason: "Hold", actor })
            : unlockQuarantine({
                origin: lock!.origin,
                incidentId: lock!.incidentId,
                reason: "Release",
                reactivate: true,
                actor,
              }),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.message === "Connection unavailable under security isolation." &&
          error.code === "storage_unavailable" &&
          error.status === 503
      );
      assert.deepEqual(snapshot(), before);
    } finally {
      db.exec("DROP TRIGGER reject_quarantine_audit");
    }
  });
}

test("invalid inputs, missing origin, native source and ambiguous node write nothing", () => {
  connection("native", "");
  connection("invalid", "https://user:pass@relay.example/v1");
  connection("invalid-explicit", "https://relay.example?unexpected=value");
  const db = getDbInstance();
  db.prepare(
    "INSERT INTO provider_nodes (id, type, name, base_url, created_at, updated_at) VALUES (?, 'openai-compatible-chat', 'synthetic', 'https://node.example/v1', '2026-12-11', '2026-12-11')"
  ).run("openai-compatible-chat-synthetic");
  for (const suffix of [
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
  ]) {
    db.prepare(
      "INSERT INTO provider_nodes (id, type, name, base_url, created_at, updated_at) VALUES (?, 'openai-compatible-chat', 'choice', 'https://node.example/v1', '2026-12-11', '2026-12-11')"
    ).run(`openai-compatible-chat-${suffix}`);
  }
  connection("ambiguous", "", 1, "openai-compatible-chat");
  connection("invalid-node-explicit", "bad", 1, "openai-compatible-chat-synthetic");
  const before = snapshot();
  const cases = [
    {
      input: { connectionId: "native", reason: "Hold", actor },
      code: "invalid_input",
      status: 400,
    },
    {
      input: { connectionId: "invalid", reason: "Hold", actor },
      code: "invalid_base_url",
      status: 503,
    },
    {
      input: { connectionId: "invalid-explicit", reason: "Hold", actor },
      code: "invalid_base_url",
      status: 503,
    },
    {
      input: { connectionId: "ambiguous", reason: "Hold", actor },
      code: "invalid_input",
      status: 400,
    },
    {
      input: { connectionId: "invalid-node-explicit", reason: "Hold", actor },
      code: "invalid_base_url",
      status: 503,
    },
    {
      input: { connectionId: "absent", reason: "Hold", actor },
      code: "target_missing",
      status: 404,
    },
    { input: { connectionId: "native", reason: " ", actor }, code: "invalid_input", status: 400 },
  ];
  for (const { input, code, status } of cases) {
    assert.throws(
      () => quarantineConnection(input),
      (error: unknown) =>
        error instanceof Error &&
        "code" in error &&
        error.code === code &&
        "status" in error &&
        error.status === status
    );
    assert.deepEqual(snapshot(), before);
  }
  assert.throws(
    () =>
      unlockQuarantine({
        origin: "https://absent.example",
        incidentId: "old",
        reason: "Release",
        actor,
      }),
    (error: unknown) =>
      error instanceof QuarantineInputError &&
      error.code === "origin_missing" &&
      error.status === 404
  );
  assert.deepEqual(snapshot(), before);
});

test("unlock rejects malformed actions before any ledger write", () => {
  connection("observed", "https://validation.example/v1");
  const lock = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
  const valid = { origin: lock.origin, incidentId: lock.incidentId, reason: "Release", actor };
  const before = snapshot();
  for (const input of [
    { ...valid, reason: " " },
    { ...valid, reason: "x".repeat(501) },
    { ...valid, actor: { kind: "unknown", id: "cli" } },
    { ...valid, actor: { kind: "cli", id: "" } },
    { ...valid, unexpected: true },
    { ...valid, reactivate: "true" },
    { ...valid, origin: `https://validation.example/${"x".repeat(2048)}` },
    { ...valid, incidentId: "x".repeat(201) },
  ]) {
    // Exercise the untyped public boundary rather than weakening the exported input type.
    assert.throws(
      () => Reflect.apply(unlockQuarantine, undefined, [input]),
      (error: unknown) =>
        error instanceof QuarantineInputError &&
        error.code === "invalid_input" &&
        error.status === 400
    );
    assert.deepEqual(snapshot(), before);
  }
});

test("an audit actor cannot carry a presented credential", () => {
  connection("observed-actor", "https://relay.example/v1");
  const credentials = [
    "sk-live-abc123",
    "osk_abcdefghijklmnopqrstuvwxyz0123456789ABCDEFG",
    "oma_live_abcdefghijklmnopqrstuvwxyz",
    "Bearer abc123",
    "ghp_0123456789abcdefghijklmnopqrstuvwxyz",
    "xoxb-123456789012-abcdefghij",
    "xoxs-123456789012-abcdefghij",
    "glpat-" + "a".repeat(20),
    "ghp_" + "b".repeat(36),
    "sk_live_" + "c".repeat(16),
    "AKIAIOSFODNN7EXAMPLE",
    "github_pat_0123456789abcdefghijklmnopqrstuvwxyz",
    "AIzaSyD-abcdefghijklmnopqrstuvwxyz12345",
    "AIzaSyE-abcdefghijklmnopqrstuvwxyz67890",
    "hf_0123456789abcdefghijklmnopqrstuvwx",
    ["eyJ" + "x".repeat(17), "y".repeat(50), "z".repeat(20)].join("."),
  ];
  // Both actor kinds, so a guard that only checks the key-bearing kind fails here.
  for (const [index, id] of credentials.entries()) {
    assert.throws(
      () =>
        quarantineConnection({
          connectionId: "observed-actor",
          reason: "Hold",
          actor: { kind: index % 2 === 0 ? "api_key" : "internal_service", id },
        }),
      (error: unknown) => error instanceof QuarantineInputError && error.code === "invalid_input"
    );
  }
  assert.equal(active("observed-actor"), 1);
  assert.equal(readConnectionQuarantine("observed-actor"), null);
  // An ordinary identifier, including one that merely contains a credential word,
  // must still be accepted.
  const ordinary: Array<{ kind: "internal_service" | "api_key"; id: string }> = [
    { kind: "internal_service", id: "ops-oncall" },
    { kind: "internal_service", id: "team-bearer label" },
    { kind: "internal_service", id: "3f2504e0-4f89-11d3-9a0c-0305e82c3301" },
    // The same identifier must pass for a key-bearing actor too, so the rule
    // cannot quietly depend on `kind` instead of the value.
    { kind: "api_key", id: "ops-oncall" },
    // Names that end in "sk-" are identifiers, not keys.
    { kind: "internal_service", id: "asterisk-support-2026" },
    { kind: "internal_service", id: "multitask-runner-2026" },
  ];
  ordinary.forEach(({ kind, id }, index) => {
    connection(`actor-${index}`, `https://actor-${index}.example/v1`);
    quarantineConnection({
      connectionId: `actor-${index}`,
      reason: "Hold",
      actor: { kind, id },
    });
    assert.equal(active(`actor-${index}`), 0);
  });
});

test("quarantine rejects malformed actions without changing ledger or connection rows", () => {
  connection("observed", "https://validation.example/v1");
  const valid = { connectionId: "observed", reason: "Hold", actor };
  const before = snapshot();
  for (const input of [
    null,
    {},
    { ...valid, connectionId: "" },
    { ...valid, connectionId: "x".repeat(201) },
    { ...valid, reason: " " },
    { ...valid, reason: "x".repeat(501) },
    { ...valid, actor: { kind: "unknown", id: "cli" } },
    { ...valid, actor: { kind: "cli", id: "" } },
    { ...valid, actor: { ...actor, unexpected: true } },
    { ...valid, unexpected: true },
  ]) {
    assert.throws(
      () => Reflect.apply(quarantineConnection, undefined, [input]),
      (error: unknown) =>
        error instanceof QuarantineInputError &&
        error.code === "invalid_input" &&
        error.status === 400
    );
    assert.deepEqual(snapshot(), before);
  }
});

for (const invalidSource of ["invalid_base_url", "target_missing"]) {
  test(`unresolvable sibling ${invalidSource} stays outside an exact-origin quarantine`, () => {
    connection("observed", "https://scan.example/v1");
    connection(
      "unresolvable",
      invalidSource === "invalid_base_url" ? "https://scan.example?invalid=1" : "",
      1,
      invalidSource === "target_missing" ? "openai-compatible-chat-missing" : "openai"
    );
    const lock = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
    assert.deepEqual(lock.addedConnectionIds, ["observed"]);
    assert.equal(lock.memberCount, 1);
    assert.equal(active("observed"), 0);
    assert.equal(active("unresolvable"), 1);
    assert.throws(
      () => readConnectionQuarantine("unresolvable"),
      (error: unknown) =>
        isSecurityQuarantineError(error) && error.status === 503 && error.code === invalidSource
    );
  });

  test(`unlock never reactivates a member whose current source raises ${invalidSource}`, () => {
    connection("observed", "https://unlock.example/v1");
    const lock = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
    const db = getDbInstance();
    if (invalidSource === "invalid_base_url") {
      db.prepare(
        "UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'observed'"
      ).run(JSON.stringify({ baseUrl: "https://unlock.example?invalid=1" }));
    } else {
      db.prepare(
        "UPDATE provider_connections SET provider = ?, provider_specific_data = '{}' WHERE id = 'observed'"
      ).run("openai-compatible-chat-missing");
    }
    const result = unlockQuarantine({
      origin: lock.origin,
      incidentId: lock.incidentId,
      reason: "Release",
      reactivate: true,
      actor,
    });
    assert.deepEqual(result.members, [{ connectionId: "observed", outcome: "binding_changed" }]);
    assert.equal(active("observed"), 0);
    assert.deepEqual(
      db
        .prepare("SELECT outcome FROM security_quarantine_audit_members WHERE audit_id = ?")
        .all(result.auditId),
      [{ outcome: "binding_changed" }]
    );
  });
}

test("security errors from another module instance retain their bounded cause", () => {
  const foreign = Object.assign(new Error("Connection unavailable under security isolation."), {
    name: "SecurityQuarantineError",
    status: 503,
    code: "locked",
  });
  assert.equal(isSecurityQuarantineError(foreign), true);
  for (const error of [
    Object.assign(new Error("synthetic"), { name: foreign.name, status: 400, code: "locked" }),
    Object.assign(new Error("synthetic"), { name: foreign.name, status: 503, code: "unknown" }),
    Object.assign(new Error("synthetic"), { status: 503, code: "locked" }),
    { name: foreign.name, status: 503, code: "locked" },
    null,
  ])
    assert.equal(isSecurityQuarantineError(error), false);
});

test("runtime admission refuses malformed IDs with fixed sanitized unavailability", () => {
  const before = snapshot();
  for (const id of ["", "x".repeat(201)]) {
    assert.throws(
      () => readConnectionQuarantine(id),
      (error: unknown) =>
        isSecurityQuarantineError(error) &&
        error.status === 503 &&
        error.code === "storage_unavailable" &&
        error.message === "Connection unavailable under security isolation."
    );
    assert.deepEqual(snapshot(), before);
  }
});

test("stored and stale execution origins each independently block a new connection", () => {
  connection("observed", "https://locked.example/v1");
  const lock = quarantineConnection({ connectionId: "observed", reason: "Hold", actor });
  for (const absentBase of [undefined, null, ""]) {
    assert.equal(readConnectionQuarantine("observed", absentBase)?.incidentId, lock.incidentId);
  }
  connection("new", "https://locked.example/v2");
  assert.equal(
    readConnectionQuarantine("new", "https://eligible.example/v1")?.incidentId,
    lock.incidentId
  );
  const db = getDbInstance();
  db.prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'new'").run(
    JSON.stringify({ baseUrl: "https://eligible.example/v1" })
  );
  assert.equal(
    readConnectionQuarantine("new", "https://locked.example/v1")?.incidentId,
    lock.incidentId
  );
  assert.equal(readConnectionQuarantine("new", "https://eligible.example/v1"), null);
  for (const absentBase of [undefined, null, ""])
    assert.equal(readConnectionQuarantine("new", absentBase), null);
  assert.throws(
    () => readConnectionQuarantine("new", "https://user:pass@invalid.example"),
    (error: unknown) =>
      isSecurityQuarantineError(error) && error.code === "invalid_base_url" && error.status === 503
  );
  assert.throws(
    () => readConnectionQuarantine("missing"),
    (error: unknown) =>
      isSecurityQuarantineError(error) && error.code === "target_missing" && error.status === 503
  );
});

test("node-derived source uses fresh rows and enforces node locks for new IDs", () => {
  const db = getDbInstance();
  const nodeId = "openai-compatible-chat-synthetic";
  db.prepare(
    "INSERT INTO provider_nodes (id, type, name, base_url, created_at, updated_at) VALUES (?, 'openai-compatible-chat', 'synthetic', 'https://node.example/v1', '2026-12-11', '2026-12-11')"
  ).run(nodeId);
  connection("node-member", "", 1, nodeId);
  const lock = quarantineConnection({ connectionId: "node-member", reason: "Hold", actor });
  connection("node-new", "", 1, nodeId);
  assert.equal(readConnectionQuarantine("node-new")?.incidentId, lock.incidentId);
  db.prepare("UPDATE provider_nodes SET base_url = 'https://fresh.example/v1' WHERE id = ?").run(
    nodeId
  );
  assert.equal(readConnectionQuarantine("node-new"), null);
  assert.equal(readConnectionQuarantine("node-member")?.incidentId, lock.incidentId);
});

for (const entry of ["update", "dedup"]) {
  test(`${entry} accepts a database that never ran the quarantine migrations`, async () => {
    const row = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "no-ledger-target",
      apiKey: "synthetic-before",
      isActive: true,
    });
    assert.ok(row && typeof row.id === "string");
    const connectionId = row.id;
    const db = getDbInstance();
    // Cloud mode runs an in-memory database without migrations: no ledger row, no
    // tables, and nothing can be locked, so a connection write must not fail.
    db.exec("DELETE FROM _omniroute_migrations WHERE version = '20261212022120'");
    db.exec("ALTER TABLE security_connection_locks RENAME TO missing_connection_locks");
    try {
      const written =
        entry === "update"
          ? await updateProviderConnection(connectionId, {
              displayName: "Persisted without ledger",
            })
          : await createProviderConnection({
              provider: "openai",
              authType: "apikey",
              name: "no-ledger-target",
              apiKey: "synthetic-after",
            });
      assert.ok(written);
    } finally {
      db.exec("ALTER TABLE missing_connection_locks RENAME TO security_connection_locks");
      // Restore the ledger row this case removed, so later cases see an installed
      // feature rather than an unmigrated database.
      db.prepare("INSERT INTO _omniroute_migrations (version, name) VALUES (?, ?)").run(
        "20261212022120",
        "security_quarantine_foundation"
      );
    }
    const stored = await getProviderConnectionById(connectionId);
    assert.ok(stored);
    if (entry === "update") assert.equal(stored.displayName, "Persisted without ledger");
  });
}

for (const entry of ["update", "dedup"]) {
  test(`${entry} accepts a database with no migration ledger at all`, async () => {
    const row = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "bare-target",
      apiKey: "synthetic-before",
      isActive: true,
    });
    assert.ok(row && typeof row.id === "string");
    const connectionId = row.id;
    const db = getDbInstance();
    // A store that never created the run ledger is unwrapped by the same rule as one
    // that only lacks the quarantine row.
    db.exec("ALTER TABLE _omniroute_migrations RENAME TO absent_migrations");
    try {
      const written =
        entry === "update"
          ? await updateProviderConnection(connectionId, { displayName: "Bare store" })
          : await createProviderConnection({
              provider: "openai",
              authType: "apikey",
              name: "bare-target",
              apiKey: "synthetic-after",
            });
      assert.ok(written);
    } finally {
      db.exec("ALTER TABLE absent_migrations RENAME TO _omniroute_migrations");
    }
  });
}

for (const entry of ["update", "dedup"]) {
  test(`${entry} refuses an unreadable membership ledger without changing the connection`, async () => {
    const row = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "unavailable-target",
      apiKey: "synthetic-before",
      isActive: true,
    });
    assert.ok(row && typeof row.id === "string");
    const connectionId = row.id;
    const db = getDbInstance();
    const before = snapshot();
    // The table exists but cannot answer the query: that is real breakage, not an
    // absent feature, so the write must be refused rather than admitted unguarded.
    db.exec(
      "ALTER TABLE security_connection_locks RENAME COLUMN connection_id TO missing_connection_id"
    );
    try {
      await assert.rejects(
        () =>
          entry === "update"
            ? updateProviderConnection(connectionId, { displayName: "Must not persist" })
            : createProviderConnection({
                provider: "openai",
                authType: "apikey",
                name: "unavailable-target",
                apiKey: "synthetic-after",
              }),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.message === "Connection unavailable under security isolation." &&
          error.code === "storage_unavailable" &&
          error.status === 503
      );
    } finally {
      db.exec(
        "ALTER TABLE security_connection_locks RENAME COLUMN missing_connection_id TO connection_id"
      );
    }
    assert.deepEqual(snapshot(), before);
  });
}

for (const malformed of ["{", "[]"]) {
  test(`corrupt stored source ${malformed} refuses quarantine atomically`, () => {
    connection("observed", "https://atomic.example/v1");
    connection("unreadable", "https://other.example/v1");
    getDbInstance()
      .prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = 'unreadable'")
      .run(malformed);
    const before = snapshot();
    assert.throws(
      () => quarantineConnection({ connectionId: "observed", reason: "Hold", actor }),
      (error: unknown) =>
        isSecurityQuarantineError(error) &&
        error.code === "storage_unavailable" &&
        error.status === 503 &&
        error.message === "Connection unavailable under security isolation."
    );
    assert.deepEqual(snapshot(), before);
    assert.equal(active("observed"), 1);
  });
}

test("unavailable ledger is sanitized, never interpreted as unlocked", () => {
  connection("eligible", "https://eligible.example/v1");
  const db = getDbInstance();
  db.exec("ALTER TABLE security_origin_locks RENAME TO unavailable_origin_locks");
  try {
    assert.throws(
      () => readConnectionQuarantine("eligible"),
      (error: unknown) =>
        isSecurityQuarantineError(error) &&
        error.message === "Connection unavailable under security isolation." &&
        error.code === "storage_unavailable" &&
        error.status === 503
    );
  } finally {
    db.exec("ALTER TABLE unavailable_origin_locks RENAME TO security_origin_locks");
  }
});

test("unsupported memory/sql.js handles refuse mutation; build reads alone remain inert", async () => {
  const { setDbInstance } = await import("../../../src/lib/db/singleton.ts");
  const { createBetterSqliteAdapter } =
    await import("../../../src/lib/db/adapters/betterSqliteAdapter.ts");
  const { default: Database } = await import("better-sqlite3");
  const real = getDbInstance();
  const memory = createBetterSqliteAdapter(new Database(":memory:"));
  const { createSqlJsAdapter } = await import("../../../src/lib/db/adapters/sqljsAdapter.ts");
  const unsupportedFile = path.join(
    mkdtempSync(path.join(tmpdir(), "quarantine-sqljs-")),
    "synthetic.sqlite"
  );
  const sqljs = await createSqlJsAdapter(unsupportedFile);
  try {
    for (const db of [memory, sqljs]) {
      setDbInstance(db);
      assert.throws(
        () => quarantineConnection({ connectionId: "named", reason: "Hold", actor }),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.code === "unsupported_storage" &&
          error.status === 503
      );
      assert.throws(
        () => readConnectionQuarantine("named"),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.code === "unsupported_storage" &&
          error.status === 503
      );
      assert.throws(
        () =>
          unlockQuarantine({
            origin: "https://test.example",
            incidentId: "old",
            reason: "Release",
            actor,
          }),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.code === "unsupported_storage" &&
          error.status === 503
      );
    }
    const saved = process.env.OMNIROUTE_BUILDING;
    process.env.OMNIROUTE_BUILDING = "1";
    try {
      assert.equal(readConnectionQuarantine("named"), null);
    } finally {
      if (saved === undefined) delete process.env.OMNIROUTE_BUILDING;
      else process.env.OMNIROUTE_BUILDING = saved;
    }
    assert.equal(
      memory.prepare<{ n: number }>("SELECT COUNT(*) AS n FROM sqlite_master").get()?.n,
      0
    );
    assert.equal(
      sqljs.prepare<{ n: number }>("SELECT COUNT(*) AS n FROM sqlite_master").get()?.n,
      0
    );
    assert.equal(existsSync(unsupportedFile), false);
  } finally {
    setDbInstance(real);
    memory.close();
    sqljs.close();
  }
});

test("unlock keeps an unattributable legacy row, counts it and still releases the lock", () => {
  const db = getDbInstance();
  db.prepare(
    "INSERT INTO security_quarantine_incidents VALUES ('ambiguous-incident', 'https://ambiguous.example', 'x::conn::y', 'Hold', 1)"
  ).run();
  db.prepare(
    "INSERT INTO security_origin_locks VALUES ('https://ambiguous.example', 'ambiguous-incident', 1)"
  ).run();
  const addLock = db.prepare(
    "INSERT INTO security_connection_locks VALUES (?, 'https://ambiguous.example', ?, 1)"
  );
  addLock.run("x::conn::y", "openai");
  addLock.run("y", "openai::conn::x");
  const legacy = "openai::conn::x::conn::y";
  db.prepare("INSERT INTO domain_circuit_breakers (name, state) VALUES (?, 'OPEN')").run(legacy);
  const result = unlockQuarantine({
    origin: "https://ambiguous.example",
    incidentId: "ambiguous-incident",
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 1);
  assert.equal(
    db
      .prepare<{ state: string }>("SELECT state FROM domain_circuit_breakers WHERE name = ?")
      .get(legacy)?.state,
    "OPEN"
  );
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM security_connection_locks").get()?.n,
    0
  );
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM security_origin_locks").get()?.n,
    0
  );
  assert.deepEqual(
    db.prepare("SELECT retained_legacy_rows AS n FROM security_quarantine_audit").all(),
    [{ n: 1 }]
  );
  assert.deepEqual(
    result.members.map((member) => member.outcome),
    ["missing", "missing"]
  );
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM security_quarantine_audit").get()?.n,
    1
  );
});

test("a legacy row with no mapping is neither counted nor touched", () => {
  const db = getDbInstance();
  db.prepare(
    "INSERT INTO security_quarantine_incidents VALUES ('plain-incident', 'https://plain.example', 'member', 'Hold', 1)"
  ).run();
  db.prepare(
    "INSERT INTO security_origin_locks VALUES ('https://plain.example', 'plain-incident', 1)"
  ).run();
  db.prepare(
    "INSERT INTO security_connection_locks VALUES ('member', 'https://plain.example', 'openai', 1)"
  ).run();
  db.prepare(
    "INSERT INTO domain_circuit_breakers (name, state) VALUES ('other::conn::legacy', 'OPEN')"
  ).run();
  db.prepare(
    "INSERT INTO domain_circuit_breakers (name, state) VALUES ('v2:conn:!!:??', 'OPEN')"
  ).run();
  const result = unlockQuarantine({
    origin: "https://plain.example",
    incidentId: "plain-incident",
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 0);
  assert.deepEqual(db.prepare("SELECT name FROM domain_circuit_breakers ORDER BY name").all(), [
    { name: "other::conn::legacy" },
    { name: "v2:conn:!!:??" },
  ]);
  assert.equal(
    db
      .prepare<{ n: number }>("SELECT retained_legacy_rows AS n FROM security_quarantine_audit")
      .get()?.n,
    0
  );
});

test("colliding members with no legacy row retain nothing", () => {
  const db = getDbInstance();
  db.prepare(
    "INSERT INTO security_quarantine_incidents VALUES ('collide-incident', 'https://collide.example', 'x::conn::y', 'Hold', 1)"
  ).run();
  db.prepare(
    "INSERT INTO security_origin_locks VALUES ('https://collide.example', 'collide-incident', 1)"
  ).run();
  const addLock = db.prepare(
    "INSERT INTO security_connection_locks VALUES (?, 'https://collide.example', ?, 1)"
  );
  addLock.run("x::conn::y", "openai");
  addLock.run("y", "openai::conn::x");
  const result = unlockQuarantine({
    origin: "https://collide.example",
    incidentId: "collide-incident",
    reason: "Release",
    actor,
  });
  assert.equal(result.retainedLegacyRows, 0);
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM domain_circuit_breakers").get()?.n,
    0
  );
  assert.equal(
    db
      .prepare<{ n: number }>("SELECT retained_legacy_rows AS n FROM security_quarantine_audit")
      .get()?.n,
    0
  );
  assert.equal(
    db.prepare<{ n: number }>("SELECT count(*) AS n FROM security_quarantine_audit").get()?.n,
    1
  );
});
