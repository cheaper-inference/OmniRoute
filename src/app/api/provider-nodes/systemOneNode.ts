import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getProviderNodes, updateProviderNode } from "@/lib/db/providers/nodes";
import { parseAndValidateNonMetadataUrl } from "@/shared/network/outboundUrlGuard";
import { systemOneNodePrefixSchema } from "@/shared/validation/schemas/provider";
import { validateProviderNodeBaseUrl } from "./urlGuard";

export async function validateSystemOneNode(
  request: Request,
  prefix: string,
  baseUrl: string,
  id?: string
): Promise<Response | null> {
  const authError = await requireManagementAuth(request, { requiredAccessTokenScope: "admin" });
  if (authError) return authError;
  const parsedPrefix = systemOneNodePrefixSchema.safeParse(prefix);
  if (!parsedPrefix.success) return errorResponse(400, parsedPrefix.error.issues[0].message);
  try {
    const url = parseAndValidateNonMetadataUrl(baseUrl);
    if (url.search || url.hash) {
      return errorResponse(400, "Use a System One base URL without a query or fragment");
    }
  } catch {
    return errorResponse(400, "Invalid or blocked System One base URL");
  }
  const baseUrlError = validateProviderNodeBaseUrl(baseUrl);
  if (baseUrlError) return baseUrlError;
  const nodes = await getProviderNodes();
  const normalizedPrefix = prefix.toLowerCase();
  if (
    nodes.some(
      (node) => node?.id !== id && String(node?.prefix ?? "").toLowerCase() === normalizedPrefix
    )
  ) {
    return errorResponse(409, "A provider node already uses this prefix");
  }
  return null;
}

export async function updateSystemOneNode(
  request: Request,
  id: string,
  data: { name: string; prefix: string; baseUrl: string; iconUrl?: string | null }
): Promise<Response> {
  const { name, prefix, baseUrl, iconUrl } = data;
  const rejection = await validateSystemOneNode(request, prefix, baseUrl, id);
  if (rejection) return rejection;
  // System One resolves the destination from the node itself on every call.
  const node = await updateProviderNode(id, {
    name,
    prefix,
    baseUrl,
    ...(iconUrl !== undefined ? { iconUrl: iconUrl || null } : {}),
  });
  return node ? Response.json({ node }) : errorResponse(404, "Provider node not found");
}
