import {
  isAntigravityClientEffortModel,
  planAntigravityClientEffortRoute,
  withAntigravityClientEffortModels,
} from "@omniroute/open-sse/config/antigravityClientEffort.ts";
import { currentAgentRequestContext } from "@omniroute/open-sse/services/agentRequestContext.ts";
import { currentOrchestrationPhase } from "@omniroute/open-sse/services/orchestrationRequest.ts";
import { readProfileCallerEffort } from "@omniroute/open-sse/services/orchestration/profileEffort.ts";
import {
  getCustomModels,
  getFreshAntigravityModelsForConnection,
  getModelIsHidden,
} from "@/lib/db/models";
import { getRawProviderConnections } from "@/lib/db/providers";
import {
  admitConnectionModels,
  readConnectionAdmissionRef,
} from "@/lib/db/models/freeOnlyAdmission";
import { constrainConnectionsToQuota, resolveQuotaKeyScope } from "@/lib/quota/quotaKey";
import { resolveConnectionRestrictions } from "./connectionRestrictions.ts";

type RestrictionKey = { allowedConnections?: unknown; allowedQuotas?: unknown };
type Target = {
  connectionId?: string | null;
  allowedConnectionIds?: string[] | null;
  providerId?: string | null;
};
type Plan =
  { kind: "route"; address: string; connectionIds: string[] } | { kind: "error"; error: string };

function readEffortAddress(address: string, target: Target | null | undefined) {
  const [provider, model, extra] = address.split("/");
  if (
    (provider !== "antigravity" && provider !== "agy") ||
    extra !== undefined ||
    !model ||
    !isAntigravityClientEffortModel(model) ||
    (target?.providerId && target.providerId !== "antigravity" && target.providerId !== "agy")
  ) {
    return null;
  }

  return { provider, model };
}

async function loadFreshNativeAccounts(provider: string) {
  const connections = await getRawProviderConnections({ isActive: true }, undefined, undefined, [
    "id",
    "provider",
    "provider_specific_data",
  ]);
  return Promise.all(
    connections.flatMap((connection) => {
      const { id, provider: storedProvider } = connection;
      if (typeof id !== "string" || (storedProvider !== "antigravity" && storedProvider !== "agy"))
        return [];
      return getFreshAntigravityModelsForConnection(id).then((models) => ({
        connectionId: id,
        models: admitConnectionModels(
          storedProvider,
          models,
          readConnectionAdmissionRef(connection)?.freeOnly === true
        ).filter(
          (row) => !getModelIsHidden(provider, row.id) && !getModelIsHidden(storedProvider, row.id)
        ),
      }));
    })
  );
}

async function readAllowedAccounts(
  key: RestrictionKey | null | undefined,
  target: Target | null | undefined,
  isCombo: boolean
) {
  const restrictions = resolveConnectionRestrictions(key, target, isCombo);
  let allowed = restrictions.allowedConnections;
  if (target?.connectionId) {
    allowed = allowed ? allowed.filter((id) => id === target.connectionId) : [target.connectionId];
  }
  if (Array.isArray(key?.allowedQuotas) && key.allowedQuotas.length > 0 && allowed?.length !== 0) {
    const quota = await resolveQuotaKeyScope(key.allowedQuotas);
    allowed = constrainConnectionsToQuota(allowed ?? [], quota.connectionIds);
  }
  return allowed;
}

async function loadVirtualEffortOffer(
  address: string,
  key: RestrictionKey | null | undefined,
  target: Target | null | undefined,
  isCombo: boolean
) {
  const parsed = readEffortAddress(address, target);
  if (!parsed) return null;
  const { provider, model } = parsed;
  // An explicit stored model remains authoritative over the optional virtual alias.
  const custom = await getCustomModels(provider);
  if (Array.isArray(custom) && custom.some((row) => row?.id === model)) return null;
  const accounts = await loadFreshNativeAccounts(provider);
  if (!planAntigravityClientEffortRoute(model, {}, accounts, null)) return null;
  if (getModelIsHidden(provider, model)) return { kind: "hidden" as const };
  return {
    kind: "offer" as const,
    provider,
    model,
    accounts,
    allowed: await readAllowedAccounts(key, target, isCombo),
  };
}

/** Supported by the fresh native offers of the currently authorized accounts. */
export async function getAdvertisedAntigravityClientEfforts(
  address: string,
  key: RestrictionKey | null | undefined,
  target: Target | null | undefined
): Promise<{ efforts: string[]; connectionIds: string[] } | null> {
  const offer = await loadVirtualEffortOffer(address, key, target, true);
  if (!offer) return null;
  if (offer.kind === "hidden") return { efforts: [], connectionIds: [] };
  const allowed = offer.allowed ? new Set(offer.allowed) : null;
  const eligible = offer.accounts.flatMap(({ connectionId, models }) =>
    !allowed || allowed.has(connectionId) ? models : []
  );
  const alias = withAntigravityClientEffortModels(eligible).find(
    (row) => row.id === offer.model && row.virtualModel === "antigravity-client-effort"
  );
  const efforts =
    alias && "supportedThinkingEfforts" in alias && Array.isArray(alias.supportedThinkingEfforts)
      ? [...alias.supportedThinkingEfforts]
      : [];
  const connectionIds = new Set<string>();
  for (const effort of efforts) {
    const route = planAntigravityClientEffortRoute(
      offer.model,
      { output_config: { effort } },
      offer.accounts,
      offer.allowed
    );
    if (route && "connectionIds" in route)
      for (const id of route.connectionIds) connectionIds.add(id);
  }
  return { efforts, connectionIds: [...connectionIds] };
}

function virtualEffortSelection(body: { output_config?: unknown }, sourceFormat: string) {
  const clientBody = sourceFormat === "claude" ? body : {};
  if (!currentAgentRequestContext()) return clientBody;
  const role = currentOrchestrationPhase()?.profileReasoning;
  if (role?.mode === "provider-default") return {};
  if (role?.mode === "explicit") return { output_config: { effort: role.effort } };
  const effort = readProfileCallerEffort(body);
  return effort ? { output_config: { effort } } : clientBody;
}

export async function resolveAntigravityClientEffortRoute(
  address: string,
  body: { output_config?: unknown },
  sourceFormat: string,
  key: RestrictionKey | null | undefined,
  target: Target | null | undefined,
  isCombo: boolean
): Promise<Plan | null> {
  const offer = await loadVirtualEffortOffer(address, key, target, isCombo);
  if (!offer) return null;
  if (offer.kind === "hidden") return { kind: "error", error: "The requested model is hidden" };
  const { provider, model, accounts, allowed } = offer;
  const plan = planAntigravityClientEffortRoute(
    model,
    virtualEffortSelection(body, sourceFormat),
    accounts,
    allowed
  );
  if (plan && "connectionIds" in plan) {
    return {
      kind: "route",
      address: `${provider}/${plan.model}`,
      connectionIds: plan.connectionIds,
    };
  }
  return {
    kind: "error",
    error: "No eligible Antigravity account advertises the requested reasoning tier",
  };
}
