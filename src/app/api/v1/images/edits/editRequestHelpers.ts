import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import type { ImageRequestAccounting } from "@/lib/usage/imageRequestAccounting";
import { errorResponse, unavailableResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Key + start time every edit attempt is attributed to (call_logs + usage_history). */
export type EditAccountingBase = Pick<ImageRequestAccounting, "apiKeyInfo" | "startTime">;

export function editAccounting(
  base: EditAccountingBase,
  provider: string,
  model: string | null | undefined,
  credentials: unknown,
  comboStrategy?: string
): ImageRequestAccounting {
  return { ...base, endpoint: "/v1/images/edits", provider, model, credentials, comboStrategy };
}

export async function imageEditPreflight(
  provider: string,
  allowedConnections: string[] | null,
  resolvedModel: string
): Promise<{ credentials: unknown } | Response> {
  const credentials = await getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    allowedConnections,
    resolvedModel,
    { serviceKind: "image" }
  );
  if (!credentials) {
    return errorResponse(HTTP_STATUS.UNAUTHORIZED, `No credentials for provider: ${provider}`);
  }
  const rateLimit = credentials as {
    allRateLimited?: boolean;
    retryAfter?: string | number | Date | null;
    retryAfterHuman?: string;
  };
  if (rateLimit.allRateLimited) {
    return unavailableResponse(
      HTTP_STATUS.RATE_LIMITED,
      `[${provider}] All accounts rate limited`,
      rateLimit.retryAfter,
      rateLimit.retryAfterHuman
    );
  }
  return { credentials };
}
