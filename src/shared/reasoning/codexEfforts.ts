import {
  GPT_6_3_ASTRA,
  GPT_6_3_ASTRA_EFFORTS,
  splitCodexGptReasoningSelector,
} from "@omniroute/open-sse/config/gpt62Models.ts";
import { z } from "zod";

export { splitCodexGptReasoningSelector };

const effortSchema = z
  .string()
  .trim()
  .regex(/^[a-z][a-z0-9_]*$/);
const effortEntrySchema = z.union([effortSchema, z.object({ effort: effortSchema })]);

/** Codex catalog levels are native values, not canonical-effort synonyms. */
export function readCodexReasoningMetadata(record: Record<string, unknown>): {
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
} {
  if (!Array.isArray(record.supported_reasoning_levels)) return {};
  const efforts = new Set<string>();
  for (const entry of record.supported_reasoning_levels) {
    const parsed = effortEntrySchema.safeParse(entry);
    if (parsed.success) {
      efforts.add(typeof parsed.data === "string" ? parsed.data : parsed.data.effort);
    }
  }
  if (!efforts.size) return {};
  const defaultEffort = effortSchema.safeParse(record.default_reasoning_level);
  return {
    supportedThinkingEfforts: [...efforts],
    ...(defaultEffort.success && efforts.has(defaultEffort.data)
      ? { defaultThinkingEffort: defaultEffort.data }
      : {}),
  };
}

/** Preserve client modes in metadata while keeping them out of fixed API selections. */
export function getCodexWireEfforts(efforts: readonly string[], modelId?: string): string[] {
  const astra = modelId?.replace(/^(?:cx|codex)\//, "") === GPT_6_3_ASTRA;
  return efforts.filter((effort) =>
    astra
      ? GPT_6_3_ASTRA_EFFORTS.some((value) => value === effort)
      : effort !== "ultra" && effort !== "persistent"
  );
}

export function applyCodexThinkingMetadata(
  metadata: { supportedThinkingEfforts?: string[] },
  providerId: string,
  resolvedModelId: string,
  synced: boolean
): void {
  if (providerId !== "codex") return;
  // A pooled model may come from a different account. The selected account checks effort.
  if (resolvedModelId === GPT_6_3_ASTRA) {
    metadata.supportedThinkingEfforts = getCodexWireEfforts(
      metadata.supportedThinkingEfforts ?? [],
      resolvedModelId
    );
  } else if (synced && splitCodexGptReasoningSelector(resolvedModelId)) {
    // An exact suffixed ID can exist even when it advertises no reasoning levels.
    metadata.supportedThinkingEfforts ??= [];
  }
}
