import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { z } from "zod";

const dataDir = mkdtempSync(join(tmpdir(), "call-log-detail-"));
const previousDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { GET } = await import("../../src/app/api/usage/call-logs/[id]/route.ts");

before(async () => {
  await updateSettings({ requireLogin: false });
  const insert = getDbInstance().prepare(
    "INSERT INTO call_logs (id, timestamp, provider, model, status) VALUES (?, ?, 'fixture', ?, 200)"
  );
  for (const id of ["first", "second"]) insert.run(id, new Date().toISOString(), "model-" + id);
});

after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
  if (previousDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDir;
});

function detail(id: string) {
  return GET(new Request(`http://localhost/api/usage/call-logs/${id}`), {
    params: Promise.resolve({ id }),
  });
}

test("call log detail returns the entry selected by the resolved route ID", async () => {
  const response = await detail("second");
  assert.equal(response.status, 200);
  const entry = z.object({ id: z.string(), model: z.string() }).parse(await response.json());
  assert.deepEqual(entry, { id: "second", model: "model-second" });
});

test("call log detail returns 404 for an unknown ID", async () => {
  const response = await detail("missing");
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Log not found" });
});
