/**
 * Provenance of self-inflicted execution failures.
 *
 * A 5xx whose text reads like a local host execution error (missing binary, broken pipe,
 * child process exit) or like an executor-result contract violation means this process
 * broke, not the upstream — but the same prose can arrive in an upstream body, and prose
 * alone must never prove origin. Only a Response this process built from a THROWN error
 * classified as such (isLocalExecutionFailureError) is branded; the WeakSet identity cannot
 * be forged by an upstream body or header. The crash-storm breaker
 * (open-sse/services/crashStormBreaker.ts) feeds on the brand only. Internal wrappers that
 * must allocate a new Response inherit the brand.
 */
const localExecutionFailureResponses = new WeakSet<Response>();

/** Brand the Response this process built for a thrown local execution failure. */
export function markLocalExecutionFailureResponse(response: Response): Response {
  localExecutionFailureResponses.add(response);
  return response;
}

/** True only for a failure Response this process built from a thrown local execution error. */
export function isMarkedLocalExecutionFailureResponse(response: Response): boolean {
  return localExecutionFailureResponses.has(response);
}

/** Preserve the brand when an internal response wrapper must allocate. */
export function inheritLocalExecutionFailureResponse(source: Response, target: Response): Response {
  if (localExecutionFailureResponses.has(source)) localExecutionFailureResponses.add(target);
  return target;
}
