import test from "node:test";
import assert from "node:assert/strict";

const { transformOpenAISSEToGeminiSSE } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");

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
