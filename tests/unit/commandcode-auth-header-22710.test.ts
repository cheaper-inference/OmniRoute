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
