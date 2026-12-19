import test from "node:test";
import assert from "node:assert/strict";

import { VertexExecutor } from "../../open-sse/executors/vertex.ts";
import { redactLogArgs, redactSecrets } from "../../src/shared/utils/logRedaction.ts";

// A made-up Vertex Express key: it travels in the request URL as ?key=..., so every log line and
// error message that prints the URL must show the query redacted instead.
const FAKE_KEY = "AQ.fake-express-key-0123456789";

type LogLine = { level: string; tag: string; message: string };

function captureLog() {
  const lines: LogLine[] = [];
  const at = (level: string) => (tag: string, message: string) =>
    lines.push({ level, tag, message: String(message) });
  return {
    lines,
    log: { debug: at("debug"), info: at("info"), warn: at("warn"), error: at("error") },
  };
}

function expressCall(log: ReturnType<typeof captureLog>["log"]) {
  return {
    model: "gemini-2.5-flash",
    body: { model: "gemini-2.5-flash", messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: FAKE_KEY, connectionId: "conn-vertex-express" },
    log,
  };
}

test("a 401 from Vertex Express is logged without the key in the URL", async () => {
  const executor = new VertexExecutor();
  const originalFetch = globalThis.fetch;
  const { lines, log } = captureLog();
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: { code: 401, message: "bad key" } }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  try {
    await executor.execute(expressCall(log));
  } finally {
    globalThis.fetch = originalFetch;
  }
  const auth = lines.find((line) => line.tag === "AUTH");
  assert.ok(auth, "the 401 is logged");
  assert.match(
    auth.message,
    /401 on https:\/\/aiplatform\.googleapis\.com\/\S+\?redacted=\[REDACTED\]/
  );
  for (const line of lines)
    assert.ok(!line.message.includes(FAKE_KEY), `${line.tag}: ${line.message}`);
});

test("a fetch-start timeout on Vertex Express keeps the key out of the log and the error", async () => {
  const executor = new VertexExecutor();
  executor.getTimeoutMs = () => 25;
  const originalFetch = globalThis.fetch;
  const { lines, log } = captureLog();
  globalThis.fetch = (_url: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      const signal = init?.signal;
      if (!signal) return;
      signal.addEventListener("abort", () => reject(signal.reason), { once: true });
    });
  let thrown: unknown = null;
  try {
    await executor.execute(expressCall(log));
  } catch (error) {
    thrown = error;
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(thrown instanceof Error, "the timeout surfaces as an error");
  assert.equal(thrown.name, "TimeoutError");
  assert.ok(!thrown.message.includes(FAKE_KEY), thrown.message);
  assert.match(thrown.message, /\?redacted=\[REDACTED\]/);
  const timeout = lines.find((line) => line.tag === "TIMEOUT" && line.level === "warn");
  assert.ok(timeout, "the timeout is logged");
  for (const line of lines)
    assert.ok(!line.message.includes(FAKE_KEY), `${line.tag}: ${line.message}`);
});

test("the pino safety net redacts credential query parameters in any log string", () => {
  const message = `Fetch timeout after 25ms on https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${FAKE_KEY}&alt=sse`;
  const redacted = redactSecrets(message);
  assert.ok(!redacted.includes(FAKE_KEY), redacted);
  assert.match(redacted, /\?key=\[REDACTED\]&alt=sse$/);
  for (const name of ["access_token", "token", "sig", "X-Goog-Signature"]) {
    const out = redactSecrets(`GET https://storage.example/o?${name}=abcdef123456&x=1`);
    assert.equal(out, `GET https://storage.example/o?${name}=[REDACTED]&x=1`, name);
  }
  const [err] = redactLogArgs([new Error(message)]) as [Error];
  assert.ok(!err.message.includes(FAKE_KEY), err.message);
  // Ordinary query parameters and prose stay as they are.
  const plain = "GET https://example.test/search?q=monkey&page=2 took 3ms";
  assert.equal(redactSecrets(plain), plain);
});
