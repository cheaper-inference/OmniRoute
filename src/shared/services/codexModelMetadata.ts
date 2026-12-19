import { z } from "zod";
import { isAstraSlug, isGpt62Model } from "@omniroute/open-sse/config/gpt62Models.ts";
import { codexPlanRestricted } from "./codexAccountEligibility";

const label = z.string().trim().min(1).max(120);
const labels = label.array().max(128);
const windowLimit = z.number().int().positive();
const tier = z.object({
  id: label,
  name: label.optional(),
  description: z.string().max(500).optional(),
});
const fields = z
  .object({
    contextWindow: windowLimit,
    maxContextWindow: windowLimit,
    discoverySource: z.enum(["github", "live"]),
    serviceTiers: tier.array().max(32),
    defaultServiceTier: label.nullable(),
    additionalSpeedTiers: labels,
    availableInPlans: labels,
    experimentalSupportedTools: labels,
    toolMode: label,
    supportsReasoningEffortUpdates: z.boolean(),
    supportsParallelToolCalls: z.boolean(),
    supportsSearchTool: z.boolean(),
    useResponsesLite: z.boolean(),
  })
  .partial();

export type CodexModelMetadata = z.infer<typeof fields>;

/** Isolate optional Codex metadata from the other providers sharing synced-model storage. */
export function readAstraMetadata(id: string, record: Record<string, unknown>): CodexModelMetadata {
  const speedOnly = isGpt62Model(id) && record.discoverySource === "live";
  if (!isAstraSlug(id) && !speedOnly) return {};
  const result: Record<string, unknown> = {};
  for (const [name, schema] of Object.entries(fields.shape)) {
    if (
      speedOnly &&
      !["discoverySource", "serviceTiers", "additionalSpeedTiers", "availableInPlans"].includes(
        name
      )
    )
      continue;
    const key = name.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase());
    const parsed = schema.safeParse(Object.hasOwn(record, key) ? record[key] : record[name]);
    if (parsed.success && parsed.data !== undefined) result[name] = parsed.data;
  }
  return result;
}

export function isAstraPlanRestricted(model: CodexModelMetadata, providerSpecificData: unknown) {
  return codexPlanRestricted(model.availableInPlans, providerSpecificData);
}
