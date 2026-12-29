import { readAstraMetadata, type CodexModelMetadata } from "@/shared/services/codexModelMetadata";
import { isAntigravityClientOnlyModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { isRetiredGitHubCopilotModelId } from "@omniroute/open-sse/config/providers/registry/github/retiredModels.ts";
import { readDotHooshFormats } from "@omniroute/open-sse/config/providers/registry/dothoosh/index.ts";
import { isUnverifiedCheaperInferenceBatchVariant } from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy.ts";
import type { VertexModelMetadataProvenance } from "@/lib/providerModels/vertexModelMetadata";
import {
  readStoredCatalogPricing,
  type CatalogModelPricing,
} from "@/shared/utils/catalogModelPricing";

import { asRecord, toNonEmptyString } from "./shared";

export interface SyncedAvailableModel extends CodexModelMetadata {
  id: string;
  name: string;
  source: "imported";
  /**
   * Set on rows derived from the static registry (unionRegistryDispatchModels)
   * rather than from provider discovery; absent on discovery-synced rows. Any
   * future persist-back of catalog rows must never launder registry rows into
   * the syncedAvailableModels snapshot.
   */
  catalogOrigin?: "registry";
  /** Upstream picker visibility; does not restrict explicit inference requests. */
  visibility?: "hide" | "list";
  supportedInApi?: boolean;
  minimalClientVersion?: string;
  apiFormat?: string;
  targetFormat?: string;
  upstreamProtocol?: string;
  supportedFormats?: string[];
  supportedEndpoints?: string[];
  endpointCapabilitySource?: "declared" | "inferred" | "defaulted" | "operator";
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
  /** Cursor AvailableModels parameter id for the effort control. */
  effortParameterId?: "effort" | "reasoning" | "reasoning_effort";
  inputTokenLimit?: number;
  contextWindow?: number;
  outputTokenLimit?: number;
  metadataProvenance?: VertexModelMetadataProvenance;
  description?: string;
  supportsThinking?: boolean;
  alwaysThinking?: boolean;
  supportsTools?: boolean;
  supportsVideo?: boolean;
  supportsAudio?: boolean;
  /** Discovery economics verdict; false preserves explicit paid evidence. */
  isFree?: boolean;
  /** The provider's own price for the model; see `catalogPricing` in the provider registry. */
  catalogPricing?: CatalogModelPricing;
  // #4264: image-input capability captured at sync time (e.g. OpenRouter
  // `architecture.input_modalities`/`modality`) so the catalog can surface vision.
  supportsVision?: boolean;
  dimensions?: number;
  supportedInputTypes?: string[];
  modelType?: "chat" | "embedding" | "image" | "rerank";
}

export type SyncedAvailableModelInput = Omit<SyncedAvailableModel, "source"> & {
  source?: string;
};

function normalizeSyncedAvailableModel(
  model: unknown,
  providerId?: string
): SyncedAvailableModel | null {
  const record = asRecord(model);
  // Virtual Antigravity aliases are projections, never evidence of a native catalog.
  if (record.virtualModel === "antigravity-client-effort") return null;
  const id =
    toNonEmptyString(record.id) || toNonEmptyString(record.name) || toNonEmptyString(record.model);
  if (!id) return null;

  const name =
    toNonEmptyString(record.name) ||
    toNonEmptyString(record.displayName) ||
    toNonEmptyString(record.model) ||
    id;
  const supportedEndpoints = Array.isArray(record.supportedEndpoints)
    ? Array.from(
        new Set(
          record.supportedEndpoints
            .map((endpoint) => toNonEmptyString(endpoint))
            .filter((endpoint): endpoint is string => Boolean(endpoint))
        )
      ).sort()
    : undefined;

  const supportedFormats = readDotHooshFormats(record.supportedFormats);
  const catalogPricing = readStoredCatalogPricing(record.catalogPricing);

  return {
    id,
    name,
    source: "imported",
    ...(providerId === "codex" ? readAstraMetadata(id, record) : {}),
    ...(record.visibility === "hide" || record.visibility === "list"
      ? { visibility: record.visibility }
      : {}),
    ...(typeof record.supportedInApi === "boolean"
      ? { supportedInApi: record.supportedInApi }
      : {}),
    ...(toNonEmptyString(record.minimalClientVersion)
      ? { minimalClientVersion: toNonEmptyString(record.minimalClientVersion)! }
      : {}),
    ...(toNonEmptyString(record.apiFormat)
      ? { apiFormat: toNonEmptyString(record.apiFormat)! }
      : {}),
    ...(toNonEmptyString(record.targetFormat)
      ? { targetFormat: toNonEmptyString(record.targetFormat)! }
      : {}),
    // catalogOrigin is deliberately NOT copied from input records: the only
    // source is unionRegistryDispatchRows, so the registry-vs-discovery
    // marker cannot be forged through operator-supplied metadata.
    ...(toNonEmptyString(record.upstreamProtocol)
      ? { upstreamProtocol: toNonEmptyString(record.upstreamProtocol)! }
      : {}),
    ...(supportedEndpoints && supportedEndpoints.length > 0 ? { supportedEndpoints } : {}),
    ...(supportedFormats.length > 0 ? { supportedFormats } : {}),
    ...(["declared", "inferred", "defaulted", "operator"].includes(
      String(record.endpointCapabilitySource)
    )
      ? {
          endpointCapabilitySource:
            record.endpointCapabilitySource as SyncedAvailableModel["endpointCapabilitySource"],
        }
      : {}),
    ...(Array.isArray(record.supportedThinkingEfforts)
      ? {
          supportedThinkingEfforts: record.supportedThinkingEfforts.filter(
            (effort): effort is string => typeof effort === "string" && effort.length > 0
          ),
        }
      : {}),
    ...(toNonEmptyString(record.defaultThinkingEffort)
      ? { defaultThinkingEffort: toNonEmptyString(record.defaultThinkingEffort)! }
      : {}),
    ...(record.effortParameterId === "effort" ||
    record.effortParameterId === "reasoning" ||
    record.effortParameterId === "reasoning_effort"
      ? { effortParameterId: record.effortParameterId }
      : {}),
    ...(typeof record.inputTokenLimit === "number"
      ? { inputTokenLimit: record.inputTokenLimit }
      : {}),
    ...(typeof record.contextWindow === "number" ? { contextWindow: record.contextWindow } : {}),
    ...(typeof record.outputTokenLimit === "number"
      ? { outputTokenLimit: record.outputTokenLimit }
      : {}),
    ...(record.metadataProvenance && typeof record.metadataProvenance === "object"
      ? {
          metadataProvenance: record.metadataProvenance as VertexModelMetadataProvenance,
        }
      : {}),
    ...(typeof record.description === "string" ? { description: record.description } : {}),
    ...(typeof record.supportsThinking === "boolean"
      ? { supportsThinking: record.supportsThinking }
      : {}),
    ...(record.alwaysThinking === true ? { alwaysThinking: true } : {}),
    ...(typeof record.supportsTools === "boolean" ? { supportsTools: record.supportsTools } : {}),
    ...(record.supportsAudio === true ? { supportsAudio: true } : {}),
    ...(typeof record.supportsVideo === "boolean" ? { supportsVideo: record.supportsVideo } : {}),
    ...(typeof record.isFree === "boolean" ? { isFree: record.isFree } : {}),
    ...(catalogPricing ? { catalogPricing } : {}),
    ...(typeof record.supportsVision === "boolean"
      ? { supportsVision: record.supportsVision }
      : {}),
    ...(typeof record.dimensions === "number" && record.dimensions > 0
      ? { dimensions: record.dimensions }
      : {}),
    ...(Array.isArray(record.supportedInputTypes)
      ? {
          supportedInputTypes: record.supportedInputTypes.filter(
            (t): t is string => typeof t === "string" && t.length > 0
          ),
        }
      : {}),
    ...(typeof record.modelType === "string"
      ? { modelType: record.modelType as "chat" | "embedding" | "image" | "rerank" }
      : {}),
  };
}

export function normalizeSyncedAvailableModels(
  models: unknown,
  providerId?: string
): SyncedAvailableModel[] {
  if (!Array.isArray(models)) return [];
  const deduped = new Map<string, SyncedAvailableModel>();
  for (const model of models) {
    const normalized = normalizeSyncedAvailableModel(model, providerId);
    if (
      normalized &&
      !isRetiredGitHubCopilotModelId(providerId, normalized.id) &&
      !isAntigravityClientOnlyModelId(providerId, normalized.id) &&
      !isUnverifiedCheaperInferenceBatchVariant(providerId, normalized)
    ) {
      deduped.set(normalized.id, normalized);
    }
  }
  return Array.from(deduped.values());
}
