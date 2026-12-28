/**
 * GET  /api/tools/traffic-inspector/requests — list buffer with optional filters
 * DELETE /api/tools/traffic-inspector/requests — clear the entire buffer
 *
 * LOCAL_ONLY enforced by routeGuard (no extra check needed here).
 */

import { globalTrafficBuffer } from "@/mitm/inspector/buffer";
import { parseListFilters } from "../listFilters";

export async function GET(request: Request): Promise<Response> {
  const filters = parseListFilters(request);
  if (filters instanceof Response) return filters;

  const requests = globalTrafficBuffer.list(filters);
  return Response.json({ requests, total: requests.length });
}

export async function DELETE(): Promise<Response> {
  globalTrafficBuffer.clear();
  return new Response(null, { status: 204 });
}
