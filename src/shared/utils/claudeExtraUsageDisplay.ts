import { z } from "zod";

const displayAmount = z.number().finite().nonnegative().nullable().optional().catch(undefined);
const decimalPlaces = z.union([z.number().int().min(0).max(6), z.string().regex(/^[0-6]$/)]);
const schema = z.object({
  is_enabled: z.boolean(),
  monthly_limit: displayAmount,
  used_credits: displayAmount,
  currency: z
    .string()
    .regex(/^[A-Za-z]{3}$/)
    .optional()
    .catch(undefined),
  decimal_places: decimalPlaces.optional().catch(undefined),
  utilization: displayAmount,
});

export type ClaudeExtraUsageDisplay = z.output<typeof schema>;

/** Retain only the provider measurements used by the monthly spending display. */
export function projectClaudeExtraUsageDisplay(value: unknown): {
  extraUsage?: ClaudeExtraUsageDisplay;
} {
  const parsed = schema.safeParse(value);
  return parsed.success ? { extraUsage: parsed.data } : {};
}
