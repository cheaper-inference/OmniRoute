import { describe, it, type TestContext } from "node:test";
import assert from "node:assert/strict";

const mod = await import("../../open-sse/executors/syntx.ts");
const sessions = await import("../../open-sse/services/syntxSessions.ts");

function fakeJwt(): string {
  const part = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return `${part({ alg: "HS256" })}.${part({ sub: "1", exp })}.x`;
}

// The chat route validates `messages` only as an array of objects, so a client can send any role type.
const BAD_ROLES = [5, true, {}, ["user"], null];

describe("SYNTX session helpers with a non-string message role", () => {
  it("lastUserMessage skips the message and still finds a later user turn", () => {
    for (const role of BAD_ROLES) {
      const user = { role: "user", content: "hello" };
      const messages = [{ role, content: "x" }, user] as never[];
      assert.equal(sessions.lastUserMessage(messages), user, `role=${JSON.stringify(role)}`);
      assert.equal(sessions.lastUserMessage([{ role, content: "x" }] as never[]), null);
    }
  });

  it("conversationPrefixBeforeLastUser keeps a bad-role message in the prefix", () => {
    const bad = { role: 5, content: "x" };
    const prefix = sessions.conversationPrefixBeforeLastUser([
      bad,
      { role: "user", content: "hello" },
    ] as never[]);
    assert.deepEqual(prefix, [bad]);
  });

  it("hashSyntxConversation treats a bad role as no role", () => {
    const a = sessions.hashSyntxConversation("fp", "m", [{ role: 5, content: "x" }] as never[]);
    const b = sessions.hashSyntxConversation("fp", "m", [{ role: "", content: "x" }]);
    assert.equal(a, b);
  });

  it("syntxUserSpine and isSyntxFollowUpHistory ignore a bad-role message", () => {
    const messages = [
      { role: 5, content: "x" },
      { role: "user", content: "hello" },
    ] as never[];
    assert.deepEqual(sessions.syntxUserSpine(messages), [{ role: "user", content: "hello" }]);
    assert.equal(sessions.isSyntxFollowUpHistory(messages), false);
  });
});

describe("normalizeSyntxRequestMessages with a non-string message role", () => {
  it("does not throw when a top-level system prompt is merged", () => {
    const out = mod.normalizeSyntxRequestMessages({
      system: "Be brief.",
      messages: [{ role: 5, content: "x" }],
    });
    assert.equal(out[0].role, "system");
    assert.equal(out.length, 2);
  });
});

describe("SyntxExecutor with a non-string message role", () => {
  function mockUpstream(t: TestContext) {
    sessions.__resetSyntxSessionsForTests();
    const generateBodies: Array<{ chat_uuid: string; text: string }> = [];
    let chats = 0;
    t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/api/v1/chats")) {
        chats += 1;
        return new Response(JSON.stringify({ uuid: `chat-uuid-${chats}` }), { status: 200 });
      }
      if (url.includes("/api/v1/llm/generate")) {
        const { chat_uuid, text } = JSON.parse(String(init?.body));
        generateBodies.push({ chat_uuid, text });
        return new Response(
          JSON.stringify({
            job_id: "job-1",
            stream_url: "https://sse.syntx.ai/stream/job-1?token=abc",
            chat_uuid,
          }),
          { status: 200 }
        );
      }
      if (url.startsWith("https://sse.syntx.ai/stream/")) {
        return new Response(
          'data: {"type":"content","content":"PONG"}\n\n' +
            'data: {"type":"usage_final","tokens_input":1,"tokens_output":1}\n\ndata: [DONE]\n\n',
          { status: 200 }
        );
      }
      return new Response("unexpected", { status: 500 });
    });
    return generateBodies;
  }

  async function run(messages: unknown[]) {
    const result = await new mod.SyntxExecutor().execute({
      model: "syntx/gpt-5-nano-2025-08-07",
      body: { messages },
      stream: false,
      credentials: { apiKey: fakeJwt(), connectionId: "conn-role" },
      signal: null,
    });
    return { status: result.response.status, text: await result.response.text() };
  }

  it("answers a request that has a bad-role message before a valid user turn", async (t) => {
    const generateBodies = mockUpstream(t);
    const { status, text } = await run([
      { role: 5, content: "ignored" },
      { role: "user", content: "Reply with PONG only." },
    ]);
    assert.equal(status, 200, text.slice(0, 200));
    assert.match(text, /PONG/);
    assert.deepEqual(generateBodies, [
      { chat_uuid: "chat-uuid-1", text: "<user>\nReply with PONG only.\n</user>" },
    ]);
  });

  for (const role of [["user"], ["tool"], { toString: null }]) {
    it(`sends the valid user turn when a follow-up ends with role ${JSON.stringify(role)}`, async (t) => {
      const generateBodies = mockUpstream(t);
      const first = { role: "user", content: "Reply with PONG only." };
      assert.equal((await run([first])).status, 200);

      const { status, text } = await run([
        first,
        { role: "assistant", content: "PONG" },
        { role: "user", content: "Reply again." },
        { role, content: "ignored" },
      ]);

      assert.equal(status, 200, text);
      assert.equal(generateBodies.length, 2);
      assert.deepEqual(generateBodies[1], { chat_uuid: "chat-uuid-1", text: "Reply again." });
    });
  }

  for (const role of [5, ["user"], { toString: null }]) {
    it(`returns a controlled error with no valid turn and role ${JSON.stringify(role)}`, async (t) => {
      const generateBodies = mockUpstream(t);
      const { status, text } = await run([{ role, content: "hi" }]);

      assert.doesNotMatch(text, /toLowerCase|is not a function/);
      assert.equal(status, 400, text);
      assert.deepEqual(JSON.parse(text), {
        error: {
          message: "SYNTX requires a non-empty user message",
          type: "upstream_error",
          code: "HTTP_400",
        },
      });
      assert.deepEqual(generateBodies, []);
    });
  }
});
