import { describe, it } from "node:test";
import assert from "node:assert/strict";

const mod = await import("../../open-sse/executors/adapta-web.ts");

describe("AdaptaWebExecutor", () => {
  it("can be instantiated", () => {
    const executor = new mod.AdaptaWebExecutor();
    assert.ok(executor);
  });

  it("returns 401 when credentials are missing", async () => {
    const executor = new mod.AdaptaWebExecutor();
    const result = await executor.execute({
      model: "adapta-one",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
      signal: null,
    });
    assert.equal(result.response.status, 401);
    const json = await result.response.json();
    assert.ok(json.error.message.includes("Missing Adapta credentials"));
  });

  it("returns 401 when apiKey is empty", async () => {
    const executor = new mod.AdaptaWebExecutor();
    const result = await executor.execute({
      model: "adapta-one",
      body: { messages: [{ role: "user", content: "test" }] },
      stream: false,
      credentials: { apiKey: "" },
      signal: null,
    });
    assert.equal(result.response.status, 401);
  });

  it("execute returns proper result shape on auth failure", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () => new Response(null, { status: 401 })) as typeof fetch;

    try {
      const executor = new mod.AdaptaWebExecutor();
      const result = await executor.execute({
        model: "adapta-one",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: { apiKey: "invalid-jwt" },
        signal: null,
      });
      assert.ok(result.response instanceof Response);
      assert.ok(typeof result.url === "string");
      assert.ok(typeof result.headers === "object");
      assert.ok(result.transformedBody !== undefined);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("gives each account its own session, and reuses it on the next request", async () => {
    // Clerk signs every token of an instance with the same header, so two accounts share a prefix.
    const jwt = (claims: object) =>
      [{ alg: "RS256", kid: "ins_example", typ: "JWT" }, claims]
        .map((part) => Buffer.from(JSON.stringify(part)).toString("base64url"))
        .concat("signature")
        .join(".");
    const exp = Math.floor(Date.now() / 1000) + 3600;
    const accounts = ["a", "b"].map((id) => ({
      cookie: jwt({ id: `client_${id}` }),
      session: jwt({ sid: `sess_${id}`, exp }),
      sessionId: `sess_${id}`,
    }));
    assert.equal(accounts[0].cookie.slice(0, 32), accounts[1].cookie.slice(0, 32));

    const originalFetch = globalThis.fetch;
    let logins = 0;
    const sent: string[] = [];
    globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
      const url = String(input);
      const headers = new Headers(init?.headers);
      const account = accounts.find(({ cookie }) => headers.get("cookie") === `__client=${cookie}`);
      if (url.endsWith("/v1/client")) {
        logins++;
        return Response.json({
          response: { sessions: [{ id: account?.sessionId, status: "active" }] },
        });
      }
      if (url.endsWith(`/sessions/${account?.sessionId}/tokens`)) {
        return Response.json({ jwt: account?.session });
      }
      sent.push(headers.get("authorization") ?? "");
      return new Response('data: {"type":"text-delta","id":"1","delta":"ok"}\n\n');
    }) as typeof fetch;

    try {
      const executor = new mod.AdaptaWebExecutor();
      for (const { cookie } of [accounts[0], accounts[1], accounts[0]]) {
        const { response } = await executor.execute({
          model: "adapta-one",
          body: { messages: [{ role: "user", content: "hi" }] },
          stream: false,
          credentials: { apiKey: cookie },
          signal: null,
        });
        assert.equal(response.status, 200);
      }
    } finally {
      globalThis.fetch = originalFetch;
    }
    const [a, b] = accounts.map(({ session }) => `Bearer ${session}`);
    assert.deepEqual(sent, [a, b, a]);
    assert.equal(logins, 2);
  });

  it("testConnection returns false for invalid credentials", async () => {
    const executor = new mod.AdaptaWebExecutor();
    const connected = await executor.testConnection({ apiKey: "" });
    assert.equal(connected, false);
  });
});
