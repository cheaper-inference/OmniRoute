import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import { handleAgyCliImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration/providers/agyCliImage.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { dispatchLocalImage } from "./dispatch.ts";

export async function POST(request: Request) {
  const peerLocality = request.headers.get(AUTHZ_HEADER_PEER_LOCALITY);
  if (peerLocality !== "loopback") {
    return Response.json(buildErrorBody(403, "Local image generation requires loopback access."), {
      status: 403,
    });
  }
  const authError = await requireManagementAuth(request, {
    alwaysRequireAuth: true,
    requiredAccessTokenScope: "admin",
  });
  if (authError) return authError;

  return dispatchLocalImage(request, peerLocality, handleAgyCliImageGeneration, async (id) => {
    const { getProviderConnectionById } = await import("@/lib/db/providers");
    return getProviderConnectionById(id);
  });
}
