import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-edit-no-base-url-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET ||= "image-edit-no-base-url-test-secret";
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/images/edits/route.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

const originalFetch = globalThis.fetch;
const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1]);
const image = "data:image/png;base64," + Buffer.from(png).toString("base64");
const testKey = ["sk", "test", "0000"].join("-");
const nodeBaseUrl = "https://node.example/v1";

test.before(async () => {
  await createProviderConnection({
    provider: "other-provider",
    authType: "apikey",
    name: "other-provider",
    apiKey: testKey,
    isActive: true,
    testStatus: "active",
  });
  await createProviderNode({
    id: "openai-compatible-edit-node",
    type: "openai-compatible",
    name: "edit node",
    prefix: "edit-node",
    baseUrl: nodeBaseUrl,
  });
  await createProviderConnection({
    provider: "openai-compatible-edit-node",
    authType: "apikey",
    name: "edit node",
    apiKey: testKey,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: nodeBaseUrl },
  });
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(async () => {
  await waitForCallLogSaves(5000);
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
});

function editRequest(model: string) {
  return new Request("http://localhost/api/v1/images/edits", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model, prompt: "edit this", image }),
  });
}

function recordFetch() {
  const calls: { url: string; auth: string }[] = [];
  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    calls.push({ url: request.url, auth: request.headers.get("authorization") ?? "" });
    return Response.json({ data: [{ b64_json: "ZWRpdGVk" }] });
  };
  return calls;
}

test("an image edit for a provider without an images base URL is refused and sends nothing", async () => {
  const calls = recordFetch();
  const response = await POST(editRequest("other-provider/some-model"));
  const body = (await response.json()) as { error: { message: string } };

  assert.equal(response.status, 501);
  assert.match(body.error.message, /Image edits are not configured for provider: other-provider/);
  assert.deepEqual(calls, []);
});

test("an image edit for a node with a base URL still goes to that node", async () => {
  const calls = recordFetch();
  const response = await POST(editRequest("edit-node/some-model"));

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, nodeBaseUrl + "/images/edits");
  assert.equal(calls[0].auth, "Bearer " + testKey);
});
