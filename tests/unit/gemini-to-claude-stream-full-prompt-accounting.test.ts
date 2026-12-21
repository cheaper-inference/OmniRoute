/**
 * Companion to openai-to-claude-stream-full-prompt-accounting.test.ts.
 *
 * Gemini's promptTokenCount includes cached content, while the Anthropic client
 * projection subtracts it. Keep both on state.usage so streaming accounting and
 * call_logs record the full input, and strip the accounting-only field from the
 * client message_delta.
 *
 * Runner: node --import tsx/esm --test tests/unit/gemini-to-claude-stream-full-prompt-accounting.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";

const { geminiToClaudeResponse } =
  await import("../../open-sse/translator/response/gemini-to-claude.ts");
const { resolveStreamAccountingUsage } =
  await import("../../open-sse/utils/streamAccountingUsage.ts");
const { getLoggedInputTokens } = await import("../../src/lib/usage/tokenAccounting.ts");

test("Gemini promptTokenCount survives as the accounting total", () => {
  const state: Record<string, unknown> = {};
  const out = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }],
      usageMetadata: {
        promptTokenCount: 5000,
        candidatesTokenCount: 100,
        cachedContentTokenCount: 4800,
        thoughtsTokenCount: 20,
      },
    },
    state
  ) as Array<Record<string, unknown>>;

  const usage = state.usage as Record<string, unknown>;
  assert.equal(usage.prompt_tokens, 5000);
  assert.equal(usage.input_tokens, 200);
  assert.equal(usage.cache_read_input_tokens, 4800);
  assert.equal(getLoggedInputTokens(usage), 5000);

  const accounting = resolveStreamAccountingUsage({
    usage: usage as never,
    native: false,
    nativeUsage: null,
    body: { contents: [{ role: "user", parts: [{ text: "hello" }] }] },
    contentLength: 1024,
    format: "gemini",
  });
  assert.equal(accounting?.promptTokenCount, 5000);

  const delta = out.find((event) => event?.type === "message_delta");
  assert.ok(delta, "message_delta emitted");
  const clientUsage = delta.usage as Record<string, unknown>;
  assert.equal(clientUsage.input_tokens, 200);
  assert.equal(clientUsage.cache_read_input_tokens, 4800);
  assert.equal(clientUsage.prompt_tokens, undefined);
});
