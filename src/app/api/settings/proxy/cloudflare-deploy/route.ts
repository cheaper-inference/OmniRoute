import { deployCloudflareRelay } from "@/lib/proxyRelay/cloudflareDeployment";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { cloudflareDeploySchema } from "@/shared/validation/freeProxySchemas";
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown = {};
  try {
    rawBody = await request.json();
  } catch {
    return createErrorResponse({
      status: 400,
      message: "Invalid JSON body",
      type: "invalid_request",
    });
  }

  const validation = validateBody(cloudflareDeploySchema, rawBody);
  if (isValidationFailure(validation)) {
    return createErrorResponse({
      status: 400,
      message: validation.error.message,
      type: "invalid_request",
    });
  }

  const result = await deployCloudflareRelay(validation.data, request.signal);
  if (result.success === false) {
    return createErrorResponse({
      status: result.status,
      message: result.message,
      details: result.operationId ? { pending: true, operationId: result.operationId } : undefined,
    });
  }
  return Response.json(result);
}
