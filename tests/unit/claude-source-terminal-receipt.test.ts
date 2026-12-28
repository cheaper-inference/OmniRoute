import test from "node:test";
import assert from "node:assert/strict";
import { claudeToOpenAIResponse } from "../../open-sse/translator/response/claude-to-openai.ts";

function state() {
  return {
    toolCalls: new Map(),
    toolNameMap: new Map(),
    messageId: null,
    model: null,
    finishReason: null,
    finishReasonSent: false,
    usage: null,
    upstreamError: undefined as { code: string } | undefined,
  };
}
const hasFinish = (xs: ReturnType<typeof claudeToOpenAIResponse>) =>
  !!xs?.some((x) => x.choices?.[0]?.finish_reason);
for (const [reason, want] of [
  ["end_turn", "stop"],
  ["tool_use", "tool_calls"],
  ["max_tokens", "length"],
  ["refusal", "content_filter"],
] as const) {
  test(`Claude ${reason} requires message_stop before translating finish`, () => {
    const s = state();
    claudeToOpenAIResponse({ type: "message_start", message: { id: "m", model: "claude" } }, s);
    const early = claudeToOpenAIResponse(
      { type: "message_delta", delta: { stop_reason: reason }, usage: { output_tokens: 5 } },
      s
    );
    assert.equal(hasFinish(early), false, "no terminal before upstream message_stop");
    const final = claudeToOpenAIResponse({ type: "message_stop" }, s);
    assert.equal(final?.find((x) => x.choices?.[0]?.finish_reason)?.choices[0].finish_reason, want);
  });
}
test("EOF after stop reason is left to the disconnect-aware handler", () => {
  // The translator no longer invents a failure at its own flush: a cut native
  // stream is classified by the disconnect-aware handler, which closes open
  // blocks and emits an honest max_tokens terminal instead of end_turn.
  const s = state();
  claudeToOpenAIResponse({ type: "message_start", message: { id: "m", model: "claude" } }, s);
  claudeToOpenAIResponse({ type: "message_delta", delta: { stop_reason: "end_turn" } }, s);
  assert.equal(claudeToOpenAIResponse(null, s), null);
  assert.equal(s.upstreamError, undefined);
});
test("repeated stop does not emit a second finish", () => {
  const s = state();
  claudeToOpenAIResponse({ type: "message_start", message: { id: "m", model: "claude" } }, s);
  claudeToOpenAIResponse({ type: "message_delta", delta: { stop_reason: "end_turn" } }, s);
  assert.equal(hasFinish(claudeToOpenAIResponse({ type: "message_stop" }, s)), true);
  assert.equal(hasFinish(claudeToOpenAIResponse({ type: "message_stop" }, s)), false);
  claudeToOpenAIResponse(null, s);
  assert.equal(s.upstreamError, undefined);
});
