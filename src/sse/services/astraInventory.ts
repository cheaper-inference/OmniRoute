import { createHash } from "node:crypto";
import { readCodexConnectionFence } from "@/lib/db/codexConnectionFences";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import { getSyncedAvailableModelsForConnection } from "@/lib/db/models";
import { getProviderConnectionById } from "@/lib/db/providers";
import { toProviderConnection } from "@/lib/db/providers/lazyConnectionView";
import {
  GPT_6_3_ASTRA,
  isAstraSlug,
  splitCodexGptReasoningSelector,
} from "@omniroute/open-sse/config/gpt62Models.ts";
import type { SyncedAvailableModel, SyncedAvailableModelsByConnection } from "@/lib/db/models";
import { codexAccountEligibility } from "@/shared/services/codexAccountEligibility";
import type { ProviderConnectionView } from "@/lib/db/providers/lazyConnectionView";

export const astraAvailability = codexAccountEligibility;

/** A live response from one account does not authorize the other accounts in the pool. */
export function collectAstraInventory(
  requestedModel: string,
  connections: ProviderConnectionView[],
  catalogs: SyncedAvailableModelsByConnection,
  activePoolIds: ReadonlySet<string>,
  advertised: Map<string, Set<string>>,
  version?: string
) {
  const raw = requestedModel.slice(requestedModel.lastIndexOf("/") + 1);
  if (!isAstraSlug(raw)) return false;
  const selector = splitCodexGptReasoningSelector(raw);
  const literal =
    Boolean(selector) &&
    Object.entries(catalogs).some(
      ([id, models]) =>
        activePoolIds.has(id) &&
        models.some((model) => model.id === raw && model.discoverySource === "live")
    );
  const target = literal ? raw : GPT_6_3_ASTRA;
  const effort = literal ? undefined : selector?.effort;
  for (const connection of connections) {
    if (connection.provider !== "codex") continue;
    const model = catalogs[connection.id]?.find((model) => model.id === target);
    const eligible =
      astraAvailability(model, connection, version) === "available" &&
      (!effort || model?.supportedThinkingEfforts?.includes(effort));
    advertised.set(connection.id, new Set(eligible ? [target] : []));
  }
  return true;
}

/** Bind the original offer and route policy across every wait, including quota and retry. */
function catalogSnapshot(
  model: SyncedAvailableModel | undefined,
  connection: ProviderConnectionView,
  version?: string
) {
  const data = connection.providerSpecificData;
  const fence = readCodexConnectionFence(connection.id);
  const revision = createHash("sha256")
    .update(
      JSON.stringify([
        fence?.ownerEpoch,
        fence?.credentialRevision,
        connection.id,
        connection.projectId,
        connection.syncedModelsAt,
        data.workspaceId,
        data.codexTransport,
        getCodexPlanType(data),
        data.requestDefaults,
        data.blockClientTierFields,
        model,
      ])
    )
    .digest("hex");
  return { revision, status: astraAvailability(model, connection, version) };
}

export async function selectedAstraCatalog(
  connection: ProviderConnectionView,
  requestedModel?: string | null,
  version?: string
) {
  if (connection.provider !== "codex" || !requestedModel) return {};
  const raw = requestedModel.slice(requestedModel.lastIndexOf("/") + 1);
  if (!isAstraSlug(raw)) return {};
  const rows = await getSyncedAvailableModelsForConnection("codex", connection.id);
  const model = rows.find((row) => row.id === raw) ?? rows.find((row) => row.id === GPT_6_3_ASTRA);
  const target = model?.id ?? raw;
  const original = catalogSnapshot(model, connection, version);
  const connectionId = connection.id;
  return {
    astraCatalog: {
      id: target,
      status: original.status,
      minimalClientVersion: model?.minimalClientVersion,
      efforts: model?.supportedThinkingEfforts,
      fast: Boolean(
        model?.serviceTiers?.some((tier) => tier.id === "priority") ||
        model?.additionalSpeedTiers?.includes("fast")
      ),
      // Request-local. Neither the revision nor any account details go on the wire.
      async revalidate(selectedId = connectionId) {
        if (selectedId !== connectionId) return "account-unavailable";
        if (original.status !== "available") return original.status;
        const active = toProviderConnection(await getProviderConnectionById(connectionId));
        if (!active.isActive || active.provider !== "codex") return "account-unavailable";
        const current = await getSyncedAvailableModelsForConnection("codex", connectionId);
        const latest = catalogSnapshot(
          current.find((row) => row.id === target),
          active,
          version
        );
        if (latest.status !== "available") return latest.status;
        return latest.revision === original.revision ? "available" : "catalog-changed";
      },
    },
  };
}

/** Only a previously selected account can be rechecked. Never choose another. */
export async function refreshAstraCatalog(credentials: object, connectionId: string) {
  if (!("astraCatalog" in credentials)) return;
  const prior = credentials.astraCatalog as
    { status: string; revalidate?: (id: string) => Promise<string> } | undefined;
  if (prior?.status === "available" && prior.revalidate)
    prior.status = await prior.revalidate(connectionId);
}
