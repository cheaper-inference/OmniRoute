/**
 * Bookkeeping for custom OpenAI-compatible node failures that produced no usable answer.
 *
 * Another key or combo target may serve the request, but the connection that dispatched it
 * must not be replayed on this request (#23766). The tracker remembers the wrapped failure
 * so the account loop can return it once every other key has been exhausted. Each failure
 * replaces the stored response: a later non-failover failure clears it so the loop reports
 * that newer failure instead of an older one.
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

export function createFailoverOnlyTracker(): FailoverOnlyTracker {
  let stored: Response | null = null;
  // Every connection that dispatched an ambiguous request stays excluded for the rest of
  // this request, including across a cooldown-aware restart that rebuilds the account loop's
  // exclusion set (#23766). A later ordinary failure clears `stored` but not this set.
  const connectionIds = new Set<string>();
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
