import { test } from "node:test";
import assert from "node:assert/strict";
// Load the route before mocking fetch: its dependencies install the process-wide proxy wrapper.
import { POST } from "../../../../src/app/api/v1/relay/chat/completions/route.ts";
import { resetDbInstance } from "../../../../src/lib/db/core.ts";
import { createRelayToken, getRelayLogs } from "../../../../src/lib/db/relayProxies.ts";

// ─── Relay completions route: Bifrost upstream error normalization ──────────
//
// T-issues: (1) a plain-text/HTML non-OK Bifrost response must be normalized
// into a valid OpenAI JSON error instead of leaking raw text (which produces
// client-side "invalid character 'd'" parse failures); (3) upstream 4xx must be
// recorded as analytics "error", never "success".

const BIFROST_BASE_URL = "http://bifrost.test.local:8080";
const BIFROST_ENV = {
  OMNIROUTE_RELAY_BACKEND: "bifrost",
  BIFROST_ENABLED: "1",
  BIFROST_BASE_URL,
  BIFROST_TIMEOUT_MS: "5000",
  BIFROST_API_KEY: undefined,
  OMNIROUTE_BIFROST_KEY: undefined,
  BIFROST_STREAMING_ENABLED: undefined,
};

function setEnv(values: Record<string, string | undefined>) {
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test.beforeEach((context) => {
  const previousEnv = Object.fromEntries(
    Object.keys(BIFROST_ENV).map((key) => [key, process.env[key]])
  );
  context.after(() => setEnv(previousEnv));
  setEnv(BIFROST_ENV);
});

test.after(() => resetDbInstance());

test("relay route: normalizes plain-text Bifrost 404 into JSON error (Issue #1)", async (context) => {
  const relayToken = createRelayToken({ name: "relay-completions-err" });

  // Bifrost sidecar returns a raw HTML/plain-text non-OK response — the exact
  // "invalid character 'd'" scenario behind client JSON parse failures.
  const fetchMock = context.mock.method(globalThis, "fetch", async () => {
    return new Response("<html><body>404 page not found</body></html>", {
      status: 404,
      headers: { "content-type": "text/html" },
    });
  });

  const req = new Request("http://localhost/api/v1/relay/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${relayToken.rawToken}`,
      "content-type": "application/json",
      "x-request-id": "relay-err-404",
    },
    body: JSON.stringify({ model: "gpt-4", messages: [{ role: "user", content: "hi" }] }),
  });

  const res = await POST(req);
  // Status preserved from upstream (404), but body is valid JSON, not HTML.
  assert.equal(res.status, 404);
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(fetchMock.mock.calls[0].arguments[0], `${BIFROST_BASE_URL}/v1/chat/completions`);
  assert.equal(res.headers.get("content-type"), "application/json");
  // The critical fix: the client receives parseable JSON, NOT a raw HTML body
  // (which previously caused "invalid character 'd'" JSON.parse failures).
  const raw = await res.text();
  assert.doesNotMatch(String(raw), /^</, "response body must be JSON, not raw HTML");
  const body = JSON.parse(raw);
  assert.ok(body?.error?.message, "must contain an error message");
  assert.match(String(body?.error?.message), /page not found/);
});

test("relay route: normalizes HTML 502 from Bifrost into JSON error (Issue #1)", async (context) => {
  const relayToken = createRelayToken({ name: "relay-completions-err" });

  context.mock.method(globalThis, "fetch", async () => {
    return new Response(
      "<!doctype html><title>502 Bad Gateway</title><pre>invalid character 'd'</pre>",
      { status: 502, headers: { "content-type": "text/html" } }
    );
  });

  const req = new Request("http://localhost/api/v1/relay/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${relayToken.rawToken}`,
      "content-type": "application/json",
      "x-request-id": "relay-err-502",
    },
    body: JSON.stringify({ model: "gpt-4", messages: [{ role: "user", content: "hi" }] }),
  });

  const res = await POST(req);
  assert.equal(res.status, 502);
  assert.equal(res.headers.get("content-type"), "application/json");
  const body = await res.json();
  assert.ok(body?.error?.message);

  // Upstream 4xx/5xx must be recorded as analytics "error" (Issue #3).
  const logs = getRelayLogs(relayToken.id, 10);
  assert.equal(logs.length, 1);
  assert.equal(logs[0].status, "error");
  assert.equal(logs[0].status_code, 502);
});

test("relay route: strips stale upstream content-length before serializing JSON error body", async (context) => {
  const relayToken = createRelayToken({ name: "relay-completions-err" });

  // The upstream Response carries an EXPLICIT content-length for its own (HTML)
  // body. Once the route replaces that body with a freshly-serialized JSON error,
  // a stale content-length copied verbatim onto the outgoing Response would
  // mismatch the real byte length of the new body.
  context.mock.method(globalThis, "fetch", async () => {
    const html = "<html><body>404 page not found, upstream sidecar unreachable</body></html>";
    return new Response(html, {
      status: 404,
      headers: {
        "content-type": "text/html",
        "content-length": String(Buffer.byteLength(html)),
        "content-encoding": "gzip",
        "transfer-encoding": "chunked",
      },
    });
  });

  const req = new Request("http://localhost/api/v1/relay/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${relayToken.rawToken}`,
      "content-type": "application/json",
      "x-request-id": "relay-err-stale-length",
    },
    body: JSON.stringify({ model: "gpt-4", messages: [{ role: "user", content: "hi" }] }),
  });

  const res = await POST(req);
  assert.equal(res.status, 404);
  assert.equal(
    res.headers.get("content-encoding"),
    null,
    "stale content-encoding must be stripped"
  );
  assert.equal(
    res.headers.get("transfer-encoding"),
    null,
    "stale transfer-encoding must be stripped"
  );

  const raw = await res.text();
  const declaredLength = res.headers.get("content-length");
  if (declaredLength !== null) {
    assert.equal(
      Number(declaredLength),
      Buffer.byteLength(raw),
      "content-length, if present, must match the actual serialized JSON error body"
    );
  }
});

test("relay route: upstream 401 recorded as analytics error not success (Issue #3)", async (context) => {
  const relayToken = createRelayToken({ name: "relay-completions-err" });

  context.mock.method(globalThis, "fetch", async () => {
    return new Response(JSON.stringify({ error: { message: "unauthorized" } }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  });

  const req = new Request("http://localhost/api/v1/relay/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${relayToken.rawToken}`,
      "content-type": "application/json",
      "x-request-id": "relay-err-401",
    },
    body: JSON.stringify({ model: "gpt-4", messages: [{ role: "user", content: "hi" }] }),
  });

  const res = await POST(req);
  assert.equal(res.status, 401);

  const logs = getRelayLogs(relayToken.id, 10);
  assert.equal(logs.length, 1);
  assert.equal(logs[0].status, "error");
  assert.equal(logs[0].status_code, 401);
});
