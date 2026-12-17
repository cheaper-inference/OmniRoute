import { z } from "zod";

export const OPENROUTER_QUANTIZATIONS = [
  "int4",
  "int8",
  "fp4",
  "mxfp4",
  "nvfp4",
  "fp6",
  "fp8",
  "mxfp8",
  "fp16",
  "bf16",
  "fp32",
  "unknown",
] as const;

export const openRouterQuantizationsSchema = z
  .array(z.enum(OPENROUTER_QUANTIZATIONS))
  .min(1)
  .transform((formats) => [...new Set(formats)]);

export const openRouterRoutingSchema = z.strictObject({
  quantizations: openRouterQuantizationsSchema.optional(),
  zdr: z.boolean().optional(),
  allowImageWithoutZdr: z.boolean().optional(),
  allowVideoWithoutZdr: z.boolean().optional(),
});

export const OPENROUTER_ROUTING_SETTING = "openRouterRouting";

export type OpenRouterRouting = z.infer<typeof openRouterRoutingSchema>;

/**
 * True when an OpenRouter `provider` object restricts where the request may run: ZDR, a
 * quantization list, data_collection "deny", allow_fallbacks false, or an allow/deny list of providers. Such an
 * object must never be stripped by a retry, or the request could reach an excluded provider.
 */
export function hasOpenRouterRoutingConstraint(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const preferences = value as {
    zdr?: unknown;
    quantizations?: unknown;
    data_collection?: unknown;
    allow_fallbacks?: unknown;
    only?: unknown;
    ignore?: unknown;
  };
  return (
    preferences.zdr === true ||
    Array.isArray(preferences.quantizations) ||
    preferences.data_collection === "deny" ||
    preferences.allow_fallbacks === false ||
    (Array.isArray(preferences.only) && preferences.only.length > 0) ||
    (Array.isArray(preferences.ignore) && preferences.ignore.length > 0)
  );
}
