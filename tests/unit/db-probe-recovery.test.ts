import assert from "node:assert/strict";
import test from "node:test";

import { retryProbeIfTransient } from "../../src/lib/db/probeUtils.ts";

test("a transient SQLite probe retries read-only and closes the recovered adapter once", (t) => {
  const delays: number[] = [];
  t.mock.method(
    Atomics,
    "wait",
    (_view: unknown, _index: number, _value: number, timeout: number) => {
      delays.push(timeout);
      return "timed-out";
    }
  );
  const adapter = {
    driver: "test",
    open: true,
    close() {
      this.open = false;
    },
  };
  const attempts: unknown[] = [];
  const closed: unknown[] = [];
  const result = retryProbeIfTransient(
    "probe.sqlite",
    { errcode: 517 }, // SQLITE_BUSY_SNAPSHOT
    (file, options) => {
      attempts.push([file, options]);
      if (attempts.length === 1) throw new Error("database is busy");
      return adapter;
    },
    (db) => {
      closed.push(db);
      db?.close();
    }
  );

  assert.equal(result, "recovered");
  assert.deepEqual(delays, [500, 1000]);
  assert.deepEqual(attempts, [
    ["probe.sqlite", { readonly: true }],
    ["probe.sqlite", { readonly: true }],
  ]);
  assert.equal(closed.length, 1);
  assert.equal(closed[0], adapter);
  assert.equal(adapter.open, false);
});

test("read-only and permanent probe failures never reopen the database", () => {
  const open = () => assert.fail("unexpected reopen");
  const close = () => assert.fail("unexpected close");
  assert.equal(
    retryProbeIfTransient("probe.sqlite", { code: "SQLITE_READONLY_DBMOVED" }, open, close),
    "readonly"
  );
  assert.equal(
    retryProbeIfTransient("probe.sqlite", "SQLITE_NOTADB", open, close),
    "not_transient"
  );
});

test("restricted runtimes can recover when Atomics.wait throws", (t) => {
  t.mock.method(Atomics, "wait", () => {
    throw new TypeError("waiting is unavailable");
  });
  let now = 0;
  t.mock.method(Date, "now", () => (now += 250));
  const adapter = {
    driver: "test",
    open: true,
    close() {
      this.open = false;
    },
  };
  let elapsed = 0;
  const start = Date.now();
  const result = retryProbeIfTransient(
    "probe.sqlite",
    { code: "SQLITE_IOERR_READ" },
    () => {
      elapsed = now - start;
      return adapter;
    },
    (db) => db?.close()
  );
  assert.equal(result, "recovered");
  assert.ok(elapsed >= 500);
  assert.equal(adapter.open, false);
});
