import { readCodexConnectionFence } from "@/lib/db/codexConnectionFences";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import {
  getSyncedAvailableModelsByConnection,
  getSyncedAvailableModelsForConnection,
  SYNCED_AVAILABLE_MODELS_MALFORMED,
} from "@/lib/db/models";
import { getCodexVersionTriple } from "@omniroute/open-sse/config/codexClient.ts";
import { getProviderConnectionById } from "@/lib/db/providers";
import { toProviderConnection } from "@/lib/db/providers/lazyConnectionView";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import {
  GPT_6_3_ASTRA,
  isAstraSlug,
  splitCodexGptReasoningSelector,
} from "@omniroute/open-sse/config/gpt62Models.ts";
import type { SyncedAvailableModel, SyncedAvailableModelsByConnection } from "@/lib/db/models";
import { codexAccountEligibility } from "@/shared/services/codexAccountEligibility";
import type { ProviderConnectionView } from "@/lib/db/providers/lazyConnectionView";

export const astraAvailability = codexAccountEligibility;

/** An ID that a live account lists literally wins over the base model with an effort suffix. */
function astraTarget(
  raw: string,
  catalogs: SyncedAvailableModelsByConnection,
  activePoolIds: ReadonlySet<string>
) {
  const selector = splitCodexGptReasoningSelector(raw);
  const literal =
    Boolean(selector) &&
    Object.entries(catalogs).some(
      ([id, models]) =>
        activePoolIds.has(id) &&
        models.some((model) => model.id === raw && model.discoverySource === "live")
    );
  return literal ? { target: raw } : { target: GPT_6_3_ASTRA, effort: selector?.effort };
}

function offersEffort(model: SyncedAvailableModel | undefined, effort?: string) {
  return !effort || Boolean(model?.supportedThinkingEfforts?.includes(effort));
}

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
  const { target, effort } = astraTarget(raw, catalogs, activePoolIds);
  for (const connection of connections) {
    if (connection.provider !== "codex") continue;
    const model = catalogs[connection.id]?.find((model) => model.id === target);
    const eligible =
      astraAvailability(model, connection, version) === "available" && offersEffort(model, effort);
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
  const revision = opaqueTokenFingerprint(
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
  );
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

function acceptsAfterCooldown(
  model: SyncedAvailableModel,
  connection: ProviderConnectionView,
  version: string
) {
  const { syncedModelsAt, providerSpecificData, authType, isActive, testStatus } = connection;
  const account = { syncedModelsAt, providerSpecificData, authType, isActive, testStatus };
  return astraAvailability(model, account, version) === "available";
}

function versionRefusalText(version: string, minimum?: string): string {
  const advice = "Update the Codex client, or the client version set in OmniRoute.";
  return getCodexVersionTriple(version)
    ? `GPT-6.3 Astra requires Codex client ${minimum} or newer, but this request uses ${version}. ${advice}`
    : `GPT-6.3 Astra requires a valid Codex client version, but this request uses "${version}". ${advice}`;
}

/**
 * The text for a request that only its Codex client version keeps away from an account, or null.
 * Cooldowns are ignored: waiting does not help a refused version, but it does if any account
 * accepts it. `poolConnections` is the pool that collectAstraInventory resolves the model with.
 */
export async function astraClientVersionRefusal(
  connections: ProviderConnectionView[],
  poolConnections: ProviderConnectionView[],
  requestedModel: string | null,
  version?: string
): Promise<string | null> {
  if (!requestedModel || version === undefined) return null;
  const raw = requestedModel.slice(requestedModel.lastIndexOf("/") + 1);
  if (!isAstraSlug(raw)) return null;
  const catalogs = await getSyncedAvailableModelsByConnection("codex").catch(() => null);
  if (!catalogs || catalogs[SYNCED_AVAILABLE_MODELS_MALFORMED]) return null;
  const { target, effort } = astraTarget(raw, catalogs, new Set(poolConnections.map((c) => c.id)));
  let refusal: string | null = null;
  for (const connection of connections) {
    const model = catalogs[connection.id]?.find((row) => row.id === target);
    // A newer client does not add an effort that this account lacks.
    if (!model || !offersEffort(model, effort)) continue;
    if (acceptsAfterCooldown(model, connection, version)) return null;
    // Name the version only if the account would take the oldest supported one.
    const minimum = model.minimalClientVersion;
    if (acceptsAfterCooldown(model, connection, minimum ?? "0.0.0"))
      refusal ??= versionRefusalText(version, minimum);
  }
  return refusal;
}

/** Only a previously selected account can be rechecked. Never choose another. */
export async function refreshAstraCatalog(credentials: object, connectionId: string) {
  if (!("astraCatalog" in credentials)) return;
  const prior = credentials.astraCatalog as
    { status: string; revalidate?: (id: string) => Promise<string> } | undefined;
  if (prior?.status === "available" && prior.revalidate)
    prior.status = await prior.revalidate(connectionId);
}
