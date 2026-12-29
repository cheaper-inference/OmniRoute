import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "fallback-chains-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { POST, DELETE } = await import("../../../src/app/api/fallback/chains/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

function send(method: "POST" | "DELETE", body: string) {
  const request = new Request("http://localhost/api/fallback/chains", {
    method,
    body,
    headers: { "Content-Type": "application/json" },
  });
  return method === "POST" ? POST(request) : DELETE(request);
}

test("fallback writes reject malformed JSON with the same body error", async () => {
  for (const method of ["POST", "DELETE"] as const) {
    const response = await send(method, "{");
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      error: {
        message: "Invalid request",
        details: [{ field: "body", message: "Invalid JSON body" }],
      },
    });
  }
});

test("registration requires a chain and deletion only needs the model", async () => {
  const model = "test-model";
  const modelOnly = JSON.stringify({ model });
  const missing = await send("POST", modelOnly);
  assert.equal(missing.status, 400);
  assert.equal((await missing.json()).error.details[0].field, "chain");
  const created = await send(
    "POST",
    JSON.stringify({ model, chain: [{ provider: "test-provider" }] })
  );
  assert.deepEqual(await created.json(), { success: true, model });
  const deleted = await send("DELETE", modelOnly);
  assert.deepEqual(await deleted.json(), { success: true, removed: true });
});
