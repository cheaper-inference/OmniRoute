import { z } from "zod";
import {
  ACCOUNT_FALLBACK_STRATEGY_VALUES,
  ROUTING_STRATEGY_VALUES,
} from "@/shared/constants/routingStrategies";
import { SUPPORTED_BATCH_ENDPOINTS } from "@/shared/constants/batchEndpoints";
import { MAX_REQUEST_BODY_LIMIT_MB, MIN_REQUEST_BODY_LIMIT_MB } from "@/shared/constants/bodySize";
import { COMBO_CONFIG_MODES } from "@/shared/constants/comboConfigMode";
import { providerAllowsOptionalApiKey } from "@/shared/constants/providers";
import { HIDEABLE_SIDEBAR_ITEM_IDS } from "@/shared/constants/sidebarVisibility";
import {
  isForbiddenUpstreamHeaderName,
  isForbiddenCustomHeaderName,
} from "@/shared/constants/upstreamHeaders";
import { MAX_TIMER_TIMEOUT_MS } from "@/shared/utils/runtimeTimeouts";

export const pricingFieldsSchema = z
  .object({
    input: z.number().min(0).optional(),
    output: z.number().min(0).optional(),
    cached: z.number().min(0).optional(),
    reasoning: z.number().min(0).optional(),
    cache_creation: z.number().min(0).optional(),
    // Long-context tier carried by default rows (e.g. OpenAI >272K, xAI >=200K) and echoed
    // back by the dashboard's GET → PATCH round-trip (#12494).
    long_context: z
      .object({
        threshold: z.number().positive(),
        inclusive: z.boolean().optional(),
        input: z.number().min(0).optional(),
        output: z.number().min(0).optional(),
        cached: z.number().min(0).optional(),
        reasoning: z.number().min(0).optional(),
        cache_creation: z.number().min(0).optional(),
      })
      .strict()
      .optional(),
    // Written by pricingSync alongside the token fields and echoed back by the
    // dashboard's GET → PATCH round-trip; strict() would otherwise reject the
    // API's own output with an unrecognized-keys 400 (#12494).
    mode: z.string().min(1).optional(),
    input_cost_per_second: z.number().min(0).optional(),
    output_cost_per_second: z.number().min(0).optional(),
    input_cost_per_image: z.number().min(0).optional(),
    output_cost_per_image: z.number().min(0).optional(),
    input_cost_per_pixel: z.number().min(0).optional(),
    output_cost_per_pixel: z.number().min(0).optional(),
    input_cost_per_character: z.number().min(0).optional(),
    output_cost_per_character: z.number().min(0).optional(),
    input_cost_per_video_per_second: z.number().min(0).optional(),
    output_cost_per_video_per_second: z.number().min(0).optional(),
    search_unit_cost: z.number().min(0).optional(),
    ocr_cost_per_page: z.number().min(0).optional(),
    ocr_cost_per_annotated_page: z.number().min(0).optional(),
  })
  .strict();

export const updatePricingSchema = z.record(
  z.string().trim().min(1),
  z.record(z.string().trim().min(1), pricingFieldsSchema)
);

/** Query of GET /api/pricing when the caller wants rows. No usable limit means every row. */
export const pricingRowsQuerySchema = z.object({
  provider: z.string().trim().optional(),
  model: z.string().trim().optional(),
  limit: z.coerce.number().int().min(1).optional().catch(undefined),
});

export const pricingSyncSourceSchema = z.enum(["litellm", "freetheai"]);

export const pricingSyncRequestSchema = z
  .object({
    sources: z.array(pricingSyncSourceSchema).min(1).optional(),
    dryRun: z.boolean().optional(),
  })
  .strict();
