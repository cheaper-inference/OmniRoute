import test from "node:test";
import assert from "node:assert/strict";

import { GlmExecutor } from "../../open-sse/executors/glm.ts";

type Call = { url: string };

const OPENAI_URL = "https://api.z.ai/api/coding/paas/v4/chat/completions";
const ANTHROPIC_URL = "https://api.z.ai/api/anthropic/v1/messages?beta=true";

const anthropicOk = () =>
  Response.json({
    id: "msg_glm",
    type: "message",
    role: "assistant",
    model: "glm-5.1",
    content: [{ type: "text", text: "fallback ok" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 3, output_tokens: 2 },
  });

const chatOk = () =>
  Response.json({
    id: "chatcmpl-glm",
    object: "chat.completion",
    model: "glm-5.1",
    choices: [{ index: 0, message: { role: "assistant", content: "primary ok" } }],
  });

/** Runs one request whose first transport answers `status` with `headers`; counts the upstream calls. */
async function run(
  status: number,
  headers: Record<string, string>,
  primaryTransport?: "anthropic"
) {
  const calls: Call[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) => {
    calls.push({ url: String(url) });
    if (calls.length === 1) {
      return new Response(JSON.stringify({ error: { message: "upstream said no" } }), {
        status,
        headers: { "Content-Type": "application/json", ...headers },
      });
    }
    return String(url).includes("/anthropic/") ? anthropicOk() : chatOk();
  }) as typeof fetch;

  try {
    const result = await new GlmExecutor("glm").execute({
      model: "glm-5.1",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: false,
      credentials: {
        apiKey: "glm-key",
        providerSpecificData: {
          baseUrl: "https://api.z.ai/api/coding/paas/v4",
          ...(primaryTransport ? { primaryTransport } : {}),
        },
      },
    } as Parameters<GlmExecutor["execute"]>[0]);
    return { calls, status: result.response.status, headers: result.response.headers };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a 429 with x-should-retry false does not try the other transport", async () => {
  const out = await run(429, { "x-should-retry": "false" });

  assert.equal(out.calls.length, 1, "no second request");
  assert.equal(out.calls[0].url, OPENAI_URL);
  assert.equal(out.status, 429, "the provider's answer is returned");
  assert.equal(out.headers.get("x-should-retry"), "false", "the header stays on the response");
});

test("a 503 with x-should-retry 0 (any case, with spaces) does not try the other transport", async () => {
  for (const value of ["0", " False ", "FALSE"]) {
    const out = await run(503, { "x-should-retry": value });
    assert.equal(out.calls.length, 1, `x-should-retry: ${JSON.stringify(value)}`);
    assert.equal(out.status, 503);
  }
});

test("an Anthropic-first connection honours x-should-retry false too", async () => {
  const out = await run(500, { "x-should-retry": "false" }, "anthropic");

  assert.equal(out.calls.length, 1);
  assert.equal(out.calls[0].url, ANTHROPIC_URL);
  assert.equal(out.status, 500);
});

test("a 429 with no x-should-retry header still tries the other transport", async () => {
  const out = await run(429, {});

  assert.equal(out.calls.length, 2);
  assert.equal(out.calls[1].url, ANTHROPIC_URL);
  assert.equal(out.status, 200);
});

test("a 429 with x-should-retry true still tries the other transport", async () => {
  const out = await run(429, { "x-should-retry": "true" });

  assert.equal(out.calls.length, 2);
  assert.equal(out.status, 200);
});

test("a 404 with x-should-retry false still tries the other transport (a route miss, not a retry)", async () => {
  const out = await run(404, { "x-should-retry": "false" });

  assert.equal(out.calls.length, 2);
  assert.equal(out.calls[1].url, ANTHROPIC_URL);
  assert.equal(out.status, 200);
});

test("a 400 never tries the other transport, header or not", async () => {
  assert.equal((await run(400, {})).calls.length, 1);
  assert.equal((await run(400, { "x-should-retry": "false" })).calls.length, 1);
});
