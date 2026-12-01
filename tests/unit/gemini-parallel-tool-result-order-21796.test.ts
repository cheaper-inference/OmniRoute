import "../_setup/isolateDataDir.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { openaiToGeminiRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";
import {
  storeGeminiThoughtSignature,
  buildGeminiThoughtSignatureKey,
} from "../../open-sse/services/geminiThoughtSignatureStore.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(resetDbInstance);

// #21796: on a parallel streamed tool turn Gemini sends the thoughtSignature on the first
// functionCall only. The Gemini 4 follow-up then translates a signed call into a native
// functionResponse and the signature-less sibling into inert context text. That text was
// appended AFTER the functionResponse, so the tool-result user turn ended on a text part and
// Gemini answered 400 "Requests ending with a model turn are not supported."
// `moveFunctionResponsesLast` already encodes the rule for merged turns; the single-turn
// builder has to honor it too.

type GeminiPart = {
  text?: string;
  functionCall?: { name?: string };
  functionResponse?: { name?: string };
  thoughtSignature?: string;
};
type GeminiContent = { role?: string; parts?: GeminiPart[] };

const NAMESPACE = "conn-21796-parallel-result-order";
const SIGNED_ID = "call_21796_signed";
const UNSIGNED_ID = "call_21796_unsigned";

function translate() {
  // Only the first call of the turn carries a signature, exactly as a parallel streamed
  // Gemini 4 turn delivers it.
  storeGeminiThoughtSignature(
    buildGeminiThoughtSignatureKey(NAMESPACE, SIGNED_ID),
    "SIG_21796_FIRST_CALL"
  );
  return openaiToGeminiRequest(
    "gemini-4-neon",
    {
      messages: [
        { role: "user", content: "read a.txt and list src at the same time" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: SIGNED_ID,
              type: "function",
              function: { name: "read_file", arguments: '{"path":"a.txt"}' },
            },
            {
              id: UNSIGNED_ID,
              type: "function",
              function: { name: "list_dir", arguments: '{"path":"src"}' },
            },
          ],
        },
        { role: "tool", tool_call_id: SIGNED_ID, content: "file body" },
        { role: "tool", tool_call_id: UNSIGNED_ID, content: "src/a.ts\nsrc/b.ts" },
      ],
      tools: [
        { type: "function", function: { name: "read_file", parameters: { type: "object" } } },
        { type: "function", function: { name: "list_dir", parameters: { type: "object" } } },
      ],
    },
    true,
    { _signatureNamespace: NAMESPACE },
    { signaturelessToolCallMode: "context" }
  ) as { contents: GeminiContent[] };
}

test("a parallel tool-result turn ends on its functionResponse, not on the context text (#21796)", () => {
  const result = translate();
  const toolResultTurn = result.contents.find((content) =>
    (content.parts ?? []).some((part) => part.functionResponse)
  );
  assert.ok(toolResultTurn, "expected a user turn carrying the native functionResponse");
  assert.equal(toolResultTurn!.role, "user");

  const parts = toolResultTurn!.parts ?? [];
  assert.equal(
    parts[parts.length - 1]?.functionResponse !== undefined,
    true,
    `Gemini 4 requires the turn to end on functionResponse; got ${JSON.stringify(
      parts.map((part) =>
        part.functionResponse ? "functionResponse" : part.text !== undefined ? "text" : "other"
      )
    )}`
  );
  // The signature-less sibling's result is still preserved as inert context, just first.
  assert.equal(
    parts.some((part) => typeof part.text === "string" && part.text.includes("src/a.ts")),
    true,
    "the signature-less tool result must still travel as context text"
  );
});

test("a single signature-less tool-result turn keeps the context text when no native part is emitted", () => {
  const result = openaiToGeminiRequest(
    "gemini-4-neon",
    {
      messages: [
        { role: "user", content: "list src" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call_21796_only_unsigned",
              type: "function",
              function: { name: "list_dir", arguments: '{"path":"src"}' },
            },
          ],
        },
        { role: "tool", tool_call_id: "call_21796_only_unsigned", content: "src/a.ts" },
      ],
      tools: [{ type: "function", function: { name: "list_dir", parameters: { type: "object" } } }],
    },
    true,
    { _signatureNamespace: NAMESPACE },
    { signaturelessToolCallMode: "context" }
  ) as { contents: GeminiContent[] };

  const texts = result.contents
    .flatMap((content) => content.parts ?? [])
    .filter((part) => typeof part.text === "string")
    .map((part) => part.text ?? "");
  assert.equal(
    texts.some((text) => text.includes("src/a.ts")),
    true,
    "a turn with no native functionResponse still carries the context text"
  );
});
