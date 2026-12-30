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
 *    OpenAI-compatible chat node that produced no usable answer, or a provider that bills per
 *    request, fails over to another key or combo target without hitting the connection that
 *    dispatched it again;
 *  - the local execution failure brand (`localExecutionFailureResponse`), so the combo's
 *    crash-storm breaker still sees that this process, not the upstream, failed;
 *  - the local key-policy marker (`resolvedModelAccess`, a symbol on the Response), so a combo
 *    does not read OmniRoute's own refusal as a provider failure and lock the model.
 *
 * Extracted so the frozen chat.ts / chatHelpers.ts do not grow (file-size gate).
 */
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { inheritClaudeScopeHeaders } from "@omniroute/open-sse/services/claudeScopeHeaders.ts";
import {
  getTrustedLocalRateLimitError,
  getTrustedLocalRateLimitResponse,
} from "@omniroute/open-sse/services/rateLimitManager/errors.ts";
import { inheritLocalModelPolicyResponse } from "@omniroute/open-sse/services/resolvedModelAccess.ts";
import { inheritEmptyTurnPolicy } from "@omniroute/open-sse/utils/emptyTurnPolicy.ts";
import {
  inheritNoReplayResponse,
  inheritNoSameConnectionReplayResponse,
  isNoReplayResponse,
  markNoReplayResponse,
  markNoSameConnectionReplayResponse,
} from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { inheritLocalExecutionFailureResponse } from "@omniroute/open-sse/utils/localExecutionFailureResponse.ts";
import { isCustomJsonProviderData } from "@omniroute/open-sse/utils/customJson.ts";
import { inheritProviderProbeResponse } from "@/shared/utils/providerProbeResult";
import {
  isDefiniteCustomNodeRejection,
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
          inheritLocalExecutionFailureResponse(
            source,
            inheritProviderProbeResponse(source, inheritLocalModelPolicyResponse(source, target))
          )
        )
      )
    )
  );
}

/**
 * Apply response policies right after dispatch: a custom JSON API node's reply is never
 * replayed; a custom OpenAI-compatible node's ambiguous failure carries the
 * no-same-connection or absolute no-replay marker (see customNodeReplayPolicy.ts); an
 * ambiguous failure of a provider that bills per request carries the no-same-connection one.
 */
export function markCustomNodeResponsePolicies(
  provider: unknown,
  result: CustomNodeFailureResult,
  providerSpecificData: unknown
): void {
  markCustomJsonNoReplay(result.response ?? null, providerSpecificData);
  markAmbiguousCustomNodeFailure(provider, result);
  markAmbiguousBilledFailure(provider, result);
}

/**
 * The provider may have accepted, and charged for, a request that failed without a definite
 * rejection. Another account or combo target may still serve it.
 */
function markAmbiguousBilledFailure(provider: unknown, result: CustomNodeFailureResult): void {
  if (result.success || !result.response || typeof provider !== "string") return;
  if (!getRegistryEntry(provider)?.billsPerRequest) return;
  if (isDefiniteCustomNodeRejection(result)) return;
  // A 503 from our own queue: the request never left OmniRoute. Streaming brands the response;
  // without streaming only the original error carries the provenance.
  const local =
    getTrustedLocalRateLimitResponse(result.response) ??
    getTrustedLocalRateLimitError(result.originalError);
  if (local?.status === 503) return;
  markNoSameConnectionReplayResponse(result.response);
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
