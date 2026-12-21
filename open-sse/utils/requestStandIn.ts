/**
 * Where an upstream error has no body, the execution pipeline reports the request it sent in the
 * body's place. That stand-in is our own request, not the upstream's answer. A check that takes a
 * verdict from the fields of the upstream's error asks here first and does not read it.
 *
 * Tracked by identity, so nothing is added to the body. Only an object can be tracked.
 */
const requestStandIns = new WeakSet<object>();

/** Note that `body` stands in for an empty upstream error body. Returns it unchanged. */
export function asRequestStandIn<T>(body: T): T {
  if (body !== null && typeof body === "object") requestStandIns.add(body);
  return body;
}

export function isRequestStandIn(body: unknown): boolean {
  return body !== null && typeof body === "object" && requestStandIns.has(body);
}
