import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { z } from "zod";

const dataDir = mkdtempSync(join(tmpdir(), "pricing-requests-"));
const previousDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { PATCH, DELETE } = await import("../../src/app/api/pricing/route.ts");
const url = "http://localhost/api/pricing";

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
  if (previousDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDir;
});

function patch(body: string) {
  return PATCH(
    new Request(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body })
  );
}

test("pricing PATCH distinguishes malformed JSON from invalid prices", async () => {
  const malformed = await patch("{");
  assert.equal(malformed.status, 400);
  assert.deepEqual(await malformed.json(), {
    error: {
      message: "Invalid request",
      details: [{ field: "body", message: "Invalid JSON body" }],
    },
  });
  const invalid = await patch(JSON.stringify({ fixture: { first: { input: -1 } } }));
  assert.equal(invalid.status, 400);
  const { error } = z.object({ error: z.string() }).parse(await invalid.json());
  assert.match(error, /input/);
});

test("pricing DELETE resets only the requested model", async () => {
  const prices = { first: { input: 1 }, second: { input: 2 } };
  const schema = z.object({ fixture: z.record(z.string(), z.looseObject({ input: z.number() })) });
  const saved = await patch(JSON.stringify({ fixture: prices }));
  assert.equal(saved.status, 200);
  assert.deepEqual(schema.parse(await saved.json()).fixture, prices);
  const reset = await DELETE(
    new Request(url + "?provider=fixture&model=first", { method: "DELETE" })
  );
  assert.equal(reset.status, 200);
  assert.deepEqual(schema.parse(await reset.json()).fixture, { second: prices.second });
});
