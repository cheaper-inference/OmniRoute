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
  matches(response: Response): boolean;
};

export function createFailoverOnlyTracker(): FailoverOnlyTracker {
  let stored: Response | null = null;
  return {
    track(response, connectionId, withRoutingTelemetry) {
      stored = isNoSameConnectionReplayResponse(response)
        ? withRoutingTelemetry(response, connectionId)
        : null;
    },
    get response() {
      return stored;
    },
    matches: isNoSameConnectionReplayResponse,
  };
}
