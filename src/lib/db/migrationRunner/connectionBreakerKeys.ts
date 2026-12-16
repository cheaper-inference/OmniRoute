import type { SqliteAdapter } from "../adapters/types";
import { encodeConnectionCircuitBreakerName } from "../../../../open-sse/services/connectionCircuitBreaker";
import { getProviderById, resolveProviderId } from "../../../shared/constants/providers";
import { migrationConsole } from "./logger";
import { hasPhysicalTable } from "./schemaState";

const LEGACY = "::conn::";
type Row = {
  name: string;
  state: string;
  failure_count: number | null;
  last_failure_time: number | null;
  options: string | null;
};

function rank(state: string): number {
  return ["CLOSED", "DEGRADED", "HALF_OPEN", "OPEN"].indexOf(state);
}

function preferLegacy(old: Row, current: Row): boolean {
  const delta = rank(old.state) - rank(current.state);
  if (delta !== 0) return delta > 0;
  const oldTime = old.last_failure_time ?? -Infinity;
  const newTime = current.last_failure_time ?? -Infinity;
  if (oldTime !== newTime) return oldTime > newTime;
  return (old.failure_count ?? 0) > (current.failure_count ?? 0);
}

function splitCandidates(name: string): Array<{ provider: string; id: string }> {
  const candidates: Array<{ provider: string; id: string }> = [];
  for (let i = name.indexOf(LEGACY); i >= 0; i = name.indexOf(LEGACY, i + 1)) {
    const provider = name.slice(0, i);
    const id = name.slice(i + LEGACY.length);
    if (provider && id) candidates.push({ provider, id });
  }
  return candidates;
}

/** Called within the same transaction as the migration ledger write. */
export function migrateConnectionBreakerKeys(db: SqliteAdapter): void {
  if (!hasPhysicalTable(db, "domain_circuit_breakers")) return;
  const select =
    "SELECT name, state, failure_count, last_failure_time, options FROM domain_circuit_breakers";
  const rows = db.prepare<Row>(`${select} WHERE instr(name, ?) > 0`).all(LEGACY);
  if (rows.length === 0) return;
  const get = db.prepare<Row>(`${select} WHERE name = ?`);
  const insert = db.prepare(
    "INSERT INTO domain_circuit_breakers (name, state, failure_count, last_failure_time, options) VALUES (?, ?, ?, ?, ?)"
  );
  const replace = db.prepare(
    "UPDATE domain_circuit_breakers SET state = ?, failure_count = ?, last_failure_time = ?, options = ? WHERE name = ?"
  );
  const remove = db.prepare("DELETE FROM domain_circuit_breakers WHERE name = ?");
  const hasConnections = hasPhysicalTable(db, "provider_connections");
  const connections = hasConnections
    ? db.prepare<{ provider: string }>("SELECT provider FROM provider_connections WHERE id = ?")
    : null;
  const providerInUse = hasConnections
    ? db.prepare("SELECT 1 FROM provider_connections WHERE provider = ? LIMIT 1")
    : null;
  const providerNode = hasPhysicalTable(db, "provider_nodes")
    ? db.prepare("SELECT 1 FROM provider_nodes WHERE id = ?")
    : null;
  let unresolved = 0;
  for (const old of rows) {
    const candidates = splitCandidates(old.name);
    // A legacy collision governed every exact live connection sharing that old
    // key. Carry the state to each; do not guess ownership without an exact match.
    const matches = candidates.filter(({ provider, id }) => {
      const row = connections?.get(id);
      return row && (row.provider === provider || resolveProviderId(row.provider) === provider);
    });
    if (matches.length === 0) {
      unresolved += 1;
      continue;
    }
    for (const { provider, id } of matches) {
      const name = encodeConnectionCircuitBreakerName(resolveProviderId(provider), id);
      const current = get.get(name);
      if (!current)
        insert.run(name, old.state, old.failure_count, old.last_failure_time, old.options);
      else if (preferLegacy(old, current)) {
        replace.run(old.state, old.failure_count, old.last_failure_time, old.options, name);
      }
    }
    // If this was also a named provider, retain its provider-wide state.
    if (
      !getProviderById(old.name) &&
      !providerInUse?.get(old.name) &&
      !providerNode?.get(old.name)
    ) {
      remove.run(old.name);
    }
  }
  if (unresolved > 0) {
    migrationConsole.warn(
      `[Migration] Retained ${unresolved} unattributed legacy-looking breaker row(s) without reassigning them.`
    );
  }
}
