import { randomBytes } from "node:crypto";
import { z } from "zod";
import { cheaperinferenceProvider as provider } from "@omniroute/open-sse/config/providers/registry/cheaperinference/index.ts";
import { extractComboTestResponseText } from "@/lib/combos/testHealth";
import type { SafeOutboundFetchOptions } from "@/shared/network/safeOutboundFetch";
import type { SavingsResult } from "@/shared/types/cheaperInferenceSavings";

type Benchmark = SavingsResult["benchmarks"][number];
const TIMEOUT_MS = 12_000;
const TOKEN_LIMIT = 128;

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

// Probe the same native surface as CheaperInferenceExecutor. The connection is not yet
// saved, so a normal self-loop through the router could select an entirely different key.
function buildProbe(model: string, answer: string) {
  const format = provider.models.find((entry) => entry.id === model)?.targetFormat;
  const prompt = `Reply with exactly: ${answer}`;
  const messages = [{ role: "user", content: prompt }];
  const body = { model, stream: false, messages, max_tokens: TOKEN_LIMIT };
  const common = {
    model: z.literal(model),
    error: z.null().optional(),
    billing: z.object({ status: z.enum(["settled", "cached", "pending"]) }).optional(),
  };
  if (format === "openai-responses") {
    return {
      url: provider.responsesBaseUrl,
      body: { model, stream: false, store: false, input: prompt, max_output_tokens: TOKEN_LIMIT },
      schema: z.object({
        ...common,
        status: z.literal("completed"),
        output: z.array(z.unknown()).min(1),
      }),
    };
  }
  if (format === "claude") {
    return {
      url: provider.messagesUrl,
      body,
      schema: z.object({
        ...common,
        stop_reason: z.literal("end_turn"),
        content: z.array(z.unknown()).min(1),
      }),
    };
  }
  return {
    url: provider.baseUrl,
    body,
    schema: z.object({
      ...common,
      choices: z
        .array(
          z.object({
            finish_reason: z.literal("stop"),
            message: z.object({ content: z.string() }),
          })
        )
        .length(1),
    }),
  };
}

async function sendProbe(url: string, options: SafeOutboundFetchOptions) {
  const { safeOutboundFetch } = await import("@/shared/network/safeOutboundFetch");
  return safeOutboundFetch(url, options);
}

/** One short, non-replayed request per distinct target. Never return upstream text or secrets. */
export async function benchmarkCheaperInference(
  model: string,
  apiKey: string,
  send = sendProbe
): Promise<Benchmark> {
  const answer = `OK${randomBytes(4).toString("hex")}`;
  const { url, body, schema } = buildProbe(model, answer);
  const started = performance.now();
  const elapsed = () => Math.round(performance.now() - started);
  const fail = (error: string, cost: number | null = null): Benchmark => ({
    model,
    passed: false,
    latencyMs: elapsed(),
    cost,
    error,
  });
  if (!url || !apiKey.trim()) return fail("Missing Cheaper Inference connection details.");
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const response = await send(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(url === provider.messagesUrl ? { "anthropic-version": "2023-06-01" } : {}),
      },
      body: JSON.stringify(body),
      guard: "public-only",
      retry: false,
      allowRedirect: false,
      timeoutMs: TIMEOUT_MS,
      signal,
    });
    if (!response.ok) {
      await response.body?.cancel();
      return fail(`Cheaper Inference returned HTTP ${response.status}.`);
    }
    const result: unknown = await response.json();
    const cost = billedCost(result);
    const completion = schema.safeParse(result);
    if (!completion.success || extractComboTestResponseText(completion.data, false) !== answer) {
      return fail("The model did not complete the benchmark correctly.", cost);
    }
    return { model, passed: true, latencyMs: elapsed(), cost };
  } catch {
    return fail(signal.aborted ? "The benchmark timed out." : "The benchmark request failed.");
  }
}
