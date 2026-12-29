/**
 * Regression tests: the webhooks API must answer 400 (not 500) when the request
 * body is not valid JSON.
 *
 * Before the fix, POST /api/webhooks and PUT /api/webhooks/[id] called
 * `await request.json()` inside the handler's outer try, whose catch answers 500.
 *
 * Auth setup mirrors tests/unit/api-malformed-json-400.test.ts: a temp DATA_DIR
 * with no configured password makes requireManagementAuth() a no-op.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-webhooks-json-400-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;

process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.INITIAL_PASSWORD; // auth not required

const core = await import("../../src/lib/db/core.ts");
const webhooksDb = await import("../../src/lib/db/webhooks.ts");
const webhooksRoute = await import("../../src/app/api/webhooks/route.ts");
const webhookByIdRoute = await import("../../src/app/api/webhooks/[id]/route.ts");

const COLLECTION_URL = "http://localhost/api/webhooks";
const HOOK_URL = "https://hooks.example.com/omniroute";

type ErrorBody = {
  error?: { message?: string; details?: Array<{ field: string; message: string }> };
};

function bodyRequest(url: string, method: "POST" | "PUT", body: string): Request {
  return new Request(url, {
    method,
    headers: { "content-type": "application/json" },
    body,
  });
}

function put(id: string, body: string): Promise<Response> {
  return webhookByIdRoute.PUT(bodyRequest(`${COLLECTION_URL}/${id}`, "PUT", body), {
    params: Promise.resolve({ id }),
  });
}

async function assertInvalidJson400(res: Response) {
  assert.equal(res.status, 400, "a non-JSON body must yield 400, not 500");
  const { error } = (await res.json()) as ErrorBody;
  assert.equal(error?.message, "Invalid request");
  assert.deepEqual(error?.details, [{ field: "body", message: "Invalid JSON body" }]);
}

async function assertNamesField(res: Response, field: string) {
  assert.equal(res.status, 400);
  const { error } = (await res.json()) as ErrorBody;
  assert.equal(error?.message, "Invalid request");
  assert.deepEqual(
    error?.details?.map((detail) => detail.field),
    [field]
  );
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });

  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;

  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;
});

test("POST /api/webhooks — malformed JSON body returns 400", async () => {
  const res = await webhooksRoute.POST(bodyRequest(COLLECTION_URL, "POST", "not-json"));
  await assertInvalidJson400(res);
});

test("POST /api/webhooks — well-formed bodies are still validated and created", async () => {
  const invalid = JSON.stringify({ url: HOOK_URL, enabled: "yes" });
  await assertNamesField(
    await webhooksRoute.POST(bodyRequest(COLLECTION_URL, "POST", invalid)),
    "enabled"
  );

  const valid = JSON.stringify({ url: HOOK_URL });
  const res = await webhooksRoute.POST(bodyRequest(COLLECTION_URL, "POST", valid));
  assert.equal(res.status, 201);
});

test("PUT /api/webhooks/[id] — malformed JSON body returns 400", async () => {
  const webhook = webhooksDb.createWebhook({ url: HOOK_URL, description: "before" });
  await assertInvalidJson400(await put(webhook.id, "not-json"));
});

test("PUT /api/webhooks/[id] — well-formed bodies are still validated and saved", async () => {
  const webhook = webhooksDb.createWebhook({ url: HOOK_URL, description: "before" });
  await assertNamesField(await put(webhook.id, JSON.stringify({ enabled: "yes" })), "enabled");

  const res = await put(webhook.id, JSON.stringify({ description: "after" }));
  assert.equal(res.status, 200);
  assert.equal(webhooksDb.getWebhook(webhook.id)?.description, "after");
});
