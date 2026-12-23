import type { SqliteAdapter } from "../adapters/types";
import { encodeConnectionCircuitBreakerName } from "../../../../open-sse/services/connectionCircuitBreaker";
import { getProviderById, resolveProviderId } from "../../../shared/constants/providers";
import { migrationConsole } from "./logger";
import { hasPhysicalTable } from "./schemaState";
import { persistedOpenDeadline } from "./connectionBreakerDeadline";

const LEGACY = "::conn::";
type Row = {
  name: string;
  state: string;
  failure_count: number | null;
  last_failure_time: number | null;
  options: string | null;
};
type Match = { provider: string; id: string };
type Statements = {
  get: { get(name: string): Row | undefined };
  insert: { run(...values: unknown[]): unknown };
  replace: { run(...values: unknown[]): unknown };
  remove: { run(name: string): unknown };
};
type OrphanChecks = {
  providerInUse: { get(name: string): unknown } | null;
  providerNode: { get(name: string): unknown } | null;
};

function rank(state: string): number {
  return ["CLOSED", "DEGRADED", "HALF_OPEN", "OPEN"].indexOf(state);
}

function preferLegacy(old: Row, current: Row): boolean {
  const delta = rank(old.state) - rank(current.state);
  if (delta !== 0) return delta > 0;
  if (old.state === "OPEN" && current.state === "OPEN") {
    const oldDeadline = persistedOpenDeadline(old.last_failure_time, old.options);
    const currentDeadline = persistedOpenDeadline(current.last_failure_time, current.options);
    if (oldDeadline !== currentDeadline) return oldDeadline > currentDeadline;
  }
  const oldTime = old.last_failure_time ?? -Infinity;
  const newTime = current.last_failure_time ?? -Infinity;
  if (oldTime !== newTime) return oldTime > newTime;
  return (old.failure_count ?? 0) > (current.failure_count ?? 0);
}

function splitCandidates(name: string): Match[] {
  const candidates: Match[] = [];
  for (let i = name.indexOf(LEGACY); i >= 0; i = name.indexOf(LEGACY, i + 1)) {
    const provider = name.slice(0, i);
    const id = name.slice(i + LEGACY.length);
    if (provider && id) candidates.push({ provider, id });
  }
  return candidates;
}

/**
 * A legacy collision governed every exact live connection sharing that old key. Carry the
 * state to each; do not guess ownership without an exact match.
 */
function liveOwners(
  old: Row,
  connections: { get(id: string): { provider: string } | undefined } | null
): Match[] {
  return splitCandidates(old.name).filter(({ provider, id }) => {
    const row = connections?.get(id);
    return row && (row.provider === provider || resolveProviderId(row.provider) === provider);
  });
}

/** Copy one complete row, favoring the stronger stored OPEN deadline before recency. */
function carryState(old: Row, match: Match, statements: Statements): void {
  const name = encodeConnectionCircuitBreakerName(resolveProviderId(match.provider), match.id);
  const current = statements.get.get(name);
  if (!current) {
    statements.insert.run(name, old.state, old.failure_count, old.last_failure_time, old.options);
    return;
  }
  if (preferLegacy(old, current)) {
    statements.replace.run(old.state, old.failure_count, old.last_failure_time, old.options, name);
  }
}

/** True when the old key named nothing else, so the legacy row may be dropped. */
function orphanedBeyondConnections(name: string, checks: OrphanChecks): boolean {
  if (getProviderById(name)) return false;
  if (checks.providerInUse?.get(name)) return false;
  return !checks.providerNode?.get(name);
}

/** Called within the same transaction as the migration ledger write. */
export function migrateConnectionBreakerKeys(db: SqliteAdapter): void {
  if (!hasPhysicalTable(db, "domain_circuit_breakers")) return;
  const select =
    "SELECT name, state, failure_count, last_failure_time, options FROM domain_circuit_breakers";
  const rows = db.prepare<Row>(`${select} WHERE instr(name, ?) > 0`).all(LEGACY);
  if (rows.length === 0) return;

  const statements: Statements = {
    get: db.prepare<Row>(`${select} WHERE name = ?`),
    insert: db.prepare(
      "INSERT INTO domain_circuit_breakers (name, state, failure_count, last_failure_time, options) VALUES (?, ?, ?, ?, ?)"
    ),
    replace: db.prepare(
      "UPDATE domain_circuit_breakers SET state = ?, failure_count = ?, last_failure_time = ?, options = ? WHERE name = ?"
    ),
    remove: db.prepare("DELETE FROM domain_circuit_breakers WHERE name = ?"),
  };

  const hasConnections = hasPhysicalTable(db, "provider_connections");
  const connections = hasConnections
    ? db.prepare<{ provider: string }>("SELECT provider FROM provider_connections WHERE id = ?")
    : null;
  const checks: OrphanChecks = {
    providerInUse: hasConnections
      ? db.prepare("SELECT 1 FROM provider_connections WHERE provider = ? LIMIT 1")
      : null,
    providerNode: hasPhysicalTable(db, "provider_nodes")
      ? db.prepare("SELECT 1 FROM provider_nodes WHERE id = ?")
      : null,
  };

  let unresolved = 0;
  for (const old of rows) {
    const matches = liveOwners(old, connections);
    if (matches.length === 0) {
      unresolved += 1;
      continue;
    }
    for (const match of matches) carryState(old, match, statements);
    // If this was also a named provider, retain its provider-wide state.
    if (orphanedBeyondConnections(old.name, checks)) statements.remove.run(old.name);
  }
  if (unresolved > 0) {
    migrationConsole.warn(
      `[Migration] Retained ${unresolved} unattributed legacy-looking breaker row(s) without reassigning them.`
    );
  }
}
