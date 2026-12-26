/**
 * Regression tests: the cloud-agent v1 API must answer 400 (not 500) when a POST
 * body is not valid JSON, and keep its CORS headers on that 400.
 *
 * Before the fix, POST /api/v1/agents/credentials, /api/v1/agents/tasks and
 * /api/v1/agents/tasks/[id] called `await request.json()` inside the handler's
 * outer try, whose catch answers a generic 500.
 *
 * Auth setup mirrors tests/unit/api-malformed-json-400.test.ts: a temp DATA_DIR
 * with no configured password makes requireManagementAuth() a no-op.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cloud-agent-json-400-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;
const ORIGINAL_CORS_ALLOWED_ORIGINS = process.env.CORS_ALLOWED_ORIGINS;

const ALLOWED_ORIGIN = "https://app.example.com";
const TASK_URL = "http://localhost/api/v1/agents/tasks/missing";

process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.INITIAL_PASSWORD; // auth not required
process.env.CORS_ALLOWED_ORIGINS = ALLOWED_ORIGIN;

const core = await import("../../src/lib/db/core.ts");
const credentialsRoute = await import("../../src/app/api/v1/agents/credentials/route.ts");
const tasksRoute = await import("../../src/app/api/v1/agents/tasks/route.ts");
const taskRoute = await import("../../src/app/api/v1/agents/tasks/[id]/route.ts");

type RouteRequest = Parameters<typeof credentialsRoute.POST>[0];
type ErrorBody = { error?: string };

function postRequest(url: string, body: string): RouteRequest {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json", origin: ALLOWED_ORIGIN },
    body,
  }) as RouteRequest;
}

function taskParams() {
  return { params: Promise.resolve({ id: "missing" }) };
}

async function assertInvalidJson400(res: Response) {
  assert.equal(res.status, 400, "a non-JSON body must yield 400, not 500");
  assert.equal(res.headers.get("access-control-allow-origin"), ALLOWED_ORIGIN);
  assert.equal(((await res.json()) as ErrorBody).error, "Invalid JSON body");
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });

  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;

  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;

  if (ORIGINAL_CORS_ALLOWED_ORIGINS === undefined) delete process.env.CORS_ALLOWED_ORIGINS;
  else process.env.CORS_ALLOWED_ORIGINS = ORIGINAL_CORS_ALLOWED_ORIGINS;
});

test("POST /api/v1/agents/credentials — malformed JSON body returns 400 with CORS headers", async () => {
  const res = await credentialsRoute.POST(
    postRequest("http://localhost/api/v1/agents/credentials", "not-json")
  );
  await assertInvalidJson400(res);
});

test("POST /api/v1/agents/credentials — well-formed invalid body still fails validation", async () => {
  const res = await credentialsRoute.POST(
    postRequest("http://localhost/api/v1/agents/credentials", JSON.stringify({ apiKey: "" }))
  );
  assert.equal(res.status, 400);
  assert.equal(((await res.json()) as ErrorBody).error, "Validation failed");
});

test("POST /api/v1/agents/tasks — malformed JSON body returns 400 with CORS headers", async () => {
  const res = await tasksRoute.POST(
    postRequest("http://localhost/api/v1/agents/tasks", "not-json")
  );
  await assertInvalidJson400(res);
});

test("POST /api/v1/agents/tasks — well-formed invalid body still fails validation", async () => {
  const res = await tasksRoute.POST(
    postRequest("http://localhost/api/v1/agents/tasks", JSON.stringify({ prompt: "" }))
  );
  assert.equal(res.status, 400);
  assert.equal(((await res.json()) as ErrorBody).error, "Validation failed");
});

test("POST /api/v1/agents/tasks/[id] — malformed JSON body returns 400 with CORS headers", async () => {
  const res = await taskRoute.POST(postRequest(TASK_URL, "not-json"), taskParams());
  await assertInvalidJson400(res);
});

test("POST /api/v1/agents/tasks/[id] — well-formed body still reaches the task lookup (404)", async () => {
  const body = JSON.stringify({ action: "cancel" });
  const res = await taskRoute.POST(postRequest(TASK_URL, body), taskParams());
  assert.equal(res.status, 404);
  assert.equal(((await res.json()) as ErrorBody).error, "Task not found");
});
