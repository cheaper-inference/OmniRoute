/**
 * Regression tests: the middleware hooks API must answer 400 (not 500) when the
 * request body is not valid JSON.
 *
 * Before the fix, POST /api/middleware/hooks and PUT /api/middleware/hooks/[name]
 * called `await request.json()` inside the handler's outer try, whose catch answers 500.
 *
 * Auth setup mirrors tests/unit/webhooks-malformed-json-400.test.ts: a temp DATA_DIR
 * with no configured password makes requireManagementAuth() a no-op.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hooks-json-400-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;

process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.INITIAL_PASSWORD; // auth not required

const core = await import("../../src/lib/db/core.ts");
const { getMiddlewareHook } = await import("../../src/lib/db/middleware.ts");
const { clearAllHooks } = await import("../../src/lib/middleware/registry.ts");
const hooksRoute = await import("../../src/app/api/middleware/hooks/route.ts");
const hookByNameRoute = await import("../../src/app/api/middleware/hooks/[name]/route.ts");

const COLLECTION_URL = "http://localhost/api/middleware/hooks";
const HOOK_CODE = "return {};";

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

function post(body: string): Promise<Response> {
  return hooksRoute.POST(bodyRequest(COLLECTION_URL, "POST", body));
}

function put(name: string, body: string): Promise<Response> {
  return hookByNameRoute.PUT(bodyRequest(`${COLLECTION_URL}/${name}`, "PUT", body), {
    params: Promise.resolve({ name }),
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
  clearAllHooks();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });

  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;

  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;
});

test("POST /api/middleware/hooks — malformed JSON body returns 400", async () => {
  await assertInvalidJson400(await post("not-json"));
});

test("POST /api/middleware/hooks — well-formed bodies are still validated and created", async () => {
  await assertNamesField(await post(JSON.stringify({ name: "no-code" })), "code");

  const res = await post(JSON.stringify({ name: "created", code: HOOK_CODE }));
  assert.equal(res.status, 201);
  assert.equal(getMiddlewareHook("created")?.code, HOOK_CODE);
});

test("PUT /api/middleware/hooks/[name] — malformed JSON body returns 400", async () => {
  await assertInvalidJson400(await put("any-hook", "not-json"));
});

test("PUT /api/middleware/hooks/[name] — well-formed bodies are still validated and saved", async () => {
  const created = await post(JSON.stringify({ name: "edited", code: HOOK_CODE }));
  assert.equal(created.status, 201);

  await assertNamesField(await put("edited", JSON.stringify({ enabled: "yes" })), "enabled");

  const res = await put("edited", JSON.stringify({ description: "after" }));
  assert.equal(res.status, 200);
  assert.equal(getMiddlewareHook("edited")?.description, "after");
});
