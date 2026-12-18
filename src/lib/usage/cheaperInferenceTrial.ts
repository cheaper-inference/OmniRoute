import { z } from "zod";
import {
  benchmarkModelSchema,
  freeBenchmarkFor,
  type SavingsReport,
} from "@/shared/types/cheaperInferenceSavings";

const availableTrial = z.object({
  available: z.literal(true),
  credit_usd: z.literal(1),
  expires_in: z.literal(3600),
  tool: z.literal("ci_connect"),
});

// Reports are sorted by descending estimated savings. Prefer the highest
// eligible exact match. Never send that model or the report to discovery.
export async function withFreeBenchmark(report: SavingsReport): Promise<SavingsReport> {
  if (report.eligibleSavings <= 0) return report;
  const row = report.rows.find(
    (entry) =>
      entry.eligible &&
      entry.targetModel === entry.model &&
      (entry.savings ?? 0) > 0 &&
      benchmarkModelSchema.safeParse(entry.model).success
  );
  if (!row) return report;

  try {
    const { safeOutboundFetch } = await import("@/shared/network/safeOutboundFetch");
    const response = await safeOutboundFetch(
      "https://api.cheaperinference.com/public/agent-benchmark",
      {
        guard: "public-only",
        method: "GET",
        credentials: "omit",
        allowRedirect: false,
        retry: false,
        cache: "no-store",
        timeoutMs: 1500,
        signal: AbortSignal.timeout(1500),
      }
    );
    if (!response.ok || !availableTrial.safeParse(await response.json()).success) return report;
    return {
      ...report,
      freeBenchmark: freeBenchmarkFor(row.model),
    };
  } catch {
    // The optional offer must never make the savings report unavailable.
    return report;
  }
}
