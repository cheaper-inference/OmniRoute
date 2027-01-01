import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const testDir = fs.mkdtempSync(path.join(os.tmpdir(), "omr-messages-envelope-"));
process.env.HOME = testDir;
process.env.DATA_DIR = path.join(testDir, "data");
process.env.REQUIRE_API_KEY = "false";
process.env.OMNIROUTE_SEMANTIC_CACHE_PRUNE_INTERVAL_MS = "0";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  fs.rmSync(testDir, { recursive: true, force: true });
});

const { POST: postMessages } = await import("../../src/app/api/v1/messages/route.ts");
const { POST: postChat } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { withAnthropicErrorType } = await import("../../src/shared/utils/anthropicErrorEnvelope.ts");

const post = (handler: (request: Request) => Promise<Response>, url: string, body: object) =>
  handler(
    new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );

test("an OR-made error on /v1/messages carries the Anthropic top-level type", async () => {
  const response = await post(postMessages, "http://localhost/v1/messages", {
    model: "messages-envelope-nonexistent-model",
    max_tokens: 32,
    messages: [{ role: "user", content: "hi" }],
    stream: false,
  });
  const body = (await response.json()) as {
    type?: string;
    error?: { type?: string; code?: string; message?: string };
  };
  assert.equal(response.status, 404);
  assert.equal(body.type, "error");
  assert.equal(body.error?.code, "model_not_found");
  assert.equal(typeof body.error?.type, "string");
  assert.equal(typeof body.error?.message, "string");
});

test("a missing model on /v1/messages is an Anthropic-shaped 400", async () => {
  const response = await post(postMessages, "http://localhost/v1/messages", {
    max_tokens: 32,
    messages: [{ role: "user", content: "hi" }],
  });
  const body = (await response.json()) as { type?: string; error?: { message?: string } };
  assert.equal(response.status, 400);
  assert.equal(body.type, "error");
  assert.equal(typeof body.error?.message, "string");
});

test("the same error on /v1/chat/completions keeps the OpenAI shape", async () => {
  const response = await post(postChat, "http://localhost/v1/chat/completions", {
    model: "messages-envelope-nonexistent-model",
    messages: [{ role: "user", content: "hi" }],
    stream: false,
  });
  const body = (await response.json()) as Record<string, unknown>;
  assert.equal(response.status, 404);
  assert.equal("type" in body, false);
});

const json = (body: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(body), {
    status: 429,
    headers: { "Content-Type": "application/json", "Retry-After": "30", "X-Probe": "kept" },
    ...init,
  });

test("withAnthropicErrorType keeps status, Retry-After and other headers, and the error fields", async () => {
  const wrapped = withAnthropicErrorType(
    json({ error: { message: "cooling down", type: "rate_limit_error", code: "model_cooldown" } })
  );
  assert.equal(await wrapped.then((r) => r.status), 429);
  const response = await wrapped;
  assert.equal(response.headers.get("retry-after"), "30");
  assert.equal(response.headers.get("x-probe"), "kept");
  assert.deepEqual(await response.json(), {
    type: "error",
    error: { message: "cooling down", type: "rate_limit_error", code: "model_cooldown" },
  });
});

test("withAnthropicErrorType drops the original Content-Length of the smaller body", async () => {
  const original = JSON.stringify({ error: { message: "cooling down" } });
  const response = await withAnthropicErrorType(
    json(JSON.parse(original), {
      headers: {
        "Content-Type": "application/json",
        "Content-Length": String(Buffer.byteLength(original)),
        "Retry-After": "30",
      },
    })
  );
  assert.equal(response.headers.get("content-length"), null);
  assert.equal(response.headers.get("retry-after"), "30");
  assert.deepEqual(await response.json(), { type: "error", error: { message: "cooling down" } });
});

test("withAnthropicErrorType leaves every other response as it is", async () => {
  const ok = new Response(JSON.stringify({ id: "msg_1" }), { status: 200 });
  const anthropic = json({ type: "error", error: { type: "overloaded_error", message: "busy" } });
  const upstreamShape = json({ message: "plain upstream text" });
  const sse = new Response("data: {}\n\n", {
    status: 503,
    headers: { "Content-Type": "text/event-stream" },
  });
  const text = new Response("Bad Gateway", {
    status: 502,
    headers: { "Content-Type": "text/plain" },
  });
  for (const response of [ok, anthropic, upstreamShape, sse, text]) {
    assert.equal(await withAnthropicErrorType(response), response);
  }
});

test("trusted budget aggregate has Anthropic api_error, but identical upstream body is not promoted", async () => {
  const { toAnthropicErrorResponse } =
    await import("../../src/shared/utils/anthropicErrorEnvelope.ts");
  const { markLocalModelPolicyResponse, isLocalModelPolicyResponse } =
    await import("../../open-sse/services/resolvedModelAccess.ts");
  const payload = {
    error: {
      message: "Budget Rules are temporarily unavailable.",
      type: "server_error",
      code: "budget_unavailable",
    },
  };
  const trusted = await toAnthropicErrorResponse(
    markLocalModelPolicyResponse(json(payload, { status: 503 }))
  );
  assert.equal(trusted.status, 503);
  assert.equal(isLocalModelPolicyResponse(trusted), true);
  assert.deepEqual(await trusted.json(), {
    type: "error",
    error: { ...payload.error, type: "api_error" },
  });
  const forged = await toAnthropicErrorResponse(json(payload, { status: 503 }));
  assert.equal(isLocalModelPolicyResponse(forged), false);
  assert.deepEqual(await forged.json(), { type: "error", ...payload });
});
