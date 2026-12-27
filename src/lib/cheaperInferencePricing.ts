import { z } from "zod";
import type { PricingEntry } from "./pricingSync";

const catalogUrl = "https://api.cheaperinference.com/public/models";
const price = z
  .union([
    z.number(),
    z
      .string()
      .regex(/^\d{1,32}(?:\.\d{1,64})?$/)
      .transform(Number),
  ])
  .pipe(z.number().finite().nonnegative());

const tier = z.object({
  applies_when: z.string(),
  input_token_price_threshold: z.number().int().nonnegative(),
  input_per_million: price,
  output_per_million: price,
  cache_read_input_per_million: price.nullish(),
  cache_write_input_per_million: price.nullish(),
});

const model = z.object({
  id: z
    .string()
    .trim()
    .min(1)
    .refine((id) => !Object.hasOwn(Object.prototype, id) && id !== "prototype"),
  is_visible: z.boolean().optional(),
  is_free: z.boolean().optional(),
  input_per_million: price,
  output_per_million: price,
  cache_read_per_million: price.nullish(),
  cache_write_per_million: price.nullish(),
  media_input_unit_price: price.nullish(),
  media_unit_price: price.nullish(),
  media_unit: z.string().nullish(),
  above_threshold: tier.nullish(),
  input_token_price_threshold: z.number().int().nonnegative().nullish(),
  input_per_million_above_threshold: price.nullish(),
  output_per_million_above_threshold: price.nullish(),
});
const catalog = z.object({ models: z.array(z.unknown()) });

function longContext(row: z.infer<typeof model>): PricingEntry["long_context"] {
  const quoted = row.above_threshold;
  // A supplier-dependent surcharge cannot be estimated by a fixed token threshold.
  if (quoted && quoted.applies_when !== "prompt_tokens_above_threshold") return;
  if (quoted) {
    if (!quoted.input_token_price_threshold) return;
    return {
      threshold: quoted.input_token_price_threshold,
      input: quoted.input_per_million,
      output: quoted.output_per_million,
      reasoning: quoted.output_per_million,
      ...(quoted.cache_read_input_per_million != null
        ? { cached: quoted.cache_read_input_per_million }
        : {}),
      ...(quoted.cache_write_input_per_million != null
        ? { cache_creation: quoted.cache_write_input_per_million }
        : {}),
    };
  }
  const threshold = row.input_token_price_threshold;
  const input = row.input_per_million_above_threshold;
  const output = row.output_per_million_above_threshold;
  if (!threshold || input == null || output == null) return;
  return { threshold, input, output, reasoning: output };
}

function mediaCosts(row: z.infer<typeof model>): Partial<PricingEntry> {
  const input = row.media_input_unit_price;
  const output = row.media_unit_price;
  switch (row.media_unit) {
    case "image":
      return {
        ...(input != null ? { input_cost_per_image: input } : {}),
        ...(output != null ? { output_cost_per_image: output } : {}),
      };
    case "second":
      return {
        ...(input != null ? { input_cost_per_second: input } : {}),
        ...(output != null ? { output_cost_per_second: output } : {}),
      };
    case "character":
      return {
        ...(input != null ? { input_cost_per_character: input } : {}),
        ...(output != null ? { output_cost_per_character: output } : {}),
      };
    case "search_unit":
      return output != null ? { search_unit_cost: output } : {};
    default:
      return {};
  }
}

export async function fetchCheaperInferencePricing(): Promise<Record<string, PricingEntry>> {
  const response = await fetch(catalogUrl, {
    signal: AbortSignal.timeout(30000),
    redirect: "error",
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Cheaper Inference pricing failed [${response.status}]`);
  const result = catalog.safeParse(await response.json());
  if (!result.success) throw new Error("Invalid Cheaper Inference pricing catalog");
  const models: Record<string, PricingEntry> = {};
  for (const item of result.data.models) {
    const parsed = model.safeParse(item);
    if (!parsed.success || parsed.data.is_visible === false) continue;
    const row = parsed.data;
    const context = longContext(row);
    // The advertised prices are already USD per million tokens. Reference prices
    // describe the comparison baseline and would overstate the estimated cost.
    const entry: PricingEntry = {
      input: row.input_per_million,
      output: row.output_per_million,
      // Keep a stale default reasoning price from overriding the output rate.
      reasoning: row.output_per_million,
      ...(row.cache_read_per_million != null ? { cached: row.cache_read_per_million } : {}),
      ...(row.cache_write_per_million != null
        ? { cache_creation: row.cache_write_per_million }
        : {}),
      ...mediaCosts(row),
    };
    // An unsupported billing unit on a paid model must not be recorded as free.
    if (!row.is_free && !Object.values(entry).some((v) => typeof v === "number" && v > 0)) continue;
    if (context) entry.long_context = context;
    models[row.id] = entry;
  }
  if (!Object.keys(models).length) throw new Error("Empty Cheaper Inference pricing catalog");
  return models;
}
