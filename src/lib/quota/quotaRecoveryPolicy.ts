/** Pure quota-recovery policy: replay safety, delay, terminal-response detection. */
const POLL_INTERVAL_MS = 60_000;
const TICKET_TTL_MS = 24 * 60 * 60_000;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** No tools, opaque continuation state, partial stream, or pinned account may be replayed. */
export function isSafeQuotaRecoveryBody(body: unknown): body is Record<string, unknown> {
  if (!isPlainRecord(body) || body.stream !== false) return false;
  if (Array.isArray(body.tools) && body.tools.length > 0) return false;
  if (body.tool_choice != null || body.previous_response_id != null) return false;
  if (body.parallel_tool_calls === true || (typeof body.n === "number" && body.n !== 1)) {
    return false;
  }
  const history = Array.isArray(body.messages)
    ? body.messages
    : Array.isArray(body.input)
      ? body.input
      : null;
  if (!history || history.length === 0) return false;
  return !history.some((entry) => {
    if (!isPlainRecord(entry)) return true;
    return (
      entry.role === "tool" ||
      entry.type === "function_call" ||
      entry.type === "function_call_output" ||
      entry.tool_calls != null ||
      entry.call_id != null
    );
  });
}

export function quotaRecoveryDelayMs(response: Response, now = Date.now()): number {
  const retryAfter = response.headers.get("retry-after");
  if (retryAfter) {
    const numeric = Number(retryAfter);
    const delay = Number.isFinite(numeric) ? numeric * 1000 : Date.parse(retryAfter) - now;
    if (Number.isFinite(delay) && delay > 0)
      return Math.min(Math.max(delay, POLL_INTERVAL_MS), TICKET_TTL_MS);
  }
  return POLL_INTERVAL_MS;
}

/** Status and error text must both support quota exhaustion; generic 429 is insufficient. */
export async function isTerminalQuotaResponse(response: Response): Promise<boolean> {
  if (![402, 429, 503].includes(response.status)) return false;
  const text = await response
    .clone()
    .text()
    .catch(() => "");
  if (text.length > 16_384) return false;
  return /quota[_\s-]*(?:exhausted|limit|reached)|credits?[_\s-]*exhausted|all\s+\d*\s*(?:accounts?|connections?)\s+(?:have\s+)?exhausted/i.test(
    text
  );
}
