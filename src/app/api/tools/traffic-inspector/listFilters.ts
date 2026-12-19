import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { InspectorListQuerySchema } from "@/shared/schemas/inspector";
import type { ListFilters } from "@/mitm/inspector/types";

export function parseListFilters(request: Request): ListFilters | Response {
  const url = new URL(request.url);
  const rawQuery: Record<string, string> = {};
  url.searchParams.forEach((value, key) => {
    rawQuery[key] = value;
  });

  const parsed = InspectorListQuerySchema.safeParse(rawQuery);
  if (!parsed.success) {
    return new Response(
      JSON.stringify(buildErrorBody(400, parsed.error.issues[0]?.message ?? "Invalid query")),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  }

  return {
    profile: parsed.data.profile,
    host: parsed.data.host,
    agent: parsed.data.agent as ListFilters["agent"],
    status: parsed.data.status,
    source: parsed.data.source,
    sessionId: parsed.data.sessionId,
  };
}
