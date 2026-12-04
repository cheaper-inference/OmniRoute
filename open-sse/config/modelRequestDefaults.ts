import { z } from "zod";

export const MODEL_THINKING_MODES = ["disabled", "enabled", "deep"] as const;
const MODEL_REQUEST_PARAMETERS = [
  "temperature",
  "topP",
  "topK",
  "maxTokens",
  "seed",
  "stop",
] as const;

export const modelRequestDefaultsSchema = z.strictObject({
  temperature: z.number().min(0).max(2).optional(),
  topP: z.number().min(0).max(1).optional(),
  topK: z.number().int().positive().optional(),
  maxTokens: z.number().int().positive().optional(),
  seed: z.number().int().optional(),
  stop: z.array(z.string().min(1).max(512)).min(1).max(4).optional(),
  thinking: z.enum(MODEL_THINKING_MODES).optional(),
});

export type ModelRequestDefaults = z.infer<typeof modelRequestDefaultsSchema>;
export type ModelRequestParameter = (typeof MODEL_REQUEST_PARAMETERS)[number];
export type ModelThinkingMode = (typeof MODEL_THINKING_MODES)[number];

export const modelRequestDefaultsProfileSchema = z.object({
  requestDefaults: modelRequestDefaultsSchema.nullable(),
  parameters: z.array(z.enum(MODEL_REQUEST_PARAMETERS)),
  thinkingModes: z.array(z.enum(MODEL_THINKING_MODES)),
});

export type ModelRequestDefaultsProfile = z.infer<typeof modelRequestDefaultsProfileSchema>;

export interface ModelRequestDefaultsCapabilities {
  supportsThinking?: boolean;
  rejectsThinkingDisabled?: boolean;
  adaptiveThinkingOnly?: boolean;
  thinkingBudgetCap?: number;
  geminiThinkingLevels?: readonly string[];
  maxOutputTokens?: number;
}

export function indexModelRequestDefaults(
  rows: readonly { id: string; requestDefaults?: ModelRequestDefaults }[]
): ReadonlyMap<string, ModelRequestDefaults> {
  return new Map(
    rows.flatMap((row) => (row.requestDefaults ? [[row.id, row.requestDefaults] as const] : []))
  );
}
