import {
  resolvePersistentTargetCapability,
  type PersistentConnectionLike,
} from "@omniroute/open-sse/services/persistentCapability.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { parsePersistentModeIntent } from "@omniroute/open-sse/executors/codex/persistentMode.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getProviderConnections } from "@/lib/db/providers";
import { withEnvApiKeyCatalogConnections } from "@/lib/providers/envApiKey";
import { isTerminalConnectionStatus } from "@/lib/providerAvailability";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { getModelInfo } from "../../services/model";
import {
  describePersistentComboExhaustion,
  filterCombosForPersistentRequest,
} from "@/lib/combos/persistentComboFilter";
import * as log from "../../utils/logger";
import {
  comboTargetPassesKeyModelPolicy,
  type ComboTargetKeyPolicyInfo,
} from "./comboTargetKeyPolicy.ts";

export interface PersistentPrefilterInput {
  body: Record<string, unknown>;
  combo: ComboLike;
  allCombos: ComboLike[];
  apiKey: string | null | undefined;
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined;
  requestedModelStr: string;
  displayModelStr?: string;
  isVirtualAutoCombo?: boolean;
  isModelAllowedForKey: (key: string, model: string) => Promise<boolean>;
}

export interface PersistentPrefilterResult {
  response: Response | null;
  combo: ComboLike;
  allCombos: ComboLike[];
}

export function isPersistentTurn(body: Record<string, unknown>): boolean {
  return parsePersistentModeIntent(body)?.active === true;
}

export async function prefilterPersistentCombos(
  input: PersistentPrefilterInput
): Promise<PersistentPrefilterResult> {
  const { body, combo, allCombos, apiKey, apiKeyInfo, requestedModelStr } = input;
  if (!isPersistentTurn(body)) return { response: null, combo, allCombos };
  const displayModelStr = input.displayModelStr || requestedModelStr;

  let activeConnections: PersistentConnectionLike[] = [];
  try {
    const dashboardConnections = await getProviderConnections();
    const activeDashboardConnections = dashboardConnections.filter(
      (connection) => connection.isActive !== false && !isTerminalConnectionStatus(connection)
    );
    activeConnections = withEnvApiKeyCatalogConnections(
      activeDashboardConnections,
      dashboardConnections
    );
  } catch (error) {
    activeConnections = [];
    log.warn(
      "CHAT",
      `Persistent combo prefilter could not load active connections: ${
        error instanceof Error ? error.message : "unknown error"
      }`
    );
  }
  const filtered = await filterCombosForPersistentRequest({
    combo,
    allCombos,
    connections: activeConnections,
    keyScope: apiKeyInfo as Parameters<typeof filterCombosForPersistentRequest>[0]["keyScope"],
    resolveModelTarget: async (modelString) => {
      try {
        const info = (await getModelInfo(modelString)) as {
          provider?: unknown;
          model?: unknown;
        } | null;
        return typeof info?.provider === "string" && typeof info.model === "string"
          ? { provider: info.provider, model: info.model }
          : null;
      } catch {
        return null;
      }
    },
    isTargetAllowed: (targetModelString) =>
      comboTargetPassesKeyModelPolicy({
        apiKey,
        apiKeyInfo,
        requestedModelStr,
        isVirtualAutoCombo: input.isVirtualAutoCombo,
        targetModelStr: targetModelString,
        isModelAllowedForKey: input.isModelAllowedForKey,
      }),
  });
  if (filtered.exhausted) {
    return {
      response: errorResponse(
        filtered.keyDenied ? HTTP_STATUS.FORBIDDEN : HTTP_STATUS.BAD_REQUEST,
        describePersistentComboExhaustion(displayModelStr, filtered),
        {
          code: filtered.keyDenied ? "model_not_allowed" : "capability_mismatch",
          type: filtered.keyDenied ? "permission_error" : "invalid_request_error",
        }
      ),
      combo,
      allCombos,
    };
  }
  log.info(
    "CHAT",
    `Persistent combo "${displayModelStr}": ${filtered.eligibleCount} eligible target(s) after filtering`
  );
  return { response: null, combo: filtered.combo, allCombos: filtered.allCombos };
}

export function rejectUnsupportedPersistentTarget(
  body: Record<string, unknown>,
  provider: string,
  modelStr: string | null | undefined,
  model: string
): Response | null {
  if (!isPersistentTurn(body)) return null;
  const candidates = [model, modelStr].filter(
    (candidate, index, list): candidate is string =>
      typeof candidate === "string" && candidate.length > 0 && list.indexOf(candidate) === index
  );
  let unavailableReason: string | null = null;
  for (const persistentModel of candidates) {
    const persistentCapability = resolvePersistentTargetCapability({
      provider,
      model: persistentModel,
      supportedThinkingEfforts: getResolvedModelCapabilities({
        provider,
        model: persistentModel,
      }).supportedThinkingEfforts,
    });
    if (persistentCapability.supportsPersistent) return null;
    unavailableReason ??= persistentCapability.persistentUnavailableReason;
  }
  const label = candidates[0] || modelStr || model;
  return errorResponse(
    HTTP_STATUS.BAD_REQUEST,
    unavailableReason || `Target ${provider}/${label} does not support Persistent mode`,
    { code: "persistent_unsupported_transport", type: "invalid_request_error" }
  );
}
