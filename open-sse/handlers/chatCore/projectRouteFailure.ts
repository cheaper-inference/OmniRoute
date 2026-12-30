import { updateProviderConnection, getProviderConnectionById } from "@/lib/db/providers";

import { COOLDOWN_MS } from "../../config/errorConfig.ts";
import { isOpencodeFreeTierRefusalForProvider } from "../../executors/opencodeGeoBlock.ts";
import { isCommandCodeCliFallbackEnabled } from "../../executors/commandCode/cliFallback.ts";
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
    if (await shouldParkPlanHarnessRefusal(connectionId, params.upstreamErrorBody)) {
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
    } else {
      // #23672: the Provider API answers this refusal on *every* request for a plan
      // without API access, so parking on that leg takes a connection out of routing
      // for 24h the first time the working leg fails. The refusal is already recorded
      // above; the connection stays selectable while the opt-in CLI fallback may serve
      // the next request.
      console.warn(
        `[provider] Node ${connectionId} plan-gated provider refusal (${statusCode}) -- recorded, connection stays in routing`
      );
    }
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

/**
 * Whether a plan-harness refusal may park the connection (#22914 vs #23672):
 *
 * - The CLI endpoint's own refusal (distinct error envelope) is final — the endpoint
 *   that has to serve the plan rejected it — so park.
 * - A provider-shaped refusal with the opt-in CLI fallback disabled keeps the shipped
 *   behavior: the connection can never serve this plan, so park and stop the retry
 *   loop (#22914).
 * - A provider-shaped refusal with the opt-in CLI fallback enabled only happens after
 *   the CLI leg failed or could not run; parking would then lock the connection for
 *   24h on an error the next request may recover from — record only (#23672).
 */
async function shouldParkPlanHarnessRefusal(
  connectionId: string,
  upstreamErrorBody: unknown
): Promise<boolean> {
  if (isCommandCodeCliRefusalEnvelope(upstreamErrorBody)) return true;
  try {
    const connection = await getProviderConnectionById(connectionId);
    return !isCommandCodeCliFallbackEnabled(connection?.providerSpecificData);
  } catch {
    // Without a readable row, keep the shipped default (park).
    return true;
  }
}

/**
 * Command Code's CLI endpoint (`/v1/generate`, and the legacy `/alpha/generate`)
 * reports failures as `{ success: false, error: { code, status, message } }`; the
 * Provider API (`/provider/v1/chat/completions`) and the Anthropic Messages path use
 * the OpenAI/Anthropic error shapes instead. Used to tell a plan gate observed on the
 * wrong endpoint from a real refusal on the endpoint that has to serve the plan (#23672).
 */
function isCommandCodeCliRefusalEnvelope(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const envelope = body as { success?: unknown; error?: unknown };
  const error = envelope.error;
  return (
    envelope.success === false &&
    !!error &&
    typeof error === "object" &&
    typeof (error as { code?: unknown }).code === "string"
  );
}
