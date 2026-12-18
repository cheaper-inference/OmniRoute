import { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { createErrorResponse, createErrorResponseFromUnknown } from "@/lib/api/errorResponse";
import { getProxyById } from "@/lib/db/proxies";
import { relayCredential } from "@/lib/db/proxies/relayNotes";
import { isRelayProxyType } from "@/lib/db/proxies/mappers";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

const idParamSchema = z.object({ id: z.string().min(1) });

// Check local readability without changing the stored credential or claiming
// that an HTTP deployment has accepted it.
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const params = await context.params;
  const idValidation = validateBody(idParamSchema, params);
  if (isValidationFailure(idValidation)) {
    return createErrorResponse({
      status: 400,
      message: idValidation.error.message,
      type: "invalid_request",
    });
  }
  const { id } = idValidation.data;

  try {
    const proxy = await getProxyById(id, { includeSecrets: true });
    if (!proxy) {
      return createErrorResponse({ status: 404, message: "Proxy not found", type: "not_found" });
    }

    if (!isRelayProxyType(proxy.type)) {
      return createErrorResponse({
        status: 400,
        message: "Repair is only available for relay proxies (vercel/deno/cloudflare)",
        type: "invalid_request",
      });
    }

    const credential = relayCredential(proxy.notes);
    if (credential.value) return Response.json({ repaired: false, mode: "noop" });

    return createErrorResponse({
      status: 409,
      type: "conflict",
      message:
        credential.state === "undecryptable"
          ? "Cannot decrypt this relay. Restore the original storage key or explicitly redeploy the selected relay."
          : "No usable relay credential remains. Redeploy the selected relay to recover it.",
      details: { mode: "redeploy", authState: credential.state },
    });
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to repair relay");
  }
}
