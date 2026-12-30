import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const originalDir = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "image-job-options-"));
process.env.DATA_DIR = dir;
const { getImageLongJobOptions, resolveImageGenerationTimeoutMs } =
  await import("../../src/lib/images/imageGenerationLongJobs.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  if (originalDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDir;
  rmSync(dir, { recursive: true, force: true });
});

test("image job options respect the feature flag and resolve the timeout per connection", (t) => {
  const originalFlag = process.env.IMAGE_GENERATION_LONG_JOBS;
  const originalFetch = process.env.FETCH_TIMEOUT_MS;
  t.after(() => {
    if (originalFlag === undefined) delete process.env.IMAGE_GENERATION_LONG_JOBS;
    else process.env.IMAGE_GENERATION_LONG_JOBS = originalFlag;
    if (originalFetch === undefined) delete process.env.FETCH_TIMEOUT_MS;
    else process.env.FETCH_TIMEOUT_MS = originalFetch;
  });
  delete process.env.IMAGE_GENERATION_LONG_JOBS;
  assert.equal(getImageLongJobOptions(), null);
  process.env.IMAGE_GENERATION_LONG_JOBS = "true";
  process.env.FETCH_TIMEOUT_MS = "0";
  const options = getImageLongJobOptions();
  assert.ok(options);
  assert.equal(options.resolveTimeoutMs({ timeoutMs: 45000 }), 45000);
  assert.equal(options.resolveTimeoutMs({ timeoutMs: -1 }), 0);
  assert.equal(options.resolveTimeoutMs(null), 0);
});

test("blank central budgets allow the legacy timeout while an explicit request zero disables it", () => {
  const env = {
    FETCH_TIMEOUT_MS: "  ",
    REQUEST_TIMEOUT_MS: " ",
    OMNIROUTE_DEFAULT_FETCH_TIMEOUT_MS: "180000",
  };
  assert.equal(resolveImageGenerationTimeoutMs({ timeoutMs: 0 }, env), 180000);
  assert.equal(resolveImageGenerationTimeoutMs(undefined, { ...env, REQUEST_TIMEOUT_MS: "0" }), 0);
  assert.equal(env.FETCH_TIMEOUT_MS, "  ");
});
