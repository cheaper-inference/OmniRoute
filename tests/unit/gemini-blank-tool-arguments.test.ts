import test from "node:test";
import assert from "node:assert/strict";

// #24925: a call whose arguments are cut off is dropped. A call without arguments is complete,
// also when the provider writes them as blank text or as null.
const { openaiToAntigravityResponse } =
  await import("../../open-sse/translator/response/openai-to-antigravity.ts");
const { openAIChunkToGeminiChunk } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");
const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Reply = { candidates: Array<{ content: { parts: unknown[] }; finishReason?: string }> };
const choice = (key: "delta" | "message", args: string) => ({
  index: 0,
  [key]: {
    tool_calls: [
      { index: 0, id: "c1", type: "function", function: { name: "now", arguments: args } },
    ],
  },
  finish_reason: "tool_calls",
});
const routes: Array<[string, (args: string) => Reply]> = [
  [
    "envelope, stream",
    (args) =>
      (openaiToAntigravityResponse({ choices: [choice("delta", args)] }, {}) as { response: Reply })
        .response,
  ],
  [
    "envelope, non-stream",
    (args) =>
      (
        translateNonStreamingResponse(
          { object: "chat.completion", choices: [choice("message", args)] },
          FORMATS.OPENAI,
          FORMATS.ANTIGRAVITY
        ) as { response: Reply }
      ).response,
  ],
  [
    "/v1beta, stream",
    (args) =>
      openAIChunkToGeminiChunk({ choices: [choice("delta", args)] } as never, "m", {}) as Reply,
  ],
];

for (const [route, reply] of routes) {
  test(`${route}: blank or null arguments are a complete call`, () => {
    for (const args of ["", " ", "\n", "null"]) {
      const [candidate] = reply(args).candidates;
      const [part] = candidate.content.parts as Array<{ functionCall?: Record<string, unknown> }>;
      assert.equal(part.functionCall?.name, "now", JSON.stringify(args));
      assert.deepEqual(part.functionCall?.args, {}, JSON.stringify(args));
      assert.equal(candidate.finishReason, "STOP", JSON.stringify(args));
    }
  });

  test(`${route}: cut-off arguments are still dropped`, () => {
    const [candidate] = reply('{"path":"a').candidates;
    assert.equal(JSON.stringify(candidate.content.parts).includes("functionCall"), false);
    assert.equal(candidate.finishReason, "MALFORMED_FUNCTION_CALL");
  });
}
