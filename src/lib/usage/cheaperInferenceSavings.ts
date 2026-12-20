import { createHash } from "node:crypto";
import { z } from "zod";
import type {
  SavingsRange,
  SavingsReport,
  SavingsRoute,
  SavingsRow,
} from "@/shared/types/cheaperInferenceSavings";
import type { UsageRow } from "../db/cheaperInferenceUsage";

const rate = z
  .union([z.number(), z.string().regex(/^\d{1,10}(?:\.\d{1,40})?$/)])
  .transform(Number)
  .pipe(z.number().nonnegative());
const priceSchema = z.object({
  id: z.string().min(1),
  aliases: z.array(z.string()).default([]),
  model_type: z.literal("text"),
  input_per_million: rate,
  output_per_million: rate,
  cache_read_per_million: rate.nullish(),
  cache_write_per_million: rate.nullish(),
  input_token_price_threshold: z.number().int().positive().nullish(),
  max_output_tokens: z.number().positive().nullish(),
  context_length: z.number().positive().nullish(),
  supported_endpoints: z.array(z.string()),
  supports_streaming: z.boolean().optional(),
  is_visible: z.literal(true).optional(),
  available_until: z.string().nullish(),
  above_threshold: z.unknown().optional(),
});

type Price = z.infer<typeof priceSchema>;
export type PricingSnapshot = { at: number; prices: Map<string, Price | null> };
export const MAX_PROBES = 5;
const QUOTE_TTL_MS = 5 * 60_000;

export function parseSavingsCatalog(value: unknown, at: number): PricingSnapshot {
  const { models } = z.object({ models: z.array(z.unknown()).max(20000) }).parse(value);
  const prices = new Map<string, Price | null>();
  for (const raw of models) {
    const parsed = priceSchema.safeParse(raw);
    if (!parsed.success) continue;
    const price = parsed.data;
    if (price.available_until && !(Date.parse(price.available_until) > at)) continue;
    if (!price.supported_endpoints.includes("/v1/chat/completions")) continue;
    // Ambiguous aliases never pick a winner based on catalog order.
    for (const id of new Set([price.id, ...price.aliases])) {
      prices.set(id, prices.has(id) ? null : price);
    }
  }
  if (!prices.size) throw new Error("No compatible prices available");
  return { at, prices };
}

let recent: PricingSnapshot | undefined;
let pending: Promise<PricingSnapshot> | undefined;

/** A constant, anonymous GET. No prompts, model names, credentials or counts leave OmniRoute. */
export async function loadSavingsCatalog(): Promise<PricingSnapshot | null> {
  if (recent && Date.now() - recent.at < 60_000) return recent;
  try {
    const { safeOutboundFetch } = await import("@/shared/network/safeOutboundFetch");
    pending ??= safeOutboundFetch("https://api.cheaperinference.com/public/models", {
      guard: "public-only",
      retry: false,
      allowRedirect: false,
      timeoutMs: 6000,
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    }).then(async (response) => {
      if (!response.ok) throw new Error("Pricing unavailable");
      return parseSavingsCatalog(await response.json(), Date.now());
    });
    recent = await pending;
    return recent;
  } catch {
    return null;
  } finally {
    pending = undefined;
  }
}

function unsupportedUsage(row: UsageRow, price: Price): string | undefined {
  const { maxInputTokens, maxTotalTokens, maxOutputTokens } = row;
  if (price.max_output_tokens && (maxOutputTokens ?? 0) > price.max_output_tokens)
    return "Output limit exceeded";
  if (price.context_length && (maxTotalTokens ?? maxInputTokens) > price.context_length)
    return "Context limit exceeded";
  if (
    (price.input_token_price_threshold && maxInputTokens > price.input_token_price_threshold) ||
    (price.above_threshold && !price.input_token_price_threshold)
  ) {
    return "Long-context pricing requires per-request detail";
  }
  if (
    (row.cachedTokens && price.cache_read_per_million == null) ||
    (row.cacheWriteTokens && price.cache_write_per_million == null)
  )
    return "Missing cache pricing";

  return undefined;
}

function switchExclusion(row: UsageRow, price: Price, active: SavingsRoute[], savings: number) {
  if (active.some((a) => a.provider === row.provider && a.model === row.model))
    return "Already switched";
  if (price.id !== row.model) return "Catalog alias, comparison only";
  if (!price.supports_streaming) return "Streaming unverified";
  if (savings <= 0) return "No estimated savings";
  return row.comparisonOnly;
}

function compare(
  row: UsageRow,
  catalog: PricingSnapshot | null,
  active: SavingsRoute[]
): SavingsRow {
  const { maxInputTokens, maxTotalTokens, maxOutputTokens, comparisonOnly, reason, ...usage } = row;
  const skip = (why: string): SavingsRow => ({
    ...usage,
    targetModel: null,
    estimatedCost: null,
    savings: null,
    eligible: false,
    reason: why,
  });
  if (reason) return skip(reason);
  if (["cheaperinference", "cinf"].includes(row.provider))
    return skip("Already on Cheaper Inference");
  if (!catalog) return skip("Pricing unavailable");
  const price = catalog.prices.get(row.model);
  if (!price) return skip("No unambiguous model match");
  const unsupported = unsupportedUsage(row, price);
  if (unsupported) return skip(unsupported);

  const uncached = row.inputTokens - row.cachedTokens - row.cacheWriteTokens;
  if (uncached < 0) return skip("Inconsistent cache counts");
  const estimatedCost =
    (uncached * price.input_per_million +
      row.outputTokens * price.output_per_million +
      row.cachedTokens * (price.cache_read_per_million ?? 0) +
      row.cacheWriteTokens * (price.cache_write_per_million ?? 0)) /
    1_000_000;
  const savings = row.currentCost - estimatedCost;
  const why = switchExclusion(row, price, active, savings);
  return {
    ...usage,
    targetModel: price.id,
    estimatedCost,
    savings,
    eligible: !why,
    ...(why && { reason: why }),
  };
}

export interface SavingsState {
  revision: string;
  active: SavingsRoute[];
}

function approvalLine(row: SavingsRow, price: Price) {
  return JSON.stringify([
    row.provider,
    row.model,
    price.input_per_million,
    price.output_per_million,
    price.cache_read_per_million,
    price.cache_write_per_million,
    price.input_token_price_threshold,
  ]);
}

export function buildSavingsReport(
  range: SavingsRange,
  usage: UsageRow[],
  catalog: PricingSnapshot | null,
  state: SavingsState,
  connectionId: string | null,
  issuedAt = Date.now()
): SavingsReport {
  const rows = usage
    .map((row) => compare(row, catalog, state.active))
    .sort(
      (a, b) =>
        (b.savings ?? -Infinity) - (a.savings ?? -Infinity) ||
        a.provider.localeCompare(b.provider) ||
        a.model.localeCompare(b.model)
    );
  const selected = new Set<string>();
  let totalRequests = 0,
    matchedRequests = 0,
    currentCost = 0,
    estimatedCost = 0,
    eligibleSavings = 0;
  const plan: string[] = [];
  for (const row of rows) {
    totalRequests += row.requests;
    if (row.estimatedCost === null) continue;
    matchedRequests += row.requests;
    currentCost += row.currentCost;
    estimatedCost += row.estimatedCost;
    if (!row.eligible) continue;
    if (selected.size >= MAX_PROBES && !selected.has(row.model)) {
      row.eligible = false;
      row.reason = "Review in a subsequent batch";
      continue;
    }
    selected.add(row.model);
    eligibleSavings += row.savings ?? 0;
    plan.push(approvalLine(row, catalog.prices.get(row.model)));
  }
  // Bind consent to exact routes, connection, rates and revision. Traffic can keep
  // arriving during review without invalidating an otherwise identical plan.
  plan.sort((a, b) => a.localeCompare(b, "en"));
  const digest = createHash("sha256")
    .update(JSON.stringify([issuedAt, range, state.revision, connectionId, plan]))
    .digest("hex");
  const savings = currentCost - estimatedCost;
  return {
    range,
    ...state,
    reviewUrl: "/dashboard/analytics?tab=savings&range=" + range,
    quotedAt: catalog ? new Date(catalog.at).toISOString() : null,
    quoteId: plan.length ? issuedAt + "." + digest : null,
    connected: connectionId !== null,
    rows,
    totalRequests,
    matchedRequests,
    currentCost,
    estimatedCost,
    savings,
    savingsPercent: currentCost > 0 ? (100 * savings) / currentCost : 0,
    eligibleSavings,
    ...(!catalog && {
      warning: "Cheaper Inference pricing is unavailable. No new routes can switch.",
    }),
  };
}

export function quoteIsCurrent(quoteId: string, now = Date.now()): boolean {
  const age = now - Number(quoteId.split(".")[0]);
  return age >= 0 && age <= QUOTE_TTL_MS;
}
