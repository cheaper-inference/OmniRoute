/**
 * An end date without a time covers that whole UTC day in the compliance audit log. It was read as
 * midnight, so every entry of the last day was left out.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-audit-end-day-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const auditLog = await import("../../src/app/api/compliance/audit-log/route.ts");

const [FIRST, LAST, NEXT] = ["2026-06-12", "2026-06-13", "2026-06-14"];
const EVENTS = [
  `${FIRST}T10:00:00.000Z`,
  `${LAST}T00:00:00.000Z`,
  `${LAST}T14:00:00.000Z`,
  `${LAST}T23:59:59.999Z`,
  `${NEXT}T00:00:00.000Z`,
];

test.before(() => {
  core.getDbInstance();
  compliance.initAuditLog();
  for (const createdAt of EVENTS) {
    assert.ok(compliance.logAuditEvent({ action: "period.test", actor: "admin", createdAt }));
  }
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Timestamps the route lists, oldest first; the total header must agree with the list. */
async function list(query: Record<string, string>) {
  const params = new URLSearchParams({ action: "period.test", ...query });
  const response = await auditLog.GET(
    new Request(`http://localhost/api/compliance/audit-log?${params}`)
  );
  assert.equal(response.status, 200);
  const rows = (await response.json()) as Array<{ timestamp: string }>;
  assert.equal(Number(response.headers.get("x-total-count")), rows.length);
  return rows.map((row) => row.timestamp).sort();
}

for (const [start, end] of [
  ["from", "to"],
  ["since", "until"],
]) {
  test(`${end}: a date alone includes that whole day and nothing after it`, async () => {
    assert.deepEqual(await list({ [start]: FIRST, [end]: LAST }), EVENTS.slice(0, 4));
  });

  test(`${end}: the same day as start and end is that day`, async () => {
    assert.deepEqual(await list({ [start]: LAST, [end]: LAST }), EVENTS.slice(1, 4));
  });

  test(`${end}: an end with a time stops at that time`, async () => {
    assert.deepEqual(
      await list({ [start]: FIRST, [end]: `${LAST}T12:00:00.000Z` }),
      EVENTS.slice(0, 2)
    );
    assert.deepEqual(
      await list({ [start]: FIRST, [end]: `${LAST}T00:00:00.000Z` }),
      EVENTS.slice(0, 2)
    );
  });
}

test("without an end every entry after the start is listed", async () => {
  assert.deepEqual(await list({ from: LAST }), EVENTS.slice(1));
});
