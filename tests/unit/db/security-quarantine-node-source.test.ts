import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { getDbInstance, resetDbInstance } from "../../../src/lib/db/core.ts";
import { createProviderConnection } from "../../../src/lib/db/providers.ts";
import { selectProviderNodeForConnection } from "../../../src/lib/db/providerNodeSelect.ts";
import { quarantineNodes } from "../../../src/lib/db/securityQuarantineStorage.ts";
import {
  quarantineConnection,
  readConnectionQuarantine,
  unlockQuarantine,
} from "../../../src/lib/db/securityQuarantine.ts";
import {
  isSecurityQuarantineError,
  QuarantineInputError,
} from "../../../open-sse/services/securityQuarantine.ts";

const actor = { kind: "cli", id: "cli" } as const;
const suffix = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";

// Own the database before the first handle opens: the cleanup below deletes rows, and
// an inherited DATA_DIR would be someone else's store. The preload already isolated a
// directory, so this only takes ownership of it rather than reusing whatever was set.
const suiteDataDir = mkdtempSync(path.join(tmpdir(), "quarantine-node-source-"));
process.env.DATA_DIR = suiteDataDir;

after(() => {
  resetDbInstance();
  rmSync(suiteDataDir, { recursive: true, force: true });
});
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
  ])
    db.exec(`DELETE FROM ${table}`);
});
function node(provider: string, idSuffix = suffix) {
  getDbInstance()
    .prepare(
      "INSERT INTO provider_nodes (id, type, name, base_url, created_at, updated_at) VALUES (?, ?, 'fixture', 'https://node.example/v1', '2026-12-11', '2026-12-11')"
    )
    .run(`${provider}-${idSuffix}`, provider);
}
let sequence = 0;
async function bare(provider: string) {
  return await createProviderConnection({
    provider,
    authType: "apikey",
    name: `fixture-${sequence++}`,
  });
}
function active(id: string) {
  return getDbInstance()
    .prepare<{ is_active: number }>("SELECT is_active FROM provider_connections WHERE id = ?")
    .get(id)?.is_active;
}

for (const provider of [
  "openai-compatible-chat",
  "openai-compatible-responses",
  "anthropic-compatible",
  "anthropic-compatible-cc",
]) {
  test(`bare node source enrolls and blocks late IDs: ${provider}`, async () => {
    node(provider);
    const observed = await bare(provider);
    const observedId = String(observed.id);
    assert.equal(
      selectProviderNodeForConnection(provider, quarantineNodes(getDbInstance()))?.id,
      `${provider}-${suffix}`
    );
    const lock = quarantineConnection({ connectionId: observedId, reason: "Hold", actor });
    assert.equal(lock.origin, "https://node.example");
    assert.deepEqual(lock.addedConnectionIds, [observedId]);
    assert.equal(active(observedId), 0);
    const late = await bare(provider);
    const lateId = String(late.id);
    assert.notEqual(lateId, observedId);
    assert.equal(active(lateId), 1);
    assert.equal(readConnectionQuarantine(lateId)?.incidentId, lock.incidentId);
    const added = quarantineConnection({ connectionId: observedId, reason: "Enroll", actor });
    assert.equal(added.incidentId, lock.incidentId);
    assert.deepEqual(added.addedConnectionIds, [lateId]);
    assert.equal(active(lateId), 0);
    getDbInstance()
      .prepare("UPDATE provider_nodes SET base_url = 'https://moved.example/v1'")
      .run();
    assert.equal(readConnectionQuarantine(observedId)?.incidentId, lock.incidentId);
    const result = unlockQuarantine({
      origin: lock.origin,
      incidentId: lock.incidentId,
      reason: "Release",
      reactivate: true,
      actor,
    });
    assert.equal(result.members.length, 2);
    assert.ok(result.members.every((member) => member.outcome === "binding_changed"));
    assert.equal(active(observedId), 0);
    assert.equal(active(lateId), 0);
  });

  for (const shape of ["missing", "ambiguous"]) {
    test(`bare ${shape} source refuses runtime and writes nothing: ${provider}`, async () => {
      if (shape === "ambiguous") {
        node(provider);
        node(provider, "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb");
      }
      const connection = await bare(provider);
      const id = String(connection.id);
      assert.throws(
        () => readConnectionQuarantine(id),
        (error: unknown) =>
          isSecurityQuarantineError(error) &&
          error.status === 503 &&
          error.code === "target_missing"
      );
      assert.throws(
        () => quarantineConnection({ connectionId: id, reason: "Hold", actor }),
        (error: unknown) =>
          error instanceof QuarantineInputError &&
          error.status === 400 &&
          error.code === "invalid_input"
      );
      assert.equal(active(id), 1);
      for (const table of [
        "security_quarantine_incidents",
        "security_origin_locks",
        "security_connection_locks",
        "security_quarantine_audit",
        "security_quarantine_audit_members",
      ]) {
        assert.deepEqual(getDbInstance().prepare(`SELECT * FROM ${table}`).all(), []);
      }
    });
  }
}

test("explicit invalid base cannot use a sole bare node and native source stays unchanged", async () => {
  node("openai-compatible-chat");
  const connection = await createProviderConnection({
    provider: "openai-compatible-chat",
    authType: "apikey",
    name: "invalid",
    providerSpecificData: { baseUrl: "bad" },
  });
  assert.throws(
    () => readConnectionQuarantine(String(connection.id)),
    (error: unknown) => isSecurityQuarantineError(error) && error.code === "invalid_base_url"
  );
  const native = await bare("openai");
  assert.equal(readConnectionQuarantine(String(native.id)), null);
});
