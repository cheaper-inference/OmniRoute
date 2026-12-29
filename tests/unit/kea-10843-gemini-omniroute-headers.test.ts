import test from "node:test";
import assert from "node:assert/strict";

// KEA-10843: /v1beta responses lost every X-OmniRoute-* header set by handleChat.
const { convertOpenAIResponseToGemini, transformOpenAISSEToGeminiSSE } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");

const META = {
  "X-OmniRoute-Version": "3.8.56",
  "X-OmniRoute-Decision": "strategy=single; provider=cinf; latency_ms=12",
  "X-OmniRoute-Request-Id": "req-1",
  "X-OmniRoute-Response-Cost": "0.0000100000",
};

const RATE_LIMIT = {
  "Retry-After": "12",
  "X-RateLimit-Remaining": "0",
  "Anthropic-RateLimit-Tokens-Reset": "2026-12-15T00:01:00Z",
};

const SOURCE_BODY_HEADERS = {
  "Content-Type": "text/plain",
  "Content-Length": "100",
  "Content-Encoding": "gzip",
  "Transfer-Encoding": "chunked",
};

function assertTranslatedHeaders(res: Response, contentType: string): void {
  for (const [name, value] of Object.entries(RATE_LIMIT)) {
    assert.equal(res.headers.get(name), value, name);
  }
  assert.equal(res.headers.get("content-type"), contentType);
  assert.equal(res.headers.get("content-length"), null);
  assert.equal(res.headers.get("content-encoding"), null);
  assert.equal(res.headers.get("transfer-encoding"), null);
}

test("KEA-10843: the non-stream Gemini response keeps the X-OmniRoute-* headers", async () => {
  const upstream = new Response(
    JSON.stringify({
      id: "x",
      object: "chat.completion",
      model: "m",
      choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 },
    }),
    { headers: { ...SOURCE_BODY_HEADERS, ...META, ...RATE_LIMIT } }
  );
  const res = await convertOpenAIResponseToGemini(upstream, "m");
  for (const [name, value] of Object.entries(META))
    assert.equal(res.headers.get(name), value, name);
  assertTranslatedHeaders(res, "application/json");
});

test("KEA-10843: the streamed Gemini response keeps the X-OmniRoute-* headers", async () => {
  const sse =
    'data: {"choices":[{"delta":{"content":"OK"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n';
  const upstream = new Response(sse, {
    headers: { ...SOURCE_BODY_HEADERS, ...META, ...RATE_LIMIT },
  });
  const res = transformOpenAISSEToGeminiSSE(upstream, "m");
  for (const [name, value] of Object.entries(META))
    assert.equal(res.headers.get(name), value, name);
  assertTranslatedHeaders(res, "text/event-stream");
  await res.text();
});

for (const [field, body] of Object.entries({
  candidates: { candidates: [] },
  error: { error: { code: 429, message: "Rate limit exceeded" } },
})) {
  test(`KEA-10843: the non-stream Gemini ${field} passthrough keeps response headers`, async () => {
    const upstream = new Response(JSON.stringify(body), {
      headers: { ...SOURCE_BODY_HEADERS, ...META, ...RATE_LIMIT },
    });
    const res = await convertOpenAIResponseToGemini(upstream, "m");
    for (const [name, value] of Object.entries(META)) {
      assert.equal(res.headers.get(name), value, name);
    }
    assertTranslatedHeaders(res, "application/json");
    assert.deepEqual(await res.json(), body);
  });
}
