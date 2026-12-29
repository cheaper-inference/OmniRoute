/**
 * Carry per-Response routing policies from the provider response onto the wrapper that
 * chat.ts / chatHelpers.ts actually return. Both markers live in module-level WeakMaps keyed by
 * the Response object, so a cloned/wrapped Response loses them unless they are copied here:
 *  - provider-probe provenance (`providerProbeResult`);
 *  - the trusted empty-turn execution record (#16072, `emptyTurnPolicy`), without which a
 *    valid empty terminal turn is re-classified as a failed empty response after wrapping;
 *  - the custom JSON no-replay marker (`noReplayResponse`), so a combo never replays a
 *    business request on another target;
 *  - the no-same-connection replay marker (`noSameConnectionReplayResponse`), so a custom
 *    OpenAI-compatible chat node that produced no usable answer fails over to another key or
 *    combo target without hitting the connection that dispatched it again;
 *  - the local execution failure brand (`localExecutionFailureResponse`), so the combo's
 *    crash-storm breaker still sees that this process, not the upstream, failed.
 *
 * Extracted so the frozen chat.ts / chatHelpers.ts do not grow (file-size gate).
 */
import { inheritClaudeScopeHeaders } from "@omniroute/open-sse/services/claudeScopeHeaders.ts";
import { inheritEmptyTurnPolicy } from "@omniroute/open-sse/utils/emptyTurnPolicy.ts";
import {
  inheritNoReplayResponse,
  inheritNoSameConnectionReplayResponse,
  isNoReplayResponse,
  markNoReplayResponse,
} from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { inheritLocalExecutionFailureResponse } from "@omniroute/open-sse/utils/localExecutionFailureResponse.ts";
import { isCustomJsonProviderData } from "@omniroute/open-sse/utils/customJson.ts";
import { inheritProviderProbeResponse } from "@/shared/utils/providerProbeResult";
import {
  markAmbiguousCustomNodeFailure,
  type CustomNodeFailureResult,
} from "./customNodeReplayPolicy.ts";

export { inheritProviderProbeResponse, isNoReplayResponse };

export function inheritResponsePolicies(source: Response, target: Response): Response {
  return inheritClaudeScopeHeaders(
    source,
    inheritNoSameConnectionReplayResponse(
      source,
      inheritNoReplayResponse(
        source,
        inheritEmptyTurnPolicy(
          source,
          inheritLocalExecutionFailureResponse(source, inheritProviderProbeResponse(source, target))
        )
      )
    )
  );
}

/**
 * Apply custom-node response policies right after dispatch: a custom JSON API node's reply
 * is never replayed; a custom OpenAI-compatible node's ambiguous failure carries the
 * no-same-connection or absolute no-replay marker (see customNodeReplayPolicy.ts).
 */
export function markCustomNodeResponsePolicies(
  provider: unknown,
  result: CustomNodeFailureResult,
  providerSpecificData: unknown
): void {
  markCustomJsonNoReplay(result.response ?? null, providerSpecificData);
  markAmbiguousCustomNodeFailure(provider, result);
}

/**
 * Custom JSON API nodes call business endpoints whose request may already have taken
 * effect: mark the response so neither account fallback nor a combo target replays it.
 */
export function markCustomJsonNoReplay(
  response: Response | null | undefined,
  providerSpecificData: unknown
): void {
  if (isCustomJsonProviderData(providerSpecificData)) markNoReplayResponse(response);
}
