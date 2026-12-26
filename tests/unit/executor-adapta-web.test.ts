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

  it("buildAdaptaMessages produces Adapta-shaped messages with ids", () => {
    const msgs = mod.buildAdaptaMessages(
      [
        { role: "system", content: "sys" },
        { role: "user", content: "hi" },
        { role: "assistant", content: "hello" },
      ],
      "chat-1"
    );
    assert.equal(msgs.length, 2);
    assert.ok(typeof msgs[0].id === "string" && msgs[0].id.length > 0);
    assert.equal(msgs[0].role, "user");
    assert.deepEqual(msgs[0].parts, [{ type: "text", text: "sys\n\nhi" }]);
    assert.equal(msgs[1].role, "assistant");
    assert.equal(msgs[1].parts[0].text, "hello");
    assert.equal(msgs[1].state, "done");
    // No per-turn model came with this turn, so none is claimed for it (#18673, owner decision).
    assert.equal(msgs[1].metadata?.model, undefined);
    assert.equal(msgs[1].metadata?.chatId, "chat-1");
    assert.equal(msgs[1].metadata?.messageId, msgs[1].id);
  });

  it("buildAdaptaMessages keeps each assistant turn's own model when the client switches models", () => {
    const msgs = mod.buildAdaptaMessages(
      [
        { role: "user", content: "first question" },
        { role: "assistant", content: "first answer", model: "adapta-gpt-6-luna" },
        { role: "user", content: "second question" },
        { role: "assistant", content: "second answer", model: "adapta-claude-5-5-sonnet" },
        { role: "user", content: "third question" },
      ],
      "chat-2"
    );
    const assistantModels = msgs
      .filter((m) => m.role === "assistant")
      .map((m) => m.metadata?.model);
    assert.deepEqual(assistantModels, ["GPT_6_LUNA", "CLAUDE_5_5_SONNET"]);
  });

  it("buildAdaptaMessages leaves metadata.model out for a turn whose model is missing or unknown", () => {
    const msgs = mod.buildAdaptaMessages(
      [
        { role: "user", content: "q1" },
        { role: "assistant", content: "a1", model: "gpt-4o" },
        { role: "user", content: "q2" },
        { role: "assistant", content: "a2", model: "__proto__" },
        { role: "user", content: "q3" },
        { role: "assistant", content: "a3" },
      ],
      "chat-3"
    );
    const assistants = msgs.filter((m) => m.role === "assistant");
    assert.equal(assistants.length, 3);
    for (const m of assistants) {
      assert.equal(Object.hasOwn(m.metadata ?? {}, "model"), false);
      assert.equal(m.metadata?.chatId, "chat-3");
      assert.equal(m.metadata?.isPaused, false);
    }
  });

  it("execute sends the earlier turn's model, not the current one, after a model switch", async () => {
    const originalFetch = globalThis.fetch;
    let streamBody: Record<string, unknown> | null = null;
    globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
      const url = String(input instanceof Request ? input.url : input);
      if (url.endsWith("/v1/client")) {
        return Response.json({ response: { sessions: [{ id: "sess_18673", status: "active" }] } });
      }
      if (url.includes("/v1/client/sessions/")) {
        return Response.json({ jwt: "eyJhbGciOiJub25lIn0.eyJleHAiOjQxMDI0NDQ4MDB9.sig" });
      }
      streamBody = JSON.parse(String(init?.body));
      return new Response("upstream down", { status: 500 });
    }) as typeof fetch;

    try {
      const executor = new mod.AdaptaWebExecutor();
      const result = await executor.execute({
        model: "adapta-claude-5-5-sonnet",
        body: {
          messages: [
            { role: "user", content: "hi" },
            { role: "assistant", content: "hello", model: "adapta-gpt-6-luna" },
            { role: "user", content: "and now?" },
          ],
        },
        stream: false,
        credentials: { apiKey: "eyJ18673-model-switch-client-cookie-value" },
        signal: null,
      });
      assert.equal(result.response.status, 500);
      assert.ok(streamBody, "the stream request was not sent");
      const sent = streamBody as {
        modelAi: string;
        messages: { role: string; metadata?: { model?: string } }[];
      };
      assert.equal(sent.modelAi, "CLAUDE_5_5_SONNET");
      const assistant = sent.messages.find((m) => m.role === "assistant");
      assert.equal(assistant?.metadata?.model, "GPT_6_LUNA");
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
