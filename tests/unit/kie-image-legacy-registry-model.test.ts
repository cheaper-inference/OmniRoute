// The legacy (per-model) KIE image endpoint puts the model id in the URL path. Only a model the
// registry lists may use it: any other id that would reach that branch is refused before a
// request leaves, and the registry model keeps its endpoint.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const tmpDir = mkdtempSync(join(tmpdir(), "omniroute-kie-legacy-registry-"));
process.env.DATA_DIR = tmpDir;

const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

async function run(model: string) {
  const originalFetch = globalThis.fetch;
  const urls: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    const stringUrl = String(url);
    urls.push(stringUrl);
    if (stringUrl.endsWith("/generate")) {
      return json({ code: 200, data: { taskId: "kie-task-1" } });
    }
    return json({
      code: 200,
      data: { status: "SUCCESS", response: { resultUrls: ["https://example.com/result.png"] } },
    });
  }) as typeof globalThis.fetch;
  try {
    const result = await handleImageGeneration({
      body: { model, prompt: "a lighthouse", size: "1:1", n: 1 },
      credentials: { apiKey: "kie-key" },
      log: null,
    });
    return { result, urls };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

for (const model of ["kie/veo", "kie/.-t2i.", "kie/..-t2i", "kie/.-i2i", "kie/-t2i"]) {
  test(`${model} is not a registry model: refused with 400 before any request`, async () => {
    const { result, urls } = await run(model);
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.deepEqual(urls, []);
  });
}

test("kie/gpt4o-image keeps its legacy endpoint", async () => {
  const { result, urls } = await run("kie/gpt4o-image");
  assert.equal(result.success, true);
  assert.equal(urls[0], "https://api.kie.ai/api/v1/gpt4o-image/generate");
  assert.match(
    urls[1],
    /^https:\/\/api\.kie\.ai\/api\/v1\/gpt4o-image\/record-info\?taskId=kie-task-1$/
  );
});

test.after(async () => {
  const coreDb = await import("../../src/lib/db/core.ts");
  const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  // The handler saves its call logs without awaiting them, and a save still in flight writes
  // call_logs/ into tmpDir while it is being removed (ENOTEMPTY).
  await closeCallLogSaves(5000);
  coreDb.resetDbInstance();
  rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
