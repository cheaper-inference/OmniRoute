import test from "node:test";
import assert from "node:assert/strict";

// The /v1beta/models converter shares the Gemini call-id pairing with the gemini-to-openai
// translator (#22141): ids for id-less calls are stable and never reuse an id from the history.
const { convertGeminiToInternal } =
  await import("../../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

type Msg = { role: string; tool_call_id?: string; tool_calls?: Array<{ id: string }> };

const idLess = () => ({
  contents: [
    { role: "user", parts: [{ text: "weather?" }] },
    { role: "model", parts: [{ functionCall: { name: "get", args: { q: "a" } } }] },
    { role: "user", parts: [{ functionResponse: { name: "get", response: { r: "1" } } }] },
  ],
});

const mixed = () => ({
  contents: [
    { role: "user", parts: [{ text: "go" }] },
    {
      role: "model",
      parts: [
        { functionCall: { name: "get", args: { q: "a" } } },
        { functionCall: { id: "call_gemini_0", name: "put", args: { q: "b" } } },
      ],
    },
    {
      role: "user",
      parts: [
        { functionResponse: { name: "get", response: { r: "1" } } },
        { functionResponse: { id: "call_gemini_0", name: "put", response: { r: "2" } } },
      ],
    },
  ],
});

test("the same id-less history converts to identical messages twice", async () => {
  const a = convertGeminiToInternal(idLess() as never, "gemini-2.5-pro", false);
  await new Promise((resolve) => setTimeout(resolve, 5));
  const b = convertGeminiToInternal(idLess() as never, "gemini-2.5-pro", false);
  assert.deepEqual(a.messages, b.messages);
});

test("an explicit id in the history is reserved before ids are generated", () => {
  const messages = convertGeminiToInternal(mixed() as never, "gemini-2.5-pro", false)
    .messages as Msg[];
  const callIds = messages.flatMap((m) => (m.tool_calls ?? []).map((c) => c.id));
  assert.equal(callIds.length, 2);
  assert.equal(new Set(callIds).size, 2, "call ids collide: " + callIds.join(", "));
  assert.equal(callIds[1], "call_gemini_0");
  const replyIds = messages.filter((m) => m.role === "tool").map((m) => m.tool_call_id);
  assert.deepEqual(replyIds, callIds);
});
