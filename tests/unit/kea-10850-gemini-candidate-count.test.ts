import test from "node:test";
import assert from "node:assert/strict";

// KEA-10850: /v1beta generateContent returned 1 candidate for candidateCount 2.
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { convertOpenAIResponseToGemini } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");

test("KEA-10850: generationConfig.candidateCount becomes n", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "Name one color." }] }],
      generationConfig: { candidateCount: 2, maxOutputTokens: 10 },
    },
    "cheaperinference/gpt-5.4-nano",
    false
  ) as { n?: number };
  assert.equal(out.n, 2);
});

test("KEA-10850: every OpenAI choice becomes its own Gemini candidate", async () => {
  const upstream = Response.json({
    id: "x",
    object: "chat.completion",
    model: "m",
    choices: [
      { index: 0, message: { role: "assistant", content: "Red" }, finish_reason: "stop" },
      { index: 2, message: { role: "assistant", content: "Blue" }, finish_reason: "stop" },
    ],
    usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 },
  });
  const res = await convertOpenAIResponseToGemini(upstream, "m");
  const body = (await res.json()) as {
    candidates: Array<{ index?: number; content: { parts: Array<{ text?: string }> } }>;
  };
  assert.equal(body.candidates.length, 2);
  assert.equal(body.candidates[1].content.parts[0].text, "Blue");
  assert.deepEqual(
    body.candidates.map((candidate) => candidate.index),
    [0, 2]
  );
});
