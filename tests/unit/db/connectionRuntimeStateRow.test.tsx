// @vitest-environment node
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterAll, expect, it, vi } from "vitest";
import { getConnectionRuntimeState } from "@/lib/db/connectionRuntimeState";
import { resetDbInstance } from "@/lib/db/core";

vi.mock("@/lib/db/core", () => ({ getDbInstance: () => db, resetDbInstance: () => db.close() }));
const db = new DatabaseSync(":memory:");
afterAll(() => resetDbInstance());

it("defaults null counters without replacing nullable dates or mixing up circuit fields", () => {
  db.exec(
    "CREATE TABLE provider_connections (id TEXT PRIMARY KEY); INSERT INTO provider_connections VALUES ('c');"
  );
  db.exec(readFileSync("src/lib/db/migrations/140_connection_runtime_state.sql", "utf8"));
  db.exec(`INSERT INTO connection_runtime_state (connection_id,refresh_circuit_streak,warmup_circuit_streak,warmup_tokens_used,refresh_circuit_until,warmup_last_fail_at,updated_at)
 VALUES ('c',NULL,NULL,NULL,'2025-01-03','2025-01-01','2025-01-02')`);
  expect(getConnectionRuntimeState("missing")).toBeNull();
  expect(getConnectionRuntimeState("c")).toEqual({
    connectionId: "c",
    refreshCircuitStreak: 0,
    refreshCircuitUntil: "2025-01-03",
    refreshLastFailAt: null,
    warmupCircuitStreak: 0,
    warmupCircuitUntil: null,
    warmupLastFailAt: "2025-01-01",
    lastWarmupAt: null,
    lastWarmupResult: null,
    warmupTokensUsed: 0,
    updatedAt: "2025-01-02",
  });
});
