// VERTEX_ROUTING_HEADER_FORWARD_ENABLED: the Vertex routing headers a client sends
// (X-Vertex-AI-LLM-Request-Type, X-Vertex-AI-LLM-Shared-Request-Type) reach Vertex.
// Flag off: the upstream header set is the same as before.
import test, { afterEach, beforeEach } from "node:test";
import assert from "node:assert/strict";

const FLAG = "VERTEX_ROUTING_HEADER_FORWARD_ENABLED";
const { VertexExecutor } = await import("../../open-sse/executors/vertex.ts");

// Built by concatenation: a literal in this shape trips the secret scan.
const TOKEN = ["ya", "29", "synthetic"].join(".");
const credentials = { accessToken: TOKEN };
const clientHeaders = {
  "x-vertex-ai-llm-request-type": "dedicated",
  "x-vertex-ai-llm-shared-request-type": "flex",
  "user-agent": "synthetic-client/1",
  "x-unrelated": "kept-out",
};

beforeEach(() => {
  delete process.env[FLAG];
});
afterEach(() => {
  delete process.env[FLAG];
});

function build(client?: Record<string, string> | null, stream = true) {
  return new VertexExecutor().buildHeaders(credentials, stream, client);
}

test("the flag is registered and off by default", async () => {
  const { default: flag } =
    await import("../../src/shared/constants/featureFlags/VERTEX_ROUTING_HEADER_FORWARD_ENABLED.ts");
  assert.equal(flag.key, FLAG);
  assert.equal(flag.defaultValue, "false");
  assert.equal(flag.type, "boolean");
});

test("flag off: the routing headers are not forwarded and the header set is the old one", () => {
  const headers = build(clientHeaders);
  assert.deepEqual(headers, {
    "Content-Type": "application/json",
    Authorization: `Bearer ${TOKEN}`,
    Accept: "text/event-stream",
  });
  assert.deepEqual(build(clientHeaders), build(null));
});

test("flag on: both routing headers reach the upstream request, nothing else from the client", () => {
  process.env[FLAG] = "true";
  const headers = build(clientHeaders);
  assert.equal(headers["X-Vertex-AI-LLM-Request-Type"], "dedicated");
  assert.equal(headers["X-Vertex-AI-LLM-Shared-Request-Type"], "flex");
  assert.equal(headers["Authorization"], `Bearer ${TOKEN}`);
  assert.equal(Object.keys(headers).length, 5);
  assert.equal(headers["x-unrelated"], undefined);
  assert.equal(headers["user-agent"], undefined);
});

test("flag on: one header alone, any letter case of the name, and a non-streaming call", () => {
  process.env[FLAG] = "true";
  const one = build({ "X-Vertex-AI-LLM-Request-Type": "shared" }, false);
  assert.equal(one["X-Vertex-AI-LLM-Request-Type"], "shared");
  assert.equal(one["X-Vertex-AI-LLM-Shared-Request-Type"], undefined);
  assert.equal(one["Accept"], undefined);
});

test("flag on: no client headers, or none of the two, leaves the header set as it was", () => {
  process.env[FLAG] = "true";
  const plain = { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` };
  assert.deepEqual(build(null, false), plain);
  assert.deepEqual(build(undefined, false), plain);
  assert.deepEqual(build({ "user-agent": "x" }, false), plain);
});

test("flag on: an empty value or a value that is not a plain token is not forwarded", () => {
  process.env[FLAG] = "true";
  for (const bad of ["", "   ", "a b", "line\r\nX-Injected: 1", "x".repeat(65), "dedicated;drop"]) {
    const headers = build({ "x-vertex-ai-llm-request-type": bad }, false);
    assert.equal(headers["X-Vertex-AI-LLM-Request-Type"], undefined, JSON.stringify(bad));
  }
});

test("flag on: the forwarded value is trimmed and the credential headers cannot be replaced", () => {
  process.env[FLAG] = "true";
  const headers = build(
    { "x-vertex-ai-llm-request-type": "  dedicated  ", authorization: "Bearer other-client" },
    false
  );
  assert.equal(headers["X-Vertex-AI-LLM-Request-Type"], "dedicated");
  assert.equal(headers["Authorization"], `Bearer ${TOKEN}`);
});

// Through execute(): the client headers reach buildHeaders and the wire request.
async function wireHeaders(client: Record<string, string>) {
  const original = globalThis.fetch;
  let seen: Headers | null = null;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    seen = new Headers(init?.headers);
    return Response.json({ candidates: [] });
  }) as typeof fetch;
  try {
    await new VertexExecutor().execute({
      model: "gemini-2.5-flash",
      stream: false,
      body: { contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      credentials: { accessToken: TOKEN, providerSpecificData: { projectId: "p" } },
      clientHeaders: client,
    } as never);
  } finally {
    globalThis.fetch = original;
  }
  assert.ok(seen, "the upstream request was sent");
  return seen as Headers;
}

test("execute flag off: the upstream request carries no routing header", async () => {
  const headers = await wireHeaders({ "x-vertex-ai-llm-request-type": "dedicated" });
  assert.equal(headers.get("x-vertex-ai-llm-request-type"), null);
  assert.equal(headers.get("authorization"), `Bearer ${TOKEN}`);
});

test("execute flag on: the upstream request carries both routing headers", async () => {
  process.env[FLAG] = "true";
  const headers = await wireHeaders({
    "x-vertex-ai-llm-request-type": "dedicated",
    "x-vertex-ai-llm-shared-request-type": "flex",
  });
  assert.equal(headers.get("x-vertex-ai-llm-request-type"), "dedicated");
  assert.equal(headers.get("x-vertex-ai-llm-shared-request-type"), "flex");
  assert.equal(headers.get("authorization"), `Bearer ${TOKEN}`);
});
