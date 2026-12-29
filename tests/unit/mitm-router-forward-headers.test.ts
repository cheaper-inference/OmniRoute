/**
 * The headers MitmHandlerBase.fetchRouter forwards to the router are request data, not a display
 * copy: a header the client chose must reach the router unchanged. Credential-named headers are
 * masked only in the copy the Traffic Inspector shows. A masked Idempotency-Key would turn every
 * request of one API key into the same key, and identical requests would replay from the cache.
 */
import test from "node:test";
import assert from "node:assert/strict";
import type { IncomingHttpHeaders, IncomingMessage } from "node:http";
import { MitmHandlerBase } from "../../src/mitm/handlers/base.ts";
import { sanitizeHeaders } from "../../src/mitm/sanitizeHeaders.ts";
import type { AgentId } from "../../src/mitm/types.ts";

class ForwardingHandler extends MitmHandlerBase {
  readonly agentId: AgentId = "antigravity";

  async intercept(): Promise<void> {
    // Not exercised in this suite.
  }

  forward(headers: IncomingHttpHeaders) {
    return this.fetchRouter({ model: "m" }, "/v1/chat/completions", headers);
  }

  display(req: IncomingMessage, body: Buffer) {
    return this.hookBufferStart(req, body, "m");
  }
}

async function forwardedHeaders(headers: IncomingHttpHeaders): Promise<Record<string, string>> {
  const originalFetch = globalThis.fetch;
  let sent: Record<string, string> = {};
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    sent = (init?.headers ?? {}) as Record<string, string>;
    return new Response("{}");
  }) as unknown as typeof fetch;
  try {
    await new ForwardingHandler().forward(headers);
  } finally {
    globalThis.fetch = originalFetch;
  }
  return sent;
}

test("fetchRouter forwards Idempotency-Key unchanged", async () => {
  const sent = await forwardedHeaders({
    host: "api.example.com",
    "idempotency-key": "order-42-first-try",
  });
  assert.equal(sent["idempotency-key"], "order-42-first-try");
});

test("two requests with different Idempotency-Keys reach the router with different keys", async () => {
  const first = await forwardedHeaders({ "idempotency-key": "order-42-first-try" });
  const second = await forwardedHeaders({ "idempotency-key": "order-43-first-try" });
  assert.notEqual(first["idempotency-key"], second["idempotency-key"]);
});

test("fetchRouter forwards other client-chosen headers whose names contain a credential word", async () => {
  const sent = await forwardedHeaders({
    "x-request-signature-id": "sig-id-42",
    "x-session-token": "sess-token-value",
    "x-custom-key": "custom-key-value",
  });
  assert.equal(sent["x-request-signature-id"], "sig-id-42");
  assert.equal(sent["x-session-token"], "sess-token-value");
  assert.equal(sent["x-custom-key"], "custom-key-value");
});

test("the copy the inspector shows still masks credential-named headers", async () => {
  const req = {
    method: "POST",
    url: "/v1/chat/completions",
    headers: { host: "api.example.com", "idempotency-key": "order-42-first-try" },
  } as unknown as IncomingMessage;
  const shown = await new ForwardingHandler().display(req, Buffer.from("{}"));
  assert.notEqual(shown.requestHeaders["idempotency-key"], "order-42-first-try");
  assert.notEqual(
    sanitizeHeaders({ "idempotency-key": "order-42-first-try" })["idempotency-key"],
    "order-42-first-try"
  );
});
