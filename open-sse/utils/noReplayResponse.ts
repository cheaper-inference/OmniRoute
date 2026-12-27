/**
 * In-process routing markers for a provider response.
 *
 * `noReplayResponse` — never replay this request anywhere. A custom JSON API node calls a
 * business endpoint whose request may already have had side effects, even when it answered
 * with an error or an empty reply. Its response is marked here so neither the account
 * fallback (src/sse/handlers/chat.ts) nor a combo fallback target
 * (open-sse/services/combo/noReplayLatch.ts) sends the request again.
 *
 * `noSameConnectionReplayResponse` — never replay this request on the connection that
 * dispatched it, but another key or combo target may still serve it. A custom
 * OpenAI-compatible chat node that produced no usable answer (a 5xx the node answered with
 * an empty body, or a connection dropped before any response) leaves the failover chain
 * intact while the connection that may have run the inference is not hit again. A reply cut
 * after a 2xx, 408 or 504, a body timeout or a reply over the size cap stays absolutely
 * non-replayable.
 *
 * Identity lives in a WeakSet keyed by the Response object, like the provider-probe and
 * empty-turn markers; a wrapped/cloned Response must inherit it explicitly. It is never
 * read from, or written to, anything a client can send.
 */
const noReplayResponses = new WeakSet<Response>();
const noSameConnectionReplayResponses = new WeakSet<Response>();
const afterUpstreamResponseErrors = new WeakSet<object>();

// A local admission failure must stop replay without counting as a provider attempt.
const localPolicyFailures = new WeakSet<Response>();

// Local context overflow can depend on the combo path even for the same wire model.
const localContextOverflows = new WeakSet<Response>();

export function markLocalContextOverflow(response: Response): void {
  localContextOverflows.add(response);
}

export function isLocalContextOverflow(response: Response): boolean {
  return localContextOverflows.has(response);
}

export function isLocalContextRejection(response: Response): boolean {
  return isLocalPolicyFailure(response) || isLocalContextOverflow(response);
}

export function inheritLocalContextOverflow(source: Response, destination: Response): Response {
  if (isLocalContextOverflow(source)) markLocalContextOverflow(destination);
  return destination;
}

export function markLocalPolicyFailure(response: Response): Response {
  localPolicyFailures.add(response);
  return markNoReplayResponse(response);
}

export function isLocalPolicyFailure(response: Response): boolean {
  return localPolicyFailures.has(response);
}

export function markNoReplayResponse<T extends Response | null | undefined>(response: T): T {
  if (response) noReplayResponses.add(response);
  return response;
}

export function isNoReplayResponse(response: unknown): boolean {
  return (
    typeof response === "object" && response !== null && noReplayResponses.has(response as Response)
  );
}

export function inheritNoReplayResponse(source: Response, destination: Response): Response {
  if (isLocalPolicyFailure(source)) return markLocalPolicyFailure(destination);
  if (isNoReplayResponse(source)) markNoReplayResponse(destination);
  return destination;
}

export function markNoSameConnectionReplayResponse<T extends Response | null | undefined>(
  response: T
): T {
  if (response) noSameConnectionReplayResponses.add(response);
  return response;
}

export function isNoSameConnectionReplayResponse(response: unknown): boolean {
  return (
    typeof response === "object" &&
    response !== null &&
    noSameConnectionReplayResponses.has(response as Response)
  );
}

export function inheritNoSameConnectionReplayResponse(
  source: Response,
  destination: Response
): Response {
  if (isNoSameConnectionReplayResponse(source)) markNoSameConnectionReplayResponse(destination);
  return destination;
}

// A whole non-streaming 408/504 is final for a custom node, so a cut one must be too. Every
// other error status fails over when whole, and a cut body does not make it stricter.
const FINAL_TIMEOUT_STATUSES = new Set([408, 504]);

/**
 * Record that a thrown failure happened after an upstream response had already arrived
 * (a non-streaming body read cut, timed out or over the cap after a 2xx, 408 or 504). The
 * custom-node replay policy reads this tag on the error (directly or via `originalError`)
 * so the failure stays absolutely non-replayable (#23766). Without it the broken read looks
 * like a connection that dropped before answering. Stored in a WeakSet, not as a property:
 * the error object may be frozen or non-extensible, and tagging must never replace it.
 */
export function markErrorAfterUpstreamResponse(error: unknown, upstreamStatus: number): void {
  const staysFinal =
    (upstreamStatus >= 200 && upstreamStatus < 300) || FINAL_TIMEOUT_STATUSES.has(upstreamStatus);
  if (staysFinal && error && typeof error === "object") {
    afterUpstreamResponseErrors.add(error);
  }
}

/** True when {@link markErrorAfterUpstreamResponse} tagged this error as a final failure. */
export function isAfterUpstreamResponseError(error: unknown): boolean {
  return typeof error === "object" && error !== null && afterUpstreamResponseErrors.has(error);
}
