import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { MemorySummarizeSchema } from "@/shared/schemas/memory";
import { summarizeMemoriesOlderThan } from "@/lib/memory/summarization";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { readMemoryBody } from "../readMemoryBody";

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const validation = await readMemoryBody(request, MemorySummarizeSchema);
  if (validation instanceof NextResponse) return validation;

  const { apiKeyId, olderThanDays, dryRun } = validation.data;

  try {
    const result = await summarizeMemoriesOlderThan(apiKeyId, olderThanDays, dryRun);
    return NextResponse.json({
      candidates: result.candidates,
      totalTokens: result.totalTokens,
      deletedCount: result.deletedCount,
      summaryId: result.summaryId,
      dryRun: result.dryRun,
    });
  } catch (err: unknown) {
    const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: { message } }, { status: 500 });
  }
}
