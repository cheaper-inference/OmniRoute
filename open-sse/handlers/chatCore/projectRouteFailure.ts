import { updateProviderConnection } from "@/lib/db/providers";

import { COOLDOWN_MS } from "../../config/errorConfig.ts";
import { isOpencodeFreeTierRefusalForProvider } from "../../executors/opencodeGeoBlock.ts";
import { isClientNotAllowedRefusal, PROVIDER_ERROR_TYPES } from "../../services/errorClassifier.ts";
import { noteOpencodeFreeTierSkip } from "../../services/opencodeFreeTierSkip.ts";
import { excludeConnectionForCooldown } from "./connectionCooldown.ts";
import { recordAntigravityVerificationUrl } from "./antigravityVerificationState.ts";

/**
 * chatCore leaf for PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR: a project/routing
 * refusal is recorded on the connection but never bans it.
 */
export async function handleProjectRouteFailure(params: {
  provider: string | null | undefined;
  connectionId: string;
  statusCode: number;
  persistentMessage: string;
  message: string;
  upstreamErrorBody: unknown;
  targetModel: string;
}): Promise<void> {
  const { provider, connectionId, statusCode, message } = params;
  await updateProviderConnection(connectionId, {
    lastErrorType: PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
    lastError: params.persistentMessage,
    errorCode: statusCode,
  });
  console.warn(
    `[provider] Node ${connectionId} project routing error (${statusCode}) -- not banning`
  );
  // Pause Antigravity routing on a verification challenge and keep the operator link.
  await recordAntigravityVerificationUrl({
    provider,
    connectionId,
    upstreamErrorBody: params.upstreamErrorBody,
    message,
    pauseRouting: statusCode === 403,
  });
  // #14313: free-tier refusal on the keyless path — record a short TTL
  // skip so auto-combo / noauth fallback stop re-picking it immediately.
  if (
    connectionId === "noauth" &&
    isOpencodeFreeTierRefusalForProvider(provider, statusCode, message)
  ) {
    noteOpencodeFreeTierSkip(provider, Date.now(), undefined, params.targetModel);
  }
  // #22785/#22914: client-allowlist / plan-harness refusal — every sibling
  // connection gets the same verdict, so without a park routing re-selects
  // this connection on every request (#22914: 23/23 retries, dashboard green).
  // Park via rateLimitedUntil like GEO_BLOCKED/GCP_PROJECT_REQUIRED; the
  // connection is never banned/expired and becomes eligible again when the
  // cooldown lapses (or earlier when the operator fixes client/plan).
  // noauth has no DB row to park — the free-tier skip above covers that path.
  if (
    connectionId !== "noauth" &&
    statusCode === 403 &&
    isClientNotAllowedRefusal(`${params.persistentMessage}\n${message}`)
  ) {
    await excludeConnectionForCooldown({
      connectionId,
      errorType: PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message: params.persistentMessage,
      statusCode,
      cooldownMs: COOLDOWN_MS.clientNotAllowed,
      // T-PROBE (#9817): a model test runs the chat route inside runAsProbe();
      // a matching 403 there records the error but must never park the connection
      // while probe isolation is on (the default). Mirrors the GEO_BLOCKED call.
      skipCooldownForProbe: true,
      label: "client not allowed",
      suffix: "routing to other accounts",
    });
  }
}
