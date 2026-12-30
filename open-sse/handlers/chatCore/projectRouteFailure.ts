import { updateProviderConnection } from "@/lib/db/providers";

import { COOLDOWN_MS } from "../../config/errorConfig.ts";
import { isOpencodeFreeTierRefusalForProvider } from "../../executors/opencodeGeoBlock.ts";
import { isPlanHarnessRefusal, PROVIDER_ERROR_TYPES } from "../../services/errorClassifier.ts";
import { kimiRefusalScope } from "../../services/kimiRefusal.ts";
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
  // #22914: plan-harness refusal — the plan, not the calling client, restricts
  // use, so every request gets the same verdict and routing would otherwise
  // re-select this connection every time (23/23 retries, dashboard green).
  // Park via rateLimitedUntil like GEO_BLOCKED/GCP_PROJECT_REQUIRED; never
  // banned/expired. Relay client allowlists (#23006) depend on the caller and
  // are recorded without a park. Probe-origin failures (dashboard test) record
  // the error but do not park the connection.
  // noauth has no DB row to park — the free-tier skip above covers that path.
  if (
    connectionId !== "noauth" &&
    statusCode === 403 &&
    isPlanHarnessRefusal(`${params.persistentMessage}\n${message}`)
  ) {
    await excludeConnectionForCooldown({
      connectionId,
      errorType: PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message: params.persistentMessage,
      statusCode,
      cooldownMs: COOLDOWN_MS.planHarnessRefusal ?? 24 * 60 * 60 * 1000,
      skipCooldownForProbe: true,
      label: "plan harness refusal",
      suffix: "routing to other accounts",
    });
  }
  // The status_403 rule has no cooldown, so without this pause every request would try the
  // refused login first.
  if (kimiRefusalScope(provider, statusCode, message) === "account") {
    await excludeConnectionForCooldown({
      connectionId,
      errorType: PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message: params.persistentMessage,
      statusCode,
      cooldownMs: COOLDOWN_MS.kimiAccountRefusal,
      skipCooldownForProbe: true,
      label: "Kimi membership or client refusal",
      suffix: "routing to other accounts",
    });
  }
}
