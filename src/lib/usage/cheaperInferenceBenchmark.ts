import { z } from "zod";
import { handleCheaperInferenceBenchmark } from "@omniroute/open-sse/handlers/cheaperInferenceBenchmark.ts";
import type { ModelAvailabilityDispatch } from "@omniroute/open-sse/utils/modelAvailabilityTypes.ts";
import { extractComboTestResponseText } from "@/lib/combos/testHealth";
import type { SavingsResult } from "@/shared/types/cheaperInferenceSavings";

type Benchmark = SavingsResult["benchmarks"][number];
const TIMEOUT_MS = 12_000;

const receipt = z.object({
  billing: z.object({
    status: z.enum(["settled", "cached"]),
    currency: z.literal("USD"),
    billed_cost_usd: z.string().regex(/^\d{1,12}(?:\.\d{1,12})?$/),
  }),
});
const chatCharge = z.object({ usage: z.object({ cost: z.number().finite().nonnegative() }) });

function billedCost(body: unknown): number | null {
  const parsed = receipt.safeParse(body);
  if (parsed.success) return Number(parsed.data.billing.billed_cost_usd);
  // Pending settlement is unknown, even if the payload carries an earlier usage estimate.
  if (body && typeof body === "object" && "billing" in body) return null;
  const usage = chatCharge.safeParse(body);
  return usage.success ? usage.data.usage.cost : null;
}

function completionSchema(model: string, format: string) {
  const common = {
    model: z.literal(model),
    error: z.null().optional(),
    billing: z.object({ status: z.enum(["settled", "cached", "pending"]) }).optional(),
  };
  if (format === "openai-responses") {
    return z.object({
      ...common,
      status: z.literal("completed"),
      output: z.array(z.unknown()).min(1),
    });
  }
  if (format === "claude") {
    return z.object({
      ...common,
      stop_reason: z.literal("end_turn"),
      content: z.array(z.unknown()).min(1),
    });
  }
  return z.object({
    ...common,
    choices: z
      .array(
        z.object({ finish_reason: z.literal("stop"), message: z.object({ content: z.string() }) })
      )
      .length(1),
  });
}

/** One short, non-replayed request per distinct target. Never return upstream text or secrets. */
export async function benchmarkCheaperInference(
  model: string,
  apiKey: string,
  providerSpecificData?: unknown,
  send?: ModelAvailabilityDispatch
): Promise<Benchmark> {
  const started = performance.now();
  const elapsed = () => Math.round(performance.now() - started);
  const fail = (error: string, cost: number | null = null): Benchmark => ({
    model,
    passed: false,
    latencyMs: elapsed(),
    cost,
    error,
  });
  if (!apiKey.trim()) return fail("Missing Cheaper Inference connection details.");
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const { response, format, answer } = await handleCheaperInferenceBenchmark(
      model,
      apiKey,
      providerSpecificData,
      signal,
      send
    );
    if (!response.ok) {
      await response.body?.cancel();
      return fail(`Cheaper Inference returned HTTP ${response.status}.`);
    }
    const result: unknown = await response.json();
    const cost = billedCost(result);
    const completion = completionSchema(model, format).safeParse(result);
    if (!completion.success || extractComboTestResponseText(completion.data, false) !== answer) {
      return fail("The model did not complete the benchmark correctly.", cost);
    }
    return { model, passed: true, latencyMs: elapsed(), cost };
  } catch {
    return fail(signal.aborted ? "The benchmark timed out." : "The benchmark request failed.");
  }
}
