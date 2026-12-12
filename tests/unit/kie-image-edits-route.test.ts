// /v1/images/edits routes KIE models that take a source picture: the uploaded
// picture goes to KIE's file store and reaches createTask in the field the
// model documents. KIE text-to-image models stay rejected.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kie-edits-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "kie-edits-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");

const originalFetch = globalThis.fetch;
const originalSetTimeout = globalThis.setTimeout;
const REF = `data:image/png;base64,${Buffer.from([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]).toString("base64")}`;

function json(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await providersDb.createProviderConnection({
    provider: "kie",
    authType: "apikey",
    name: "kie-edits-test",
    apiKey: "kie-test-key",
    isActive: true,
    testStatus: "active",
  });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  globalThis.setTimeout = originalSetTimeout;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function post(body: Record<string, unknown>) {
  return imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

test("KIE Seedream 4.5 Edit: uploaded picture reaches createTask as input.image_urls", async () => {
  let created: Record<string, unknown> | null = null;
  let uploads = 0;
  globalThis.setTimeout = ((cb: () => void) => {
    cb();
    return 0;
  }) as unknown as typeof setTimeout;
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    const u = String(url);
    if (u === "https://kieai.redpandaai.co/api/file-base64-upload") {
      uploads += 1;
      return json({
        success: true,
        code: 200,
        data: { downloadUrl: "https://tmp.example/ref.png" },
      });
    }
    if (u === "https://api.kie.ai/api/v1/jobs/createTask") {
      created = JSON.parse(String(init.body));
      return json({ code: 200, data: { taskId: "kie-edit-task" } });
    }
    if (u.startsWith("https://api.kie.ai/api/v1/jobs/recordInfo")) {
      return json({
        code: 200,
        data: {
          state: "success",
          resultJson: JSON.stringify({ resultUrls: ["https://cdn.example.com/edited.png"] }),
        },
      });
    }
    throw new Error(`Unexpected URL: ${u}`);
  }) as typeof fetch;

  const response = await post({
    model: "kie/seedream/4.5-edit",
    prompt: "add a hat",
    images: [REF],
  });
  const body = (await response.json()) as { data?: Array<{ url?: string }> };
  globalThis.setTimeout = originalSetTimeout;

  assert.equal(response.status, 200);
  assert.equal(body.data?.[0]?.url, "https://cdn.example.com/edited.png");
  assert.equal(uploads, 1);
  assert.equal(created?.model, "seedream/4.5-edit");
  assert.deepEqual((created?.input as Record<string, unknown>).image_urls, [
    "https://tmp.example/ref.png",
  ]);
});

test("KIE single-picture edit models reject extra references", async () => {
  const response = await post({
    model: "kie/qwen/image-edit",
    prompt: "add a hat",
    images: [REF, REF.replace("AQID", "BAUG")],
  });
  assert.equal(response.status, 400);
});

test("KIE text-to-image models are still not edit targets", async () => {
  const response = await post({
    model: "kie/seedream/4.5-text-to-image",
    prompt: "add a hat",
    images: [REF],
  });
  assert.equal(response.status, 400);
  const body = (await response.json()) as { error: { message: string } };
  assert.match(body.error.message, /not supported for built-in provider "kie"/);
});
