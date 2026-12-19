import test from "node:test";
import assert from "node:assert/strict";

const { transformOpenAISSEToGeminiSSE } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");
const { formatTranslatedStreamError } = await import("../../open-sse/utils/streamErrorFormat.ts");

const RETRY_INFO = "type.googleapis.com/google.rpc.RetryInfo";

async function errorOf(frameText: string) {
  const upstream = new Response(frameText, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
  const text = await transformOpenAISSEToGeminiSSE(upstream, "gemini-2.5-flash").text();
  const frames = text
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => JSON.parse(line.slice(5)));
  return frames.find((f) => f.error)?.error;
}

const inBand = (error: Record<string, unknown>) => `data: ${JSON.stringify({ error })}\n\n`;

test("an in-band 429 with a retry hint carries a RetryInfo detail", async () => {
  const error = await errorOf(inBand({ message: "slow down", code: 429, retry_after: 30 }));
  assert.equal(error.status, "RESOURCE_EXHAUSTED");
  assert.deepEqual(error.details, [{ "@type": RETRY_INFO, retryDelay: "30s" }]);
});

test("an in-band error without a retry hint has no details", async () => {
  const error = await errorOf(inBand({ message: "slow down", code: 429 }));
  assert.equal(error.status, "RESOURCE_EXHAUSTED");
  assert.equal("details" in error, false);
});

test("an upstream error frame keeps its retry hint through the stream failure formatter", async () => {
  const frame = formatTranslatedStreamError({
    error: { code: "rate_limit_exceeded", message: "slow down", retry_after: 30 },
  });
  const error = await errorOf(frame);
  assert.equal(error.code, 429);
  assert.deepEqual(error.details, [{ "@type": RETRY_INFO, retryDelay: "30s" }]);
});

test("a Google RetryInfo detail in the upstream error frame becomes the retry delay", async () => {
  const frame = formatTranslatedStreamError({
    error: {
      code: 429,
      message: "quota",
      details: [{ "@type": RETRY_INFO, retryDelay: "12s" }],
    },
  });
  const error = await errorOf(frame);
  assert.deepEqual(error.details, [{ "@type": RETRY_INFO, retryDelay: "12s" }]);
});

test("a failure without a retry hint formats exactly as before", () => {
  const frame = formatTranslatedStreamError({
    error: { code: "rate_limit_exceeded", message: "slow down" },
  });
  const body = JSON.parse(frame.split("\n")[0].slice(5));
  assert.equal("retry_after" in body.error, false);
  assert.equal("reset_at" in body.error, false);
});
