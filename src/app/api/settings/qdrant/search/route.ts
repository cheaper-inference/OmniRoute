import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { QdrantSearchSchema } from "@/shared/schemas/qdrant";
import { searchSemanticMemory } from "@/lib/memory/qdrant";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { readMemorySettingsBody } from "@/app/api/settings/memorySettingsBody";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const validation = await readMemorySettingsBody(request, QdrantSearchSchema);
  if ("response" in validation) return validation.response;

  const { query, topK } = validation.data;

  try {
    const result = await searchSemanticMemory(query, topK, { allowDisabled: true });
    return NextResponse.json({
      ok: result.ok,
      results: result.results ?? [],
      ...(result.error ? { error: result.error } : {}),
    });
  } catch (err: unknown) {
    const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: { message } }, { status: 500 });
  }
}
