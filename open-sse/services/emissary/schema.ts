/**
 * Strict schema of a combo's `emissary` block (`config.auto.emissary`, or `config.emissary`
 * when the combo keeps its router knobs at the top level). The combo save schema and the
 * runtime parser share it, so a stored block that fails it is never used.
 *
 * No secret or URL belongs here: the credential is a `connectionId` reference (or an
 * environment variable), and `.strict()` rejects `apiKey` and `baseUrl` outright.
 */
import { z } from "zod";

import { MAX_DECISION_TIMEOUT_MS, MIN_DECISION_TIMEOUT_MS } from "../decision/config.ts";

export const EMISSARY_PROVIDER_ID = "emissary";

const modelMappingSchema = z
  .object({
    label: z.string().trim().min(1),
    targets: z
      .array(
        z
          .string()
          .trim()
          .regex(/^[^/]+\/.+$/, "Expected provider/model")
      )
      .min(1)
      .max(20),
    effortRouting: z.boolean().default(false),
  })
  .strict();

export const emissaryRoutingConfigSchema = z
  .object({
    connectionId: z.string().trim().min(1).max(200).optional(),
    routerModel: z.string().trim().min(1).max(200),
    models: z.array(modelMappingSchema).min(1).max(100),
    /** One of `models[].label`. */
    default: z.string().trim().min(1),
    confidence: z.coerce.number().min(0).max(1).optional(),
    isZdr: z.boolean().default(true),
    timeoutMs: z.coerce
      .number()
      .int()
      .min(MIN_DECISION_TIMEOUT_MS)
      .max(MAX_DECISION_TIMEOUT_MS)
      .default(3_000),
    circuitBreakerEnabled: z.boolean().default(true),
    circuitBreakerCooldownSeconds: z.coerce.number().positive().max(3_600).default(30),
  })
  .strict()
  .superRefine((config, ctx) => {
    const labels = new Set<string>();
    const targetLabels = new Map<string, string>();
    config.models.forEach(({ label, targets }, index) => {
      if (labels.has(label)) {
        ctx.addIssue({
          code: "custom",
          path: ["models", index, "label"],
          message: "Labels must be unique",
        });
      }
      labels.add(label);
      for (const target of targets) {
        if ((targetLabels.get(target) ?? label) !== label) {
          ctx.addIssue({
            code: "custom",
            path: ["models", index, "targets"],
            message: "A target belongs to one label only",
          });
        }
        targetLabels.set(target, label);
      }
    });
    if (!labels.has(config.default)) {
      ctx.addIssue({
        code: "custom",
        path: ["default"],
        message: "default must be one of the mapped labels",
      });
    }
  });

export type EmissaryRoutingConfig = z.infer<typeof emissaryRoutingConfigSchema>;

export type EmissaryConfigResolution =
  { valid: true; config: EmissaryRoutingConfig } | { valid: false };

/** `{valid:false}` when the block is missing or fails the schema. */
export function resolveEmissaryRoutingConfig(raw: unknown): EmissaryConfigResolution {
  const parsed = emissaryRoutingConfigSchema.safeParse(raw);
  return parsed.success ? { valid: true, config: parsed.data } : { valid: false };
}
