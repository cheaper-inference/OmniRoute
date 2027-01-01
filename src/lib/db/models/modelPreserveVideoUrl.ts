/**
 * modelPreserveVideoUrl.ts — preserveVideoUrl resolver for model-compat overrides.
 *
 * Extracted from models.ts to avoid growing the frozen file-size baseline.
 * Follows the same pattern as getModelPreserveOpenAIDeveloperRole.
 */

import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { resolveRetiredModel } from "@omniroute/open-sse/services/modelDeprecation.ts";

import { isOpenAICompatibleProvider } from "@/shared/constants/providers";

import { getDbInstance } from "../core";
import { getCustomModelRow as getCustomModelsRow } from "../models";
import { type CompatByProtocolMap, readCompatList, isCompatProtocolKey } from "./compat";
import { getInputModalities } from "./inputModalities";

/** The model-compat override key for the preserveVideoUrl flag. */
const KEY = "preserveVideoUrl";

function getCustomModelRow(
  providerId: string,
  modelId: string
): Record<string, unknown> | undefined {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'modelCompatOverrides' AND key = ?")
    .get(`${providerId}::${modelId}`);
  if (!row) return undefined;
  try {
    const v = JSON.parse((row as { value: string }).value);
    return typeof v === "object" && v !== null ? (v as Record<string, unknown>) : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Get the explicit preserve-video-url preference for a provider/model.
 * `undefined` = unset → fall back to moonshot/kimi hardcoded behavior (caller decides).
 * `true` = keep video_url content parts in the translated request.
 * Per-protocol overrides live under `compatByProtocol[sourceFormat]`.
 *
 * Lookup order: the model's `customModels` row (where the dashboard/API write it for models the
 * operator added or synced), then the legacy `provider::model` row, then the per-provider compat
 * list. A custom row without an explicit value falls through, so a flag already stored in the
 * compat list keeps applying. With no stored value, a model that declares video input keeps the
 * part: static registry models, and models synced on an OpenAI-compatible node.
 */
export function getModelPreserveVideoUrl(
  providerId: string,
  modelId: string,
  sourceFormat?: string | null
): boolean | undefined {
  const protocol = sourceFormat && isCompatProtocolKey(sourceFormat) ? sourceFormat : null;

  const customRow = getCustomModelsRow(providerId, modelId);
  if (customRow) {
    const pc = protocol
      ? (customRow.compatByProtocol as CompatByProtocolMap | undefined)?.[protocol]
      : undefined;
    if (pc && Object.prototype.hasOwnProperty.call(pc, KEY)) return Boolean(pc[KEY]);
    if (Object.prototype.hasOwnProperty.call(customRow, KEY)) return Boolean(customRow[KEY]);
  }

  const m = getCustomModelRow(providerId, modelId);

  if (m) {
    if (protocol) {
      const pc = (m.compatByProtocol as CompatByProtocolMap | undefined)?.[protocol];
      if (pc && Object.prototype.hasOwnProperty.call(pc, KEY)) {
        return Boolean(pc[KEY]);
      }
    }
    if (Object.prototype.hasOwnProperty.call(m, KEY)) {
      return Boolean(m[KEY]);
    }
    return undefined;
  }
  const co = readCompatList(providerId).find((e) => e.id === modelId);
  if (protocol && co?.compatByProtocol?.[protocol]) {
    const pc = co.compatByProtocol[protocol]!;
    if (Object.prototype.hasOwnProperty.call(pc, KEY)) {
      return Boolean(pc[KEY]);
    }
  }
  if (co && Object.prototype.hasOwnProperty.call(co, KEY)) {
    return Boolean(co[KEY]);
  }
  // A model whose static registry entry declares video input expects the
  // upstream's video content part. The OpenAI-format filter strips
  // `video_url` by default, which silently turns a video prompt into a
  // text-only one (MiniMax M4 through Command Code / OpenCode Go). A retired name has no entry:
  // the model that answers for it decides.
  const servedId = resolveRetiredModel(modelId, providerId);
  const registryModel = getProviderModels(providerId).find((entry) => entry.id === servedId);
  if (registryModel?.supportsVideo === true) return true;
  // Same rule for a model synced on an OpenAI-compatible node: its declared input types are what
  // makes the combo guard accept the video, so it must not be stripped after that.
  if (
    isOpenAICompatibleProvider(providerId) &&
    getInputModalities(providerId, modelId)?.includes("video")
  ) {
    return true;
  }
  return undefined;
}
