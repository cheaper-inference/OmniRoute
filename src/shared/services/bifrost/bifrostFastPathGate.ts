import { wouldRefuseAgent } from "@/lib/guardrails/agentGuard/enforcement";
import { isCredentialRedactionEnabled } from "@/lib/guardrails/credentialMasker";
import { isRequestPiiMaskingEnabled } from "@/lib/guardrails/piiMasker";
import * as log from "@/sse/utils/logger";
import { enforceApiKeyPolicy, requestedModelResolvesToCombo } from "@/shared/utils/apiKeyPolicy";
import { resolveApiKeyForcedModel } from "@/sse/handlers/apiKeyForcedModel";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { needsNativePipeline } from "./nativeOnlyRules";

export interface BifrostFastPathGate {
  /** A Response the route must return as-is (key disabled, rate-limited, model not allowed, ...). */
  rejection: Response | null;
  /** False when the native pipeline must serve the request (it owns the routing rewrite). */
  allow: boolean;
}

/**
 * Gate the Bifrost fast-path with the same per-key policy the native pipeline applies.
 *
 * The fast-path answers BEFORE `handleChat()`, which is the only place that runs
 * `enforceApiKeyPolicy()` (allowedModels, budget, schedule, rate limit) on the normal
 * path. Without this gate a disabled or over-budget OmniRoute key would be served by
 * the sidecar with the server's own `BIFROST_API_KEY` credential.
 *
 * Two routing rewrites live inside `handleChat()` and are not replicated by the
 * sidecar: the per-key pinned model (`forcedModel`) and the `X-Route-Model` header.
 * When either applies the request is left to the native pipeline (`allow: false`),
 * which also enforces the policy, so it is not enforced twice here.
 *
 * When the gate admits the request and the sidecar then fails with a 5xx, the request
 * falls back to `handleChat()`, which enforces the policy again: a rate-limited key is
 * counted twice for that one request. That is the accepted cost of the fallback and
 * only happens on a sidecar failure.
 *
 * A client the agent guard would refuse is also left to the native pipeline, which
 * decides on the provider the request resolves to. So is a model the native router runs
 * as a combo (exact name, `combo/<name>`, auto route or model-to-combo mapping).
 *
 * With a redaction switch on, the request stays on the native pipeline as well: the
 * redaction guardrails run inside `handleChat()`, on the request and on the response.
 *
 * An active operator hook or plugin, a request with logging off, or a key rule that needs the
 * account or the records of OmniRoute keeps the request on the native pipeline too. That check
 * runs before the policy, so the native pipeline is the only one to count the request.
 */
export async function gateBifrostFastPath(
  request: Request,
  body: Record<string, unknown>
): Promise<BifrostFastPathGate> {
  if (wouldRefuseAgent({ headers: request.headers, log })) {
    return { rejection: null, allow: false };
  }
  if (request.headers.get("x-route-model")?.trim()) {
    return { rejection: null, allow: false };
  }
  if (
    isRequestPiiMaskingEnabled() ||
    isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION") ||
    (await isCredentialRedactionEnabled())
  ) {
    return { rejection: null, allow: false };
  }
  if (await resolveApiKeyForcedModel(request)) {
    return { rejection: null, allow: false };
  }

  const model = typeof body.model === "string" ? body.model : null;
  // The sidecar does not run OmniRoute combos: leave them to the native pipeline, which
  // routes the combo and applies the full policy (combo grants, resolved-model checks).
  if (model && (await requestedModelResolvesToCombo(model))) {
    return { rejection: null, allow: false };
  }

  if (await needsNativePipeline(request)) {
    return { rejection: null, allow: false };
  }

  const keyPolicy = await enforceApiKeyPolicy(
    request,
    model,
    // The sidecar receives the requested model as-is; OmniRoute combos are not run there.
    { directModelDispatch: true, comboRouting: "none" }
  );
  if (keyPolicy.rejection) {
    return { rejection: keyPolicy.rejection, allow: false };
  }
  return { rejection: null, allow: true };
}
