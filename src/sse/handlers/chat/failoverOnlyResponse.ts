/**
 * Bookkeeping for custom OpenAI-compatible node failures that produced no usable answer.
 *
 * Another key or combo target may serve the request, but the connection that dispatched it
 * must not be replayed on this request (#23766). The tracker remembers the wrapped failure
 * so the account loop can return it once every other key has been exhausted. Each failure
 * replaces the stored response: a later non-failover failure clears it so the loop reports
 * that newer failure instead of an older one.
 *
 * The failed connections are tracked in a request-scoped list keyed by the request-scoped
 * object every dispatch of the request already carries (`requestScope`, the
 * revokedCredentialFailover guard in chat.ts). Combo targets, redirects, fallback hops and
 * cooldown restarts therefore share one list: the request's sequential retry/failover paths
 * skip a connection that dispatched an ambiguous request, even when a later target or key
 * returns an ordinary failure that clears the stored response. Targets that run in parallel
 * can still reach the same connection.
 */
import { isNoSameConnectionReplayResponse } from "@omniroute/open-sse/utils/noReplayResponse.ts";

type RoutingTelemetryWrapper = (
  response: Response,
  connectionId: string | null | undefined
) => Response;

export type FailoverOnlyTracker = {
  track(
    response: Response,
    connectionId: string | null | undefined,
    withRoutingTelemetry: RoutingTelemetryWrapper
  ): void;
  readonly response: Response | null;
  readonly connectionIds: ReadonlySet<string>;
  matches(response: Response): boolean;
};

const requestConnectionIds = new WeakMap<object, Set<string>>();

function connectionIdsFor(requestScope: object | null | undefined): Set<string> {
  if (!requestScope || (typeof requestScope !== "object" && typeof requestScope !== "function")) {
    return new Set<string>();
  }
  let connectionIds = requestConnectionIds.get(requestScope);
  if (!connectionIds) {
    connectionIds = new Set<string>();
    requestConnectionIds.set(requestScope, connectionIds);
  }
  return connectionIds;
}

/** Connections already marked failover-only for this request (it may be dispatched across combo targets). */
export function failoverOnlyConnectionIdsForRequest(
  requestScope?: object | null
): ReadonlySet<string> {
  return connectionIdsFor(requestScope);
}

export function createFailoverOnlyTracker(requestScope?: object | null): FailoverOnlyTracker {
  let stored: Response | null = null;
  const connectionIds = connectionIdsFor(requestScope);
  return {
    track(response, connectionId, withRoutingTelemetry) {
      if (!isNoSameConnectionReplayResponse(response)) {
        stored = null;
        return;
      }
      if (connectionId) connectionIds.add(connectionId);
      stored = withRoutingTelemetry(response, connectionId);
    },
    get response() {
      return stored;
    },
    get connectionIds() {
      return connectionIds;
    },
    matches: isNoSameConnectionReplayResponse,
  };
}
