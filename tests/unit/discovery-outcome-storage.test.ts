import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const directory = mkdtempSync(join(tmpdir(), "discovery-outcome-"));
const previous = process.env.DATA_DIR;
process.env.DATA_DIR = directory;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { recordDiscoveryOutcome } =
  await import("../../src/app/api/providers/[id]/models/discovery/discoveryOutcome.ts");

test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(directory, { recursive: true, force: true });
});

test("live results without both connection identifiers skip storage", (t) => {
  const db = getDbInstance();
  const prepare = t.mock.method(db, "prepare");
  for (const identity of [
    { provider: "example" },
    { connectionId: "one" },
    { provider: "", connectionId: "one" },
    { provider: "example", connectionId: 1 },
  ]) {
    recordDiscoveryOutcome({ source: "api", ...identity });
  }
  assert.equal(prepare.mock.callCount(), 0);
});

test("a storage failure is logged without failing discovery", (t) => {
  const failure = new Error("storage unavailable");
  t.mock.method(getDbInstance(), "prepare", () => {
    throw failure;
  });
  const logged = t.mock.method(console, "error", () => {});
  assert.doesNotThrow(() =>
    recordDiscoveryOutcome({
      provider: "example",
      connectionId: "one",
      source: "upstream",
    })
  );
  assert.equal(logged.mock.callCount(), 1);
  assert.deepEqual(logged.mock.calls[0].arguments, [
    "Failed to store the discovery outcome:",
    failure,
  ]);
});
