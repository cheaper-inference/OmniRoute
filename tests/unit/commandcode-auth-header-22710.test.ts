import test from "node:test";
import assert from "node:assert/strict";

const { buildCommandCodeCliHeaders } = await import("../../open-sse/executors/commandCode.ts");
const { validateCommandCodeProvider } =
  await import("../../src/lib/providers/validation/openaiFormat.ts");

test("buildCommandCodeCliHeaders strips Bearer prefix and whitespace (#22710)", () => {
  const headers = buildCommandCodeCliHeaders("  Bearer cc_test_token_123  ", "sess-1");
  assert.equal(headers.Authorization, "Bearer cc_test_token_123");

  const plain = buildCommandCodeCliHeaders("cc_test_token_456", "sess-2");
  assert.equal(plain.Authorization, "Bearer cc_test_token_456");
});

test("validateCommandCodeProvider sends normalized Bearer token without double Bearer (#22710)", async () => {
  const originalFetch = globalThis.fetch;
  let capturedAuth = "";
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const headers = (init?.headers ?? {}) as Record<string, string>;
    capturedAuth = headers.Authorization ?? "";
    return new Response('data: {"choices":[{"delta":{"content":"ok"}}]}\n\ndata: [DONE]\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;

  try {
    const res = await validateCommandCodeProvider({
      apiKey: "  Bearer cc_live_abc  ",
    });
    assert.equal(res.valid, true);
    assert.equal(capturedAuth, "Bearer cc_live_abc");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("CommandCodeExecutor chat request sends one Bearer for a key saved as Bearer ... (#22710)", async () => {
  const { CommandCodeExecutor } = await import("../../open-sse/executors/commandCode.ts");
  const originalFetch = globalThis.fetch;
  const sentAuth: string[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const headers = (init?.headers ?? {}) as Record<string, string>;
    sentAuth.push(headers.Authorization ?? "");
    return new Response(
      JSON.stringify({
        id: "chatcmpl-1",
        object: "chat.completion",
        model: "deepseek/deepseek-v4-flash",
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    await new CommandCodeExecutor().execute({
      model: "deepseek/deepseek-v4-flash",
      stream: false,
      credentials: { apiKey: "  Bearer cc_saved_with_prefix  " },
      body: { messages: [{ role: "user", content: "hi" }] },
    } as never);
    assert.ok(sentAuth.length > 0, "expected the chat request to reach fetch");
    assert.equal(sentAuth[0], "Bearer cc_saved_with_prefix");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
