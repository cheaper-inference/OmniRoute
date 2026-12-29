/**
 * System One decisions catalog projection & Gemini per-connection eligibility helpers.
 *
 * Advertises native System One decisions models (SubQ, Nace, EU-Jev, AI SENSE,
 * Laya, TypeSafe) and Google Gemini Decisions (`gemini-decision-1`, `gemini-decision-2`) in the
 * unified catalog. Gemini Decisions models require an eligible stored `gemini`
 * API-key connection (never OAuth or ambient `env:*` stubs), enforced both
 * deployment-wide and within an API key's `allowedConnections` scope.
 */

import { hasEligibleConnectionForModel } from "@/domain/connectionModelRules";
import { isSystemOneGeminiBackendEnabled } from "@/shared/utils/featureFlags";
import {
  SUBQ_SYSTEMONE_MODEL,
  SUBQ_SYSTEMONE_PROVIDER_ID,
} from "@omniroute/open-sse/config/providers/registry/subq/index.ts";
import {
  FIXED_SYSTEMONE_PROVIDERS,
  GEMINI_SYSTEMONE_MODELS,
  GEMINI_SYSTEMONE_PROVIDER_ID,
  LAYA_SYSTEMONE_MODELS,
  LAYA_SYSTEMONE_PROVIDER_ID,
  TYPESAFE_SYSTEMONE_MODELS,
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
} from "@omniroute/open-sse/config/systemOneRegistry.ts";

interface DecisionCatalogConnection {
  id: string;
  provider: string;
  authType?: string | null;
  providerSpecificData?: { excludedModels?: unknown } | null;
}

export interface GeminiDecisionEligibilityEntry {
  id: string;
  modelIds: string[];
}

interface DecisionsCatalogParams {
  connections: readonly DecisionCatalogConnection[];
  models: Array<Record<string, unknown>>;
  timestamp: number;
  isProviderActive: (provider: string) => boolean;
  providerSupportsModel: (provider: string, modelId: string) => boolean;
  isModelHiddenBulk: (
    providerKey: string,
    modelId: string,
    aliasOrCanonical: string | null,
    modality: string
  ) => boolean;
  shouldHidePaid: (provider: string, modelId: string) => boolean;
  shouldHideByExposure: (provider: string, modelId: string) => boolean;
}

function isStoredGeminiApiKeyConnection(conn: DecisionCatalogConnection): boolean {
  return (
    conn.provider === GEMINI_SYSTEMONE_PROVIDER_ID &&
    !String(conn.id ?? "").startsWith("env:") &&
    (!conn.authType || conn.authType === "apikey")
  );
}

const NATIVE_DECISIONS_MODELS = [
  { provider: SUBQ_SYSTEMONE_PROVIDER_ID, ...SUBQ_SYSTEMONE_MODEL },
  ...FIXED_SYSTEMONE_PROVIDERS.flatMap(({ provider, models }) =>
    models.map((model) => ({ provider, ...model }))
  ),
  ...LAYA_SYSTEMONE_MODELS.map((model) => ({ provider: LAYA_SYSTEMONE_PROVIDER_ID, ...model })),
  // #22901: TypeSafe has no models endpoint, so its Jev list is advertised here.
  ...TYPESAFE_SYSTEMONE_MODELS.map((model) => ({
    provider: TYPESAFE_SYSTEMONE_PROVIDER_ID,
    ...model,
  })),
];

function appendNativeDecisionsModels(params: DecisionsCatalogParams): void {
  const {
    models,
    timestamp,
    isProviderActive,
    providerSupportsModel,
    isModelHiddenBulk,
    shouldHidePaid,
    shouldHideByExposure,
  } = params;
  for (const { provider, id: model, name } of NATIVE_DECISIONS_MODELS) {
    if (!isProviderActive(provider) || !providerSupportsModel(provider, model)) continue;
    if (isModelHiddenBulk(provider, model, null, "decisions")) continue;
    if (shouldHidePaid(provider, model) || shouldHideByExposure(provider, model)) continue;
    models.push({
      id: `${provider}/${model}`,
      object: "model",
      created: timestamp,
      owned_by: provider,
      root: model,
      name,
      type: "decisions",
      api_format: "systemone",
      supported_endpoints: ["decisions"],
    });
  }
}

export function appendDecisionsCatalogModels(
  params: DecisionsCatalogParams
): DecisionCatalogConnection[] {
  appendNativeDecisionsModels(params);

  const {
    connections,
    models,
    timestamp,
    isProviderActive,
    isModelHiddenBulk,
    shouldHidePaid,
    shouldHideByExposure,
  } = params;
  if (!isSystemOneGeminiBackendEnabled()) return [];

  const storedApiKeyConnections = connections.filter(isStoredGeminiApiKeyConnection);
  if (storedApiKeyConnections.length === 0 || !isProviderActive(GEMINI_SYSTEMONE_PROVIDER_ID)) {
    return storedApiKeyConnections;
  }

  for (const geminiDecision of GEMINI_SYSTEMONE_MODELS) {
    const qualifiedId = `${GEMINI_SYSTEMONE_PROVIDER_ID}/${geminiDecision.id}`;
    if (
      models.some((model) => model.id === qualifiedId) ||
      !hasEligibleConnectionForModel(storedApiKeyConnections, geminiDecision.id) ||
      isModelHiddenBulk(GEMINI_SYSTEMONE_PROVIDER_ID, geminiDecision.id, null, "decisions") ||
      shouldHidePaid(GEMINI_SYSTEMONE_PROVIDER_ID, geminiDecision.id) ||
      shouldHideByExposure(GEMINI_SYSTEMONE_PROVIDER_ID, geminiDecision.id)
    ) {
      continue;
    }
    models.push({
      id: qualifiedId,
      object: "model",
      created: timestamp,
      owned_by: GEMINI_SYSTEMONE_PROVIDER_ID,
      root: geminiDecision.id,
      name: geminiDecision.name,
      type: "decisions",
      api_format: "systemone",
      supported_endpoints: ["decisions"],
      context_length: geminiDecision.contextLength,
    });
  }
  return storedApiKeyConnections;
}

export function getGeminiDecisionsEligibility(
  storedApiKeyConnections: readonly DecisionCatalogConnection[],
  models: readonly Record<string, unknown>[]
): GeminiDecisionEligibilityEntry[] {
  if (storedApiKeyConnections.length === 0) return [];
  const decisionModels = models.flatMap(({ owned_by, type, id, root }) =>
    owned_by === GEMINI_SYSTEMONE_PROVIDER_ID &&
    type === "decisions" &&
    typeof id === "string" &&
    typeof root === "string"
      ? [{ id, root }]
      : []
  );
  if (decisionModels.length === 0) return [];
  return storedApiKeyConnections.map((connection) => ({
    id: connection.id,
    modelIds: decisionModels
      .filter(({ root }) => hasEligibleConnectionForModel([connection], root))
      .map(({ id }) => id),
  }));
}

export function filterGeminiDecisionsForKeyScope<T extends Record<string, unknown>>(
  models: T[],
  allowedIds: readonly string[],
  eligibility: readonly GeminiDecisionEligibilityEntry[]
): T[] {
  const eligibleIds = new Set(
    eligibility.flatMap(({ id, modelIds }) => (allowedIds.includes(id) ? modelIds : []))
  );
  return models.filter(
    (model) =>
      model.owned_by !== GEMINI_SYSTEMONE_PROVIDER_ID ||
      model.type !== "decisions" ||
      (typeof model.id === "string" && eligibleIds.has(model.id))
  );
}
