import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("startup migrates durable OPEN keys and still blocks the connection", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-breaker-upgrade-"));
  const previous = process.env.DATA_DIR;
  process.env.DATA_DIR = dir;
  let close: (() => void) | undefined;
  try {
    const { getDbInstance, resetDbInstance } = await import("../../../src/lib/db/core.ts");
    close = resetDbInstance;
    const { connectionCircuitBreakerName } =
      await import("../../../open-sse/services/connectionCircuitBreaker.ts");
    const version = "20261216152100";
    const db = getDbInstance();
    db.prepare("DELETE FROM _omniroute_migrations WHERE version = ?").run(version);
    const insert = db.prepare(
      "INSERT INTO domain_circuit_breakers (name,state,failure_count,last_failure_time,options) VALUES (?,?,?,?,?)"
    );
    const legacy = "command-code::conn::raw ± ";
    const canonical = connectionCircuitBreakerName("cmd", "raw ± ");
    assert.equal(canonical, connectionCircuitBreakerName("command-code", "raw ± "));
    const options = JSON.stringify({ resetTimeout: 3_600_000, openCycleCount: 3 });
    const now = Date.now();
    insert.run(legacy, "OPEN", 5, now, options);
    insert.run(canonical, "CLOSED", 0, now + 1, null);
    insert.run("command-code", "OPEN", 9, now, null);
    insert.run("ambiguous::conn::x::conn::y", "OPEN", 4, now, null);
    const connection = db.prepare(
      "INSERT INTO provider_connections (id,provider,created_at,updated_at) VALUES (?,?,?,?)"
    );
    const timestamp = new Date(now).toISOString();
    connection.run("raw ± ", "cmd", timestamp, timestamp);
    connection.run("older-alias", "cmd", timestamp, timestamp);
    insert.run("cmd::conn::older-alias", "OPEN", 4, now, options);
    connection.run("raw::conn::id", "openai", timestamp, timestamp);
    connection.run("existing", "openai", timestamp, timestamp);
    const duplicate = "other::conn::double";
    connection.run("double", "other", timestamp, timestamp);
    connection.run("provider-wide", duplicate, timestamp, timestamp);
    const existingV2 = connectionCircuitBreakerName("openai", "existing");
    const retained = connectionCircuitBreakerName("openai", "retained");
    const longerTiming = JSON.stringify({
      resetTimeout: 120_000,
      openCycleCount: 4,
      backoffEscalationCount: 3,
    });
    connection.run("retained", "openai", timestamp, timestamp);
    insert.run(retained, "OPEN", 4, now, longerTiming);
    insert.run(
      "openai::conn::retained",
      "OPEN",
      5,
      now + 1,
      JSON.stringify({ resetTimeout: 30000, openCycleCount: 3 })
    );
    const retainedLegacy = connectionCircuitBreakerName("openai", "retained-legacy");
    connection.run("retained-legacy", "openai", timestamp, timestamp);
    insert.run("openai::conn::retained-legacy", "OPEN", 4, now, longerTiming);
    insert.run(
      retainedLegacy,
      "OPEN",
      5,
      now + 1,
      JSON.stringify({ resetTimeout: 30000, openCycleCount: 3 })
    );
    insert.run("openai::conn::raw::conn::id", "OPEN", 3, now, options);
    insert.run("openai::conn::existing", "CLOSED", 0, now + 1, null);
    insert.run(existingV2, "OPEN", 7, now, options);
    insert.run(duplicate, "OPEN", 2, now, null);
    insert.run("not-an-account::conn::name", "OPEN", 1, now, null);
    insert.run("v2:conn:arbitrary::conn::wide", "OPEN", 8, now, null);
    resetDbInstance();

    const upgraded = getDbInstance();
    const read = upgraded.prepare<{
      state: string;
      failure_count: number;
      last_failure_time: number;
      options: string;
    }>(
      "SELECT state,failure_count,last_failure_time,options FROM domain_circuit_breakers WHERE name = ?"
    );
    assert.equal(read.get(legacy), undefined);
    assert.equal(read.get("cmd::conn::older-alias"), undefined);
    assert.equal(read.get(connectionCircuitBreakerName("cmd", "older-alias"))?.state, "OPEN");
    assert.equal(read.get("openai::conn::raw::conn::id"), undefined);
    assert.equal(
      read.get(connectionCircuitBreakerName("openai", "raw::conn::id"))?.failure_count,
      3
    );
    assert.deepEqual(read.get(canonical), {
      state: "OPEN",
      failure_count: 5,
      last_failure_time: now,
      options,
    });
    assert.equal(read.get("command-code")?.failure_count, 9);
    assert.equal(read.get("ambiguous::conn::x::conn::y")?.failure_count, 4);
    assert.equal(read.get("not-an-account::conn::name")?.failure_count, 1);
    assert.equal(read.get("v2:conn:arbitrary::conn::wide")?.failure_count, 8);
    assert.equal(read.get("openai::conn::existing"), undefined);
    assert.equal(read.get(existingV2)?.failure_count, 7);
    assert.equal(read.get("openai::conn::retained"), undefined);
    assert.deepEqual(read.get(retained), {
      state: "OPEN",
      failure_count: 4,
      last_failure_time: now,
      options: longerTiming,
    });
    assert.equal(read.get("openai::conn::retained-legacy"), undefined);
    assert.deepEqual(read.get(retainedLegacy), {
      state: "OPEN",
      failure_count: 4,
      last_failure_time: now,
      options: longerTiming,
    });
    assert.equal(read.get(duplicate)?.failure_count, 2);
    assert.equal(read.get(connectionCircuitBreakerName("other", "double"))?.failure_count, 2);

    const { getCircuitBreaker } = await import("../../../src/shared/utils/circuitBreaker.ts");
    const breaker = getCircuitBreaker(canonical);
    assert.equal(breaker.getStatus().state, "OPEN");
    assert.equal(breaker.canExecute(), false);
    resetDbInstance();
    assert.equal(
      getDbInstance()
        .prepare<{ n: number }>("SELECT COUNT(*) AS n FROM _omniroute_migrations WHERE version = ?")
        .get(version)?.n,
      1
    );
  } finally {
    close?.();
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
