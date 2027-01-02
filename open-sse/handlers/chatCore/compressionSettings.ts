/**
 * chatCore compression settings resolution (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's Proactive Context Compression setup: read the canonical
 * compression settings and derive the prompt-compression and delegated context-editing flags.
 * Best-effort — on a lookup error it logs and falls back to disabled, exactly like the previous
 * inline try/catch. Behaviour is byte-identical.
 */

import type { CompressionConfig, CompressionEngineId } from "../../services/compression/types.ts";
import type { DerivedPlan } from "../../services/compression/deriveDefaultPlan.ts";
import { engineMeta, isSafeDefault } from "../../services/compression/engineCatalog.ts";
import {
  allowsLossyCompression,
  applyLossyRequestPolicy,
} from "../../services/compression/lossyRequestPolicy.ts";

type LoggerLike = { warn?: (...args: unknown[]) => void } | null | undefined;

export function createDisabledCompressionConfig(): CompressionConfig {
  return {
    enabled: false,
    defaultMode: "off",
    autoTriggerTokens: 0,
    cacheMinutes: 5,
    preserveSystemPrompt: true,
    comboOverrides: {},
    engines: {},
    activeComboId: null,
  };
}

/** A key selection replaces prompt engines while retaining their shared settings. */
export function resolveKeyCompressionPlan(
  config: CompressionConfig,
  engines: readonly CompressionEngineId[] | null | undefined,
  header: string | null
): DerivedPlan | null {
  if (engines == null || !config.enabled) return null;
  const directive = header?.trim().toLowerCase();
  if (directive === "off") return { mode: "off", stackedPipeline: [], source: "request-header" };

  // Keep the request's lossy opt-in. The default safety fallback would otherwise
  // add engines outside the key selection when every selected engine is lossy.
  const engineId = directive?.startsWith("engine:")
    ? directive.slice("engine:".length).trim()
    : null;
  const requested = engines.find((engine) => engine === engineId);
  const allowLossyByDefault = config.allowLossyByDefault === true;
  const allowLossy = allowsLossyCompression(header, allowLossyByDefault, Boolean(requested));
  const stackedPipeline = (requested ? [requested] : engines)
    .filter((engine) => allowLossy || isSafeDefault(engine))
    .sort((a, b) => engineMeta(a).stackPriority - engineMeta(b).stackPriority)
    .map((engine) => ({ engine, intensity: config.engines?.[engine]?.level }));
  const plan: DerivedPlan = {
    mode: stackedPipeline.length > 0 ? "stacked" : "off",
    stackedPipeline,
    source: requested ? "request-header" : "api-key",
  };
  return applyLossyRequestPolicy(plan, header, undefined, allowLossyByDefault);
}

export async function resolveCompressionSettings(log?: LoggerLike): Promise<{
  settings: CompressionConfig | null;
  enabled: boolean;
  contextEditingEnabled: boolean;
}> {
  try {
    const { getCompressionSettings } = await import("@/lib/db/compression");
    const settings = await getCompressionSettings();
    return {
      settings,
      enabled: settings.enabled,
      contextEditingEnabled: settings.contextEditing?.enabled === true,
    };
  } catch (err: unknown) {
    log?.warn?.(
      "COMPRESSION",
      "Compression settings lookup skipped: " + (err instanceof Error ? err.message : String(err))
    );
    return { settings: null, enabled: false, contextEditingEnabled: false };
  }
}
