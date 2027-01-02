import test from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { z } from "zod";

const pipelinePreview = z.object({
  mode: z.string(),
  engineBreakdown: z.array(z.object({ engine: z.string() })),
});

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "preview-pipe-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET ?? "test-secret-32-chars-min-aaaaaaaa";
delete process.env.INITIAL_PASSWORD;
const core = await import("../../../src/lib/db/core.ts");
const route = await import("../../../src/app/api/compression/preview/route.ts");
function makeReq(body: unknown) {
  return new Request("http://localhost/api/compression/preview", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
test.beforeEach(() => core.resetDbInstance());
test.after(() => {
  core.resetDbInstance();
  rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
test("pipeline runs the engines in the GIVEN order (reversed vs default rtk→caveman)", async () => {
  const text =
    "$ pytest\ntests/a.py ....\nbasically what I mean is that you should loop through them one by one";
  const res = await route.POST(
    makeReq({ messages: [{ role: "user", content: text }], pipeline: ["caveman", "rtk"] })
  );
  assert.equal(res.status, 200);
  const body = pipelinePreview.parse(await res.json());
  assert.equal(body.mode, "stacked");
  assert.deepEqual(
    body.engineBreakdown.map((step) => step.engine),
    ["caveman", "rtk"]
  );
});

test("pipeline runs session-dedup and headroom instead of the default engines", async () => {
  const res = await route.POST(
    makeReq({
      messages: [{ role: "user", content: "x".repeat(80) }],
      pipeline: ["session-dedup", "headroom"],
    })
  );
  assert.equal(res.status, 200); // would be 400 if it went through the strict config schema
  const body = pipelinePreview.parse(await res.json());
  assert.equal(body.mode, "stacked");
  assert.deepEqual(
    body.engineBreakdown.map((step) => step.engine),
    ["session-dedup", "headroom"]
  );
});
