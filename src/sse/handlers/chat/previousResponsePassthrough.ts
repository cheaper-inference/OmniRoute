import { getActiveExclusiveConnectionLease } from "@/lib/db/exclusiveConnectionLeases";
import { getProviderConnections } from "@/lib/db/providers";
import { isDetailedLoggingEnabled } from "@/lib/db/detailedLogs";
import { resolvePreviousResponseState } from "@/lib/db/responsesContinuationStore";
import { resolveContinuation } from "@/lib/db/responsesContinuationStoreOwn";
import { resolveItemReferences } from "@/lib/db/responsesOutputItems";
import { isOpenAIResponsesStoreEnabled } from "@/lib/providers/requestDefaults";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import * as log from "../../utils/logger";
import { previousResponseNotFoundRejection } from "../admissionRejectionLog";

/**
 * Server-only marker: the local continuation store could not resolve this `previous_response_id`, so
 * it goes to a connection that keeps Responses state upstream (`openaiStoreEnabled`). The route entry
 * discards a client-sent copy (see serverOnlyBodyFields.ts).
 */
export const PREVIOUS_RESPONSE_PASSTHROUGH_FIELD = "_omniroutePreviousResponsePassthrough";

/** Ids of active connections that opted into upstream Responses storage, inside the key's allowlist. */
export async function listStoreEnabledConnectionIds(
  provider: string | null,
  allowedConnections: readonly string[] | null | undefined
): Promise<string[]> {
  const rows = await getProviderConnections({ isActive: true, ...(provider ? { provider } : {}) });
  return rows
    .filter(
      (row: { id: string; providerSpecificData?: unknown }) =>
        isOpenAIResponsesStoreEnabled(row.providerSpecificData) &&
        (!allowedConnections?.length || allowedConnections.includes(row.id))
    )
    .map((row: { id: string }) => row.id);
}

/**
 * Narrow the routing allowlist of one target to its store-enabled connections when the request
 * carries the marker. Without the marker the allowlist comes back unchanged. An empty answer means
 * no such connection is selectable for this target. A managed (hard lease) request stays on its
 * leased connection: the body must never move the binding, so only that connection can remain,
 * and only when it is store-enabled.
 */
export async function narrowToStoreEnabledConnections(
  body: unknown,
  provider: string,
  allowedConnections: string[] | null,
  leaseOwnerId?: string | null
): Promise<string[] | null> {
  const marked = (body as Record<string, unknown> | null)?.[PREVIOUS_RESPONSE_PASSTHROUGH_FIELD];
  if (marked !== true) return allowedConnections;
  // For a target, an empty allowlist means no connection at all; only null is unrestricted.
  if (allowedConnections?.length === 0) return [];
  const ids = await listStoreEnabledConnectionIds(provider, allowedConnections);
  const bound = leaseOwnerId ? getActiveExclusiveConnectionLease(leaseOwnerId)?.connectionId : null;
  return bound ? ids.filter((id) => id === bound) : ids;
}

type RejectionContext = {
  request: { url: string; headers?: Headers };
  model: string;
  body: unknown;
  apiKeyInfo:
    | { id?: string | null; name?: string | null; allowedConnections?: string[] | null }
    | null
    | undefined;
  correlationId: string | undefined;
};

/** The 400 answer for a previous_response_id that no store and no connection can serve. */
export function previousResponseGone(ctx: RejectionContext): Response {
  return previousResponseNotFoundRejection({
    request: ctx.request,
    model: ctx.model,
    requestBody: ctx.body ?? null,
    apiKeyId: ctx.apiKeyInfo?.id ?? null,
    apiKeyName: ctx.apiKeyInfo?.name ?? null,
    correlationId: ctx.correlationId,
  });
}

/**
 * The stored turn behind a `previous_response_id`. The own store (RESPONSES_CONTINUATION_STORE_ENABLED)
 * works with call logging off; the call-log artifact stays the fallback, exactly as before.
 */
export async function findStoredResponse(responseId: string, apiKeyId: string | null) {
  const detailedLoggingEnabled = await isDetailedLoggingEnabled();
  return (
    resolveContinuation(responseId, apiKeyId) ??
    (detailedLoggingEnabled ? resolvePreviousResponseState(responseId, apiKeyId) : null)
  );
}

/**
 * The id is not in any local store. Opt-in (RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED): it may live
 * upstream, so keep it for a connection that stores Responses state, and fail only when no such
 * connection can be selected (checked per target at selection). In "strip" mode the id would be
 * removed before dispatch, so it cannot go upstream. Returns the marked body, or the 400 answer.
 */
export async function passUnresolvedPreviousResponse<T>(
  body: T,
  ctx: RejectionContext,
  previousResponseIdMode: string
): Promise<{ body: T } | { rejection: Response }> {
  const canPass =
    previousResponseIdMode !== "strip" &&
    isFeatureFlagEnabled("RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED") &&
    (await listStoreEnabledConnectionIds(null, ctx.apiKeyInfo?.allowedConnections)).length > 0;
  if (!canPass) return { rejection: previousResponseGone(ctx) };
  return { body: { ...body, [PREVIOUS_RESPONSE_PASSTHROUGH_FIELD]: true } };
}

/**
 * Opt-in (RESPONSES_ITEM_REFERENCE_RESOLVE): expand item_reference input items to the output items
 * this API key was served before. Unknown ids stay and are dropped later, as before. Skipped in
 * "preserve" mode, like the continuation: the upstream resolves them itself.
 */
export function expandItemReferences<T>(
  body: T,
  apiKeyId: string | null | undefined,
  previousResponseIdMode: string,
  sourceFormat: string
): T {
  const input = (body as { input?: unknown } | null)?.input;
  if (previousResponseIdMode === "preserve" || sourceFormat !== FORMATS.OPENAI_RESPONSES)
    return body;
  if (!Array.isArray(input)) return body;
  const referenced = resolveItemReferences(input, apiKeyId);
  if (referenced.resolved + referenced.unresolved === 0) return body;
  log.info(
    "CHAT",
    `item_reference: ${referenced.resolved} expanded, ${referenced.unresolved} not found (dropped)`
  );
  return { ...body, input: referenced.input };
}

/**
 * The routing allowlist of one target, narrowed to store-enabled connections when the request
 * carries the passthrough marker. A combo may have chosen an account (`preselected`) before this
 * list was narrowed, so a narrowed target drops it and the dispatch chooses again.
 */
export async function narrowTargetConnections<Credentials>(
  ctx: RejectionContext,
  provider: string,
  allowedConnections: string[] | null,
  target: {
    managedLease?: { context: { leaseOwnerId: string } } | null;
    preselectedCredentials?: Credentials;
  } = {}
): Promise<{ allowed: string[] | null; preselected?: Credentials } | { rejection: Response }> {
  const allowed = await narrowToStoreEnabledConnections(
    ctx.body,
    provider,
    allowedConnections,
    target.managedLease?.context.leaseOwnerId
  );
  if (allowed === allowedConnections) {
    return { allowed, preselected: target.preselectedCredentials };
  }
  return allowed?.length ? { allowed } : { rejection: previousResponseGone(ctx) };
}
