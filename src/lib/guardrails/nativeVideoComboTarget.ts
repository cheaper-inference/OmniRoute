import { nonImageMediaFailures } from "@omniroute/open-sse/services/combo/mediaCompatibility";
import type { ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import {
  getOperatorInputModalities,
  hasOperatorInputModalities,
} from "@/lib/db/models/operatorInputModalities";
import {
  createComboTargetKeyGate,
  resolveKeyConnectionScope,
  type KeyScopeApiKeyInfo,
} from "@/sse/services/keyConnectionScope";
import { hasUsableCredentialsForModel } from "./visionBridgeCredentials";
import { intersectAllowedConnectionIds } from "@/sse/handlers/chat/connectionConstraints";

export async function hasNativeVideoComboTarget(
  model: string,
  targets: Array<
    Pick<
      ResolvedComboTarget,
      "provider" | "providerId" | "modelStr" | "connectionId" | "allowedConnectionIds"
    >
  >,
  policy: { apiKey?: string | null; apiKeyInfo?: KeyScopeApiKeyInfo | null }
): Promise<boolean> {
  if (!hasOperatorInputModalities) return false;
  const candidates = targets.filter((target) => {
    const resolved = getResolvedModelCapabilities({
      provider: target.providerId || target.provider,
      model: target.modelStr,
    });
    if (!resolved.provider || !resolved.model) return false;
    const declaration =
      getOperatorInputModalities(resolved.provider, resolved.model, target.connectionId) ??
      getOperatorInputModalities(resolved.provider, resolved.model);
    return (
      declaration?.includes("video") &&
      !nonImageMediaFailures(target, { requiresVideo: true }).length
    );
  });
  if (!candidates.length) return false;
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return false;
  const gate = createComboTargetKeyGate(policy, model);
  for (const target of candidates) {
    if (gate && !(await gate(target.modelStr))) continue;
    const routeScope = intersectAllowedConnectionIds(
      target.allowedConnectionIds ?? null,
      target.connectionId ? [target.connectionId] : null
    );
    if (routeScope?.length === 0) continue;
    const allowedConnectionIds = intersectAllowedConnectionIds(
      scope.allowedConnections,
      routeScope
    );
    if (allowedConnectionIds?.length === 0) continue;
    if (
      await hasUsableCredentialsForModel(target.modelStr, {
        allowedConnectionIds,
      })
    )
      return true;
  }
  return false;
}
