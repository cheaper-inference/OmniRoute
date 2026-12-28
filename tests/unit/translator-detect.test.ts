import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "translator-detect-"));
process.env.DATA_DIR = dataDir;
const { POST } = await import("../../src/app/api/translator/detect/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
});

function detect(body: string) {
  return POST(
    new Request("http://localhost/api/translator/detect", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
    })
  );
}

test("detect recognizes Responses input", async () => {
  const response = await detect(JSON.stringify({ body: { input: "hello" } }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true, format: "openai-responses" });
});

test("detect reports malformed JSON before schema validation", async () => {
  const response = await detect("{");
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    error: {
      message: "Invalid request",
      details: [{ field: "body", message: "Invalid JSON body" }],
    },
  });
});

test("detect rejects an empty request payload", async () => {
  const response = await detect('{"body":{}}');
  assert.equal(response.status, 400);
  assert.partialDeepStrictEqual(await response.json(), { success: false });
});
