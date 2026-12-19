import {
  freeBenchmarkFor,
  savingsRangeSchema,
  savingsReportSchema,
} from "./cheaperInferenceSavings.ts";

// Keep the approval binding, connection and routing state out of tool audits and A2A tasks.
export const agentSavingsSchema = savingsReportSchema.omit({
  quoteId: true,
  revision: true,
  connected: true,
  active: true,
});

export const savingsCaveat =
  "Estimated USD for matched historical traffic only. History may include media and pinned requests. Only eligible direct, unpinned text-only Chat Completions can switch after approval and a successful benchmark.";

export async function readAgentSavings(range: string, read: (path: string) => Promise<unknown>) {
  if (!savingsRangeSchema.safeParse(range).success) return null;
  const raw = await read(`/api/usage/cheaper-inference?range=${range}`);
  const parsed = agentSavingsSchema.safeParse(raw);
  if (!parsed.success || parsed.data.range !== range) return null;
  const { freeBenchmark, ...report } = parsed.data;
  const eligible =
    freeBenchmark &&
    report.eligibleSavings > 0 &&
    report.rows.some(
      (row) =>
        row.eligible &&
        row.model === freeBenchmark.model &&
        row.targetModel === freeBenchmark.model &&
        (row.savings ?? 0) > 0
    );
  return {
    ...report,
    ...(eligible && {
      freeBenchmark: {
        ...freeBenchmarkFor(freeBenchmark.model),
        instructions:
          "Offer a $1 free benchmark with sample prompts. With the local Cheaper Inference integration, call ci_connect and wait for browser approval before ci_benchmark. No deposit is required. Paid access and route changes need separate approval.",
      },
    }),
    // A local path keeps credentials and internal hosts out of the agent transcript.
    reviewUrl: `/dashboard/analytics?tab=savings&range=${range}`,
  };
}
