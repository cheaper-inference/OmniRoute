import test from "node:test";
import assert from "node:assert/strict";

const { transformOpenAISSEToGeminiSSE } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");
const { buildStreamErrorChunks } = await import("../../open-sse/utils/streamHandler.ts");
const { formatTranslatedStreamError } = await import("../../open-sse/utils/streamErrorFormat.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const content = (text: string) => ({ choices: [{ index: 0, delta: { content: text } }] });

async function run(...frames: string[]) {
  const upstream = new Response(frames.join(""), {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
  const text = await transformOpenAISSEToGeminiSSE(upstream, "gemini-2.5-flash").text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => JSON.parse(line.slice(5)));
}

// The in-band failure frame the stream pipeline writes for OpenAI-format clients.
const inBandError = (code: number | string) => ({ error: { message: "upstream failed", code } });

test("an in-band error frame reaches a Gemini client as an RPC error frame", async () => {
  const frames = await run(frame(content("Hel")), frame(inBandError(502)), "data: [DONE]\n\n");
  const error = frames.find((f) => f.error)?.error;
  assert.ok(error, `error frame dropped; frames: ${JSON.stringify(frames)}`);
  assert.equal(error.code, 502);
  assert.equal(error.status, "UNAVAILABLE");
  assert.match(error.message, /upstream failed/);
  assert.ok(
    !frames.some((f) =>
      f.candidates?.some((c: { finishReason?: string }) => c.finishReason === "STOP")
    ),
    "the turn must not end with STOP"
  );
});

test("a 429 in-band error keeps its status as RESOURCE_EXHAUSTED", async () => {
  const frames = await run(frame(inBandError(429)));
  const error = frames.find((f) => f.error)?.error;
  assert.equal(error?.code, 429);
  assert.equal(error?.status, "RESOURCE_EXHAUSTED");
});

test("finish_reason error ends the turn with OTHER, not STOP", async () => {
  const frames = await run(
    frame({ choices: [{ index: 0, delta: {}, finish_reason: "error" }] }),
    "data: [DONE]\n\n"
  );
  const reasons = frames.flatMap((f) =>
    (f.candidates ?? []).map((c: { finishReason?: string }) => c.finishReason)
  );
  assert.ok(reasons.includes("OTHER"), `finish reasons: ${reasons.join(",")}`);
  assert.ok(!reasons.includes("STOP"));
});

test("a normal turn still ends with STOP", async () => {
  const frames = await run(
    frame(content("hi")),
    frame({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
    "data: [DONE]\n\n"
  );
  const reasons = frames.flatMap((f) =>
    (f.candidates ?? []).map((c: { finishReason?: string }) => c.finishReason)
  );
  assert.ok(reasons.includes("STOP"));
  assert.ok(!frames.some((f) => f.error));
});

// The frames the pipeline really writes to an OpenAI-format stream, which the native Gemini
// route then converts: buildStreamErrorChunks (streamHandler) and formatTranslatedStreamError
// (streamErrorFormat). Both carry a textual code such as "rate_limit_exceeded", never 429.
const pipelineFrame = (message: string, status: number) =>
  (buildStreamErrorChunks(message, status, FORMATS.OPENAI) as Uint8Array[])
    .map((chunk) => new TextDecoder().decode(chunk))
    .join("");

async function afterPartialText(errorFrames: string) {
  const frames = await run(frame(content("partial answer ")), errorFrames);
  const text = frames
    .flatMap((f) => f.candidates ?? [])
    .flatMap((c: { content?: { parts?: Array<{ text?: string }> } }) => c.content?.parts ?? [])
    .map((part: { text?: string }) => part.text ?? "")
    .join("");
  const finishReasons = frames.flatMap((f) =>
    (f.candidates ?? []).map((c: { finishReason?: string }) => c.finishReason)
  );
  return { text, error: frames.find((f) => f.error)?.error, finishReasons };
}

test("a real 429 frame from the pipeline, after partial text, stays 429 RESOURCE_EXHAUSTED", async () => {
  const seen = await afterPartialText(pipelineFrame("Rate limit reached for requests", 429));
  assert.equal(seen.text, "partial answer ");
  assert.equal(seen.error?.code, 429);
  assert.equal(seen.error?.status, "RESOURCE_EXHAUSTED");
  assert.ok(!seen.finishReasons.includes("STOP"));
});

test("a real 429 frame from formatTranslatedStreamError stays 429", async () => {
  const seen = await afterPartialText(
    formatTranslatedStreamError({ error: { code: "rate_limit_exceeded", message: "slow down" } })
  );
  assert.equal(seen.text, "partial answer ");
  assert.equal(seen.error?.code, 429);
  assert.equal(seen.error?.status, "RESOURCE_EXHAUSTED");
});

test("real 401 and 403 frames keep their own status", async () => {
  const unauthorized = await afterPartialText(pipelineFrame("Invalid key", 401));
  assert.deepEqual(
    [unauthorized.error?.code, unauthorized.error?.status],
    [401, "UNAUTHENTICATED"]
  );
  const forbidden = await afterPartialText(pipelineFrame("Not allowed", 403));
  assert.deepEqual([forbidden.error?.code, forbidden.error?.status], [403, "PERMISSION_DENIED"]);
});

test("a real 5xx frame from the pipeline stays a 5xx UNAVAILABLE after partial text", async () => {
  const seen = await afterPartialText(pipelineFrame("Upstream is down", 503));
  assert.equal(seen.text, "partial answer ");
  assert.ok(
    seen.error && seen.error.code >= 500 && seen.error.code <= 599,
    JSON.stringify(seen.error)
  );
  assert.equal(seen.error?.status, "UNAVAILABLE");
  assert.ok(!seen.finishReasons.includes("STOP"));
});

test("5xx frames that name their status keep it", async () => {
  const cases = [
    ["service_unavailable", 503, "UNAVAILABLE"],
    ["gateway_timeout", 504, "DEADLINE_EXCEEDED"],
    ["internal_server_error", 500, "INTERNAL"],
  ] as const;
  for (const [code, status, rpc] of cases) {
    const seen = await afterPartialText(
      formatTranslatedStreamError({ error: { code, message: "upstream failed" } })
    );
    assert.deepEqual([seen.error?.code, seen.error?.status], [status, rpc], code);
  }
});
