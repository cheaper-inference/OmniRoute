// @ts-nocheck
// #22416: every t3.chat request ends in "t3.chat rate limited. Wait and retry." and nothing
// says why. The executor answers a non-2xx reply without reading its body, so whatever
// t3.chat said (a plan limit, a model the account cannot use, a blocked request) is lost.
import test from "node:test";
import assert from "node:assert/strict";

const { T3ChatWebExecutor } = await import("../../open-sse/executors/t3-chat-web.ts");

const CREDENTIALS = { apiKey: "convex-session-id=synthetic-session; sessionToken=synthetic" };

async function runWithUpstream(t, status, body, contentType) {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(body, { status, headers: { "Content-Type": contentType } })
  );
  const result = await new T3ChatWebExecutor().execute({
    model: "gpt-4o",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: true,
    credentials: CREDENTIALS,
    signal: AbortSignal.timeout(5000),
  });
  const payload = JSON.parse(await result.response.text());
  return { status: result.response.status, message: String(payload.error?.message ?? "") };
}

test("a t3.chat 429 keeps the reason t3.chat gave", async (t) => {
  const { status, message } = await runWithUpstream(
    t,
    429,
    JSON.stringify({ error: "You have reached the message limit for the free plan" }),
    "application/json"
  );
  assert.equal(status, 429);
  assert.match(message, /message limit for the free plan/);
});

test("a t3.chat 400 keeps the reason t3.chat gave", async (t) => {
  const { status, message } = await runWithUpstream(
    t,
    400,
    JSON.stringify({ error: { message: "Model gpt-4o is not available on your plan" } }),
    "application/json"
  );
  assert.equal(status, 400);
  assert.match(message, /not available on your plan/);
});

test("the upstream reason is sanitized before it reaches the client", async (t) => {
  const { status, message } = await runWithUpstream(
    t,
    500,
    JSON.stringify({ error: "boom\n    at handler (/srv/t3/app/server.js:10:5)" }),
    "application/json"
  );
  assert.equal(status, 500);
  assert.match(message, /boom/);
  assert.doesNotMatch(message, /\/srv\/t3\/app\/server\.js/);
});

test("an HTML error page adds nothing to the fixed message", async (t) => {
  const { status, message } = await runWithUpstream(
    t,
    403,
    "<!DOCTYPE html><html><body>Access denied</body></html>",
    "text/html"
  );
  assert.equal(status, 403);
  assert.doesNotMatch(message, /<html|DOCTYPE|Upstream message/);
  assert.match(message, /session expired or unauthorized/);
});

test("an empty error body keeps the fixed message", async (t) => {
  const { status, message } = await runWithUpstream(t, 429, "", "text/plain");
  assert.equal(status, 429);
  assert.equal(message, "t3.chat rate limited. Wait and retry.");
});

test("the upstream reason is sanitized before it is logged", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        JSON.stringify({ error: "invalid session: access_token=synthetic-leak-value" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      )
  );
  const warnings = [];
  const log = { warn: (_tag, msg) => warnings.push(String(msg)), info() {}, debug() {} };
  const result = await new T3ChatWebExecutor().execute({
    model: "gpt-4o",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: true,
    credentials: CREDENTIALS,
    signal: AbortSignal.timeout(5000),
    log,
  });
  assert.equal(result.response.status, 401);
  assert.ok(warnings.length > 0, "the executor logs the upstream error");
  for (const warning of warnings) {
    assert.match(warning, /invalid session/);
    assert.doesNotMatch(warning, /synthetic-leak-value/);
  }
});
