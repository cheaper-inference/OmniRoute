import { describe, it } from "node:test";
import assert from "node:assert/strict";

const mod = await import("../../open-sse/executors/syntx.ts");
const sessions = await import("../../open-sse/services/syntxSessions.ts");

const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
function fakeJwt(): string {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return [b64({ alg: "none", typ: "JWT" }), b64({ sub: "1", exp }), "x"].join(".");
}
const frame = (o: unknown) => `data: ${typeof o === "string" ? o : JSON.stringify(o)}\n\n`;
const content = frame({ type: "content", content: "par" });
const usage = frame({ type: "usage_final", tokens_input: 1, tokens_output: 1 });
const done = frame("[DONE]");

// The EOF check is opt-in (#22162): these tests set the flag through the environment.
function strictEof(t: { after: (fn: () => void) => void }, on = true) {
  const previous = process.env.SYNTX_STRICT_EOF;
  if (on) process.env.SYNTX_STRICT_EOF = "true";
  else delete process.env.SYNTX_STRICT_EOF;
  t.after(() => {
    if (previous === undefined) delete process.env.SYNTX_STRICT_EOF;
    else process.env.SYNTX_STRICT_EOF = previous;
  });
}

// Runs the executor against a stubbed SYNTX; `sse` is the whole stream body (it ends at EOF).
async function run(sse: string, stream: boolean) {
  sessions.__resetSyntxSessionsForTests();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/api/v1/chats") && init?.method === "POST") {
      return new Response(JSON.stringify({ uuid: "u1" }), { status: 200 });
    }
    if (url.includes("/api/v1/llm/generate")) {
      const job = {
        job_id: "j",
        stream_url: "https://sse.syntx.ai/stream/j?token=abc",
        chat_uuid: "u1",
      };
      return new Response(JSON.stringify(job), { status: 200 });
    }
    if (url.startsWith("https://sse.syntx.ai/stream/")) return new Response(sse, { status: 200 });
    return new Response("unexpected", { status: 500 });
  }) as typeof fetch;
  try {
    const result = await new mod.SyntxExecutor().execute({
      model: "syntx/gpt-5-nano-2025-08-07",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream,
      credentials: { apiKey: fakeJwt(), connectionId: "conn-test" },
      signal: null,
    });
    const text = await result.response.text().catch((e: Error) => `ERR ${e.message}`);
    return { status: result.response.status, text };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

describe("SYNTX stream that ends before its terminator", () => {
  for (const [name, sse] of [
    ["[DONE] only", content + done],
    ["usage_final only", content + usage],
    ["usage_final and [DONE]", content + usage + done],
  ] as const) {
    it(`non-stream: ${name} is a 200 completion`, async () => {
      const r = await run(sse, false);
      assert.equal(r.status, 200);
      assert.match(r.text, /par/);
    });
    it(`stream: ${name} ends with finish_reason stop and [DONE]`, async () => {
      const r = await run(sse, true);
      assert.match(r.text, /"finish_reason":"stop"/);
      assert.match(r.text, /data: \[DONE\]/);
    });
  }

  it("non-stream: content then EOF is not a 200 success", async (t) => {
    strictEof(t);
    const r = await run(content, false);
    assert.equal(r.status, 502);
    assert.doesNotMatch(r.text, /"finish_reason":"stop"/);
  });

  it("stream: content then EOF errors the stream instead of a clean stop", async (t) => {
    strictEof(t);
    const r = await run(content, true);
    assert.match(r.text, /^ERR /);
    assert.doesNotMatch(r.text, /"finish_reason":"stop"/);
    assert.doesNotMatch(r.text, /data: \[DONE\]/);
  });

  it("non-stream: an empty stream body is not a 200 success", async (t) => {
    strictEof(t);
    const r = await run("", false);
    assert.equal(r.status, 502);
  });

  it("flag off: content then EOF stays a 200 completion, as before", async (t) => {
    strictEof(t, false);
    const r = await run(content, false);
    assert.equal(r.status, 200);
    assert.match(r.text, /par/);
  });

  it("flag off: a streamed reply cut at EOF still ends with stop and [DONE]", async (t) => {
    strictEof(t, false);
    const r = await run(content, true);
    assert.match(r.text, /"finish_reason":"stop"/);
    assert.match(r.text, /data: \[DONE\]/);
  });
});
