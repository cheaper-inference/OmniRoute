import Module from "node:module";
import { createInterface } from "node:readline";

// Exercise the real fallback branch, replacing only optional-driver availability.
if (process.env.QUARANTINE_TEST_DRIVER === "node:sqlite") {
  const originalLoad: unknown = Reflect.get(Module, "_load");
  if (typeof originalLoad !== "function") throw new Error("Synthetic driver loader unavailable");
  Reflect.set(Module, "_load", function (this: unknown, name: string, ...args: unknown[]) {
    if (name === "better-sqlite3") throw new Error("Synthetic optional driver absence");
    return Reflect.apply(originalLoad, this, [name, ...args]);
  });
}

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { quarantineConnection } = await import("../../src/lib/db/securityQuarantine.ts");
const db = getDbInstance();
// The readiness check runs inside the guard below so a mismatch still closes the
// handle; a throw at module scope would leave the database open for the process.
function assertSyntheticDriver(): void {
  if (db.driver !== process.env.QUARANTINE_TEST_DRIVER) {
    throw new Error(
      `Synthetic driver mismatch: expected ${process.env.QUARANTINE_TEST_DRIVER}, got ${db.driver}`
    );
  }
}
const actor = { kind: "cli", id: "cli" } as const;
const tables = [
  "security_quarantine_incidents",
  "security_origin_locks",
  "security_connection_locks",
  "security_quarantine_audit",
  "security_quarantine_audit_members",
  "provider_connections",
  "domain_circuit_breakers",
];
function emit(message: object) {
  process.stdout.write(`QUARANTINE_TEST ${JSON.stringify(message)}\n`);
}
function snapshot() {
  return Object.fromEntries(
    tables.map((table) => [table, db.prepare(`SELECT * FROM ${table} ORDER BY 1`).all()])
  );
}
const lines = createInterface({ input: process.stdin });
try {
  // Inside the guard: a driver mismatch must still reach the cleanup below.
  assertSyntheticDriver();
  emit({
    event: "ready",
    driver: db.driver,
    busyTimeout: db.pragma("busy_timeout", { simple: true }),
    name: db.name,
    pid: process.pid,
  });
  for await (const line of lines) {
    const command: string = JSON.parse(line);
    if (command === "stop") break;
    if (command === "seed") {
      db.prepare(
        "INSERT INTO provider_connections (id, provider, is_active, provider_specific_data, created_at, updated_at) VALUES ('observed', 'openai', 1, ?, '2026-12-11', '2026-12-11')"
      ).run(JSON.stringify({ baseUrl: "https://concurrent.example/v1" }));
      emit({ event: "seeded" });
    } else if (command === "hold") {
      db.exec("BEGIN IMMEDIATE");
      emit({ event: "held" });
    } else if (command === "release") {
      db.exec("COMMIT");
      emit({ event: "released" });
    } else if (command === "snapshot") {
      emit({ event: "snapshot", value: snapshot() });
    } else if (command === "quarantine") {
      emit({ event: "attempting" });
      const start = performance.now();
      try {
        const value = quarantineConnection({
          connectionId: "observed",
          reason: "Concurrent isolation",
          actor,
        });
        emit({ event: "result", status: "committed", value, elapsedMs: performance.now() - start });
      } catch (error: unknown) {
        if (!(error instanceof Error) || !("code" in error) || !("status" in error)) throw error;
        emit({
          event: "result",
          status: "refused",
          code: error.code,
          message: error.message,
          httpStatus: error.status,
          elapsedMs: performance.now() - start,
        });
      }
    } else throw new Error("Unknown synthetic worker command");
  }
} finally {
  lines.close();
  try {
    if (db.inTransaction) db.exec("ROLLBACK");
  } finally {
    // Reset even when the rollback itself fails, so the handle never leaks.
    resetDbInstance();
  }
}
