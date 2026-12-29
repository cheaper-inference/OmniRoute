import assert from "node:assert/strict";
import test from "node:test";

const previousCaches = Object.getOwnPropertyDescriptor(globalThis, "caches");
Object.defineProperty(globalThis, "caches", { value: {}, configurable: true });
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  if (previousCaches) Object.defineProperty(globalThis, "caches", previousCaches);
  else Reflect.deleteProperty(globalThis, "caches");
});

test("cloud bootstrap installs the latest quota window index without disk migrations", () => {
  assert.equal(core.isCloud, true);
  const db = core.getDbInstance();
  assert.ok(
    db
      .prepare("SELECT 1 FROM pragma_index_list('quota_snapshots') WHERE name = ?")
      .get("idx_quota_snapshots_conn_window_latest")
  );
});
