import test from "node:test";
import assert from "node:assert/strict";

const { transformOpenAISSEToGeminiSSE, convertOpenAIResponseToGemini } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");
const { openaiToAntigravityResponse } =
  await import("../../open-sse/translator/response/openai-to-antigravity.ts");
const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const REFUSAL = "I can't help with that request.";

const frame = (delta: Record<string, unknown>, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-1",
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finish }],
  })}\n\n`;

function textOf(parts: Array<Record<string, unknown>> | undefined): string {
  return (parts ?? []).map((part) => String(part.text ?? "")).join("");
}

test("Gemini stream: a refusal delta reaches the client as text", async () => {
  const upstream = new Response(
    frame({ role: "assistant", refusal: REFUSAL }) + frame({}, "stop") + "data: [DONE]\n\n",
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const sse = await transformOpenAISSEToGeminiSSE(upstream, "gemini-2.5-flash").text();
  const frames = sse
    .split("\n")
    .filter((line) => line.startsWith("data:") && line.includes("{"))
    .map((line) => JSON.parse(line.slice(5)));
  const text = frames.map((f) => textOf(f.candidates?.[0]?.content?.parts)).join("");
  assert.equal(text, REFUSAL);
});

test("Gemini non-stream: a message refusal reaches the client as text", async () => {
  const upstream = Response.json({
    id: "c1",
    object: "chat.completion",
    model: "gpt-4o-mini",
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: null, refusal: REFUSAL },
        finish_reason: "stop",
      },
    ],
  });
  const body = (await (
    await convertOpenAIResponseToGemini(upstream, "gemini-2.5-flash")
  ).json()) as {
    candidates: Array<{ content: { parts: Array<Record<string, unknown>> } }>;
  };
  assert.equal(textOf(body.candidates[0].content.parts), REFUSAL);
});

test("Antigravity stream: a refusal delta becomes a text part", () => {
  const result = openaiToAntigravityResponse(
    {
      id: "chatcmpl-1",
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta: { role: "assistant", refusal: REFUSAL }, finish_reason: null }],
    },
    {}
  );
  assert.equal(textOf(result.response.candidates[0].content.parts), REFUSAL);
});

test("Gemini-family non-stream (translateNonStreamingResponse): a message refusal becomes a text part", () => {
  const result = translateNonStreamingResponse(
    {
      id: "c1",
      object: "chat.completion",
      model: "gpt-4o-mini",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: null, refusal: REFUSAL },
          finish_reason: "stop",
        },
      ],
    },
    FORMATS.OPENAI,
    FORMATS.ANTIGRAVITY
  ) as { response: { candidates: Array<{ content: { parts: Array<Record<string, unknown>> } }> } };
  assert.equal(textOf(result.response.candidates[0].content.parts), REFUSAL);
});

test("content and refusal in one delta are both kept, content first", () => {
  const result = openaiToAntigravityResponse(
    {
      id: "chatcmpl-2",
      model: "gpt-4o-mini",
      choices: [
        { index: 0, delta: { content: "Partial. ", refusal: REFUSAL }, finish_reason: null },
      ],
    },
    {}
  );
  assert.equal(textOf(result.response.candidates[0].content.parts), `Partial. ${REFUSAL}`);
});

test("a normal turn without refusal is unchanged", () => {
  const result = openaiToAntigravityResponse(
    {
      id: "chatcmpl-3",
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta: { content: "Hello" }, finish_reason: null }],
    },
    {}
  );
  assert.deepEqual(result.response.candidates[0].content.parts, [{ text: "Hello" }]);
});

test("/v1beta generateContent and streamGenerateContent carry a refusal as text", async () => {
  const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
  const harness = await createChatPipelineHarness("gemini-refusal-route");
  const { POST } = await import("../../src/app/api/v1beta/models/[...path]/route.ts");
  try {
    for (const action of ["generateContent", "streamGenerateContent"]) {
      await harness.resetStorage();
      await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
      globalThis.fetch = async (_input, init) =>
        JSON.parse(String(init?.body)).stream
          ? new Response(
              frame({ role: "assistant", refusal: REFUSAL }) +
                frame({}, "stop") +
                "data: [DONE]\n\n",
              { status: 200, headers: { "content-type": "text/event-stream" } }
            )
          : Response.json({
              id: "c1",
              object: "chat.completion",
              model: "gpt-4o-mini",
              choices: [
                {
                  index: 0,
                  message: { role: "assistant", content: null, refusal: REFUSAL },
                  finish_reason: "stop",
                },
              ],
            });

      const response = await POST(
        harness.buildRequest({
          url: `http://localhost/v1beta/models/openai/gpt-4o-mini:${action}`,
          body: { contents: [{ role: "user", parts: [{ text: "hi" }] }] },
        }),
        { params: Promise.resolve({ path: ["openai", `gpt-4o-mini:${action}`] }) }
      );
      const body = await response.text();

      assert.equal(response.status, 200, body);
      assert.ok(body.includes(REFUSAL), `${action}: ${body.slice(0, 600)}`);
    }
  } finally {
    await harness.cleanup();
  }
});
