/**
 * GET /v1/explain/routing — routing explainability + feedback state.
 *
 * Returns the most recent routing events (bounded in-memory ring buffer) and
 * the per-provider/model quality snapshot produced by the feedback foundation
 * (open-sse/services/routing). This is REAL decision data — the events were
 * emitted by the request hot path, not recomputed after the fact.
 *
 * Safety: only routing metadata (provider/model/strategy/timing/tokens/outcome/
 * status/finish_reason). Never prompts, bodies, headers, credentials, accounts.
 *
 * Auth mirrors /v1/combos: valid Bearer API key or dashboard session. With
 * REQUIRE_API_KEY=false (single-user local deployments) anonymous read is
 * allowed, matching /v1/models behavior.
 *
 * Events belong to the key that sent the request. The scope is the one of the
 * owned-list routes (resolveListScope): an ordinary key reads only its own
 * events; a manage-scope key and a dashboard session without a key read all of
 * them; an unknown or revoked key gets 401. The quality snapshot has no owner
 * and is returned to every reader.
 */
import { NextResponse } from "next/server";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getApiKeyRequestScope, resolveListScope } from "@/app/api/v1/_helpers/apiKeyScope";
import { isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";
import {
  recentRoutingEvents,
  routingQualitySnapshot,
  routingOtelStats,
  initRoutingObservability,
  classifyQuality,
} from "@omniroute/open-sse/services/routing/index.ts";

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/** The key whose events the caller may read, null for all events, or the rejection. */
async function resolveEventOwner(request: Request): Promise<string | null | Response> {
  const scope = await getApiKeyRequestScope(request);
  if (scope.rejection) return scope.rejection;
  const listScope = resolveListScope(scope, undefined, request);
  if (listScope.mode === "api_key") return listScope.apiKeyId;
  if (listScope.mode === "instance") return null;
  // Single-user local deployments (REQUIRE_API_KEY=false) keep the anonymous read.
  if (!scope.apiKey && !isRequireApiKeyEnabled()) return null;
  return listScope.response;
}

export async function GET(request: Request) {
  const owner = await resolveEventOwner(request);
  if (owner instanceof Response) return owner;

  try {
    const limit = Math.min(
      500,
      Math.max(1, Number(new URL(request.url).searchParams.get("limit")) || 50)
    );
    const { sinks, otelEnabled } = initRoutingObservability();
    const quality = routingQualitySnapshot(limit).map((q) => ({
      ...q,
      classification: classifyQuality(q),
    }));
    return NextResponse.json(
      {
        object: "routing_explain",
        sinks,
        otelEnabled,
        events: owner
          ? recentRoutingEvents(Number.MAX_SAFE_INTEGER)
              .filter((event) => event.apiKeyId === owner)
              .slice(0, limit)
          : recentRoutingEvents(limit),
        quality,
        otel: routingOtelStats(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return errorResponse(HTTP_STATUS.SERVER_ERROR, "Failed to build routing explain payload");
  }
}
