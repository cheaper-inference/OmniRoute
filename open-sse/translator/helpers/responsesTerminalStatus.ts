/**
 * A truncated (finish_reason "length") or filtered ("content_filter") generation
 * must surface as status:"incomplete" + incomplete_details — the real OpenAI
 * Responses API contract, already honored by the ChatGPT-web bridge in
 * vendor/codex-chatgpt-web/bridge.ts — and not silently as "completed", which
 * gives a caller no signal that the output was cut off mid-generation rather
 * than the model actually finishing. An upstream error is a harder failure and
 * still wins: with `hasUpstreamError`, or a finish_reason "error", emit the failure terminal.
 *
 * Mutates `response` in place and returns the terminal SSE event type to emit.
 */
export function finalizeResponsesTerminalStatus(
  response: Record<string, unknown>,
  finishReason: unknown,
  hasUpstreamError = false
): "response.completed" | "response.incomplete" | "response.failed" {
  if (hasUpstreamError) return "response.failed";
  // A Chat finish_reason "error" with no error object (a bare terminal chunk) is still a failure.
  if (finishReason === "error") {
    response.status = "failed";
    if (!response.error) {
      response.error = { code: "upstream_error", message: "Upstream finished with an error" };
    }
    return "response.failed";
  }
  const reason =
    finishReason === "length"
      ? "max_output_tokens"
      : finishReason === "content_filter"
        ? "content_filter"
        : undefined;
  if (!reason) return "response.completed";
  response.status = "incomplete";
  response.incomplete_details = { reason };
  return "response.incomplete";
}

/**
 * True for a Responses body that may end with no output on purpose once the native
 * turn is trusted: an ordinary completion, or the status given above to a filtered
 * turn such as a Claude refusal. `max_output_tokens` stays out because that output
 * was cut short, not withheld.
 */
export function isDeliberateEmptyResponsesTerminal(body: Record<string, unknown>): boolean {
  if (body.status === "completed") return true;
  const details = body.incomplete_details as Record<string, unknown> | null | undefined;
  return body.status === "incomplete" && details?.reason === "content_filter";
}
