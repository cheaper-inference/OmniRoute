import { randomUUID } from "node:crypto";
import type { SavingsRoute } from "@/shared/types/cheaperInferenceSavings";
import type { SqliteAdapter } from "./adapters/types";

type RouteKey = Pick<SavingsRoute, "provider" | "model">;
const routeKey = ({ provider, model }: RouteKey) => JSON.stringify([provider, model]);
const NS = "cheaperInferenceRoutes";

// One indexed read on eligible direct requests. The only value recorded per
// route is a connection ID. No API keys or copies of other routing settings.
export function lookupSavingsRoute(db: SqliteAdapter, provider: string, model: string) {
  const row = db
    .prepare<{ value: string }>("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(NS, routeKey({ provider, model }));
  return row?.value ? { provider: "cheaperinference", model, connectionId: row.value } : null;
}

export class SavingsConflict extends Error {}

/** Inside the provider's write transaction. A replaced key must pass a new
 * benchmark, even when the connection ID survives an edit or re-import. */
export function revokeSavingsOnCredentialEdit(
  db: { prepare(sql: string): { run(...params: string[]): unknown } },
  id: string,
  previous: Record<string, unknown>,
  changes: Record<string, unknown>
) {
  if (previous.provider !== "cheaperinference") return;
  if (!Object.hasOwn(changes, "apiKey") && changes.isActive !== false) return;
  db.prepare(
    "DELETE FROM key_value WHERE namespace = ? AND ((key LIKE '[%' AND value = ?) OR key IN ('lease', 'until'))"
  ).run(NS, id);
  db.prepare("INSERT OR REPLACE INTO key_value(namespace,key,value) VALUES (?, 'revision', ?)").run(
    NS,
    randomUUID()
  );
}

export function savingsRouteStore(db: SqliteAdapter) {
  const read = (key: string) =>
    db
      .prepare<{ value: string }>("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
      .get(NS, key)?.value;
  const write = (key: string, value: string) =>
    db
      .prepare("INSERT OR REPLACE INTO key_value(namespace, key, value) VALUES (?, ?, ?)")
      .run(NS, key, value);
  const revision = () => read("revision") ?? "initial";
  function snapshot() {
    const rows = db
      .prepare<{ key: string; value: string }>(
        `SELECT key, value FROM key_value
         WHERE namespace = ? AND (key NOT LIKE '[%' OR EXISTS (
           SELECT 1 FROM provider_connections c
           WHERE c.id = key_value.value AND c.provider = 'cheaperinference' AND c.is_active = 1
         ))`
      )
      .all(NS);
    const active: SavingsRoute[] = [];
    let version = "initial";
    for (const { key, value } of rows) {
      if (key === "revision") version = value;
      if (!key.startsWith("[")) continue;
      const [provider, model] = JSON.parse(key);
      active.push({ provider, model, targetModel: model });
    }
    return { revision: version, active };
  }
  function check(expected: string) {
    if (expected !== revision()) throw new SavingsConflict();
  }
  // Use a short lease across processes, never a SQLite transaction across network I/O.
  // Undo can invalidate an in-flight approval and a crashed worker can't lock out future runs.
  function reserve(expected: string) {
    const token = randomUUID();
    db.immediate(() => {
      check(expected);
      if (Number(read("until")) > Date.now()) throw new SavingsConflict();
      write("until", String(Date.now() + 60_000));
      write("lease", token);
    });
    return token;
  }
  function release(token: string) {
    db.immediate(() => {
      if (read("lease") === token) {
        db.prepare("DELETE FROM key_value WHERE namespace = ? AND key IN ('until', 'lease')").run(
          NS
        );
      }
    });
  }
  function enable(token: string, routes: SavingsRoute[], connectionId: string) {
    db.immediate(() => {
      if (read("lease") !== token || Number(read("until")) <= Date.now())
        throw new SavingsConflict();
      for (const route of routes) {
        if (route.model !== route.targetModel || !connectionId) throw new SavingsConflict();
        write(routeKey(route), connectionId);
      }
      write("revision", randomUUID());
      write("until", "0");
    });
  }
  function undo(expected: string) {
    db.immediate(() => {
      check(expected);
      db.prepare("DELETE FROM key_value WHERE namespace = ?").run(NS);
      write("revision", randomUUID());
    });
  }
  return { snapshot, reserve, release, enable, undo };
}
