import { savingsRangeSchema, savingsReportSchema } from "./cheaperInferenceSavings.ts";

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
  return {
    ...parsed.data,
    // A local path keeps credentials and internal hosts out of the agent transcript.
    reviewUrl: `/dashboard/analytics?tab=savings&range=${range}`,
  };
}
