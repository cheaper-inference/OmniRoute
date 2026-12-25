import { z } from "zod";

import { getImageProvider } from "@omniroute/open-sse/config/imageRegistry";
import {
  NonStreamingResponseTooLargeError,
  readResponseTextWithinCap,
} from "@omniroute/open-sse/utils/responseBodyCap.ts";

import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { isSecurityBlockError } from "@/lib/providers/validation/transport";
import {
  SAFE_OUTBOUND_FETCH_PRESETS,
  SafeOutboundFetchError,
  getSafeOutboundFetchErrorStatus,
  safeOutboundFetch,
} from "@/shared/network/safeOutboundFetch";

const IMAGE_PROVIDER_VALIDATION_ENDPOINTS: Record<
  string,
  { baseUrl?: string; path: string; method?: string }
> = {
  "fal-ai": {
    baseUrl: "https://api.fal.ai",
    path: "/v1/models?limit=1",
  },
  "stability-ai": {
    path: "/v1/user/account",
  },
  // Balance in dollars and credits: a free authenticated read on renderhour.com.
  renderhour: {
    path: "/v1/balance",
  },
  "black-forest-labs": {
    path: "/v1/credits",
  },
  // Account balance: a free authenticated read (401 for an invalid key).
  wavespeed: {
    path: "/api/v3/balance",
  },
  // /models is public. The free balance read requires an authenticated key in either mode.
  pixelrouter: {
    path: "/balance",
  },
  recraft: {
    path: "/v1/users/me",
  },
  topaz: {
    path: "/account/v1/credits/balance",
  },
  magnific: {
    // GET /v1/ai/mystic is POST-only (task submission); once a key authenticates,
    // routing to that unhandled GET 404s, reporting every valid key as invalid
    // (#12927). GET /v1/ai/flows is a genuine read-only route that returns 200 for
    // valid keys (team AND personal accounts) and 401 for invalid/missing keys,
    // verified against a real Premium+ personal account by the issue reporter.
    baseUrl: "https://api.magnific.com",
    path: "/v1/ai/flows",
  },
};

function normalizeBaseUrl(baseUrl: string) {
  return (baseUrl || "").trim().replace(/\/$/, "");
}

function applyCustomUserAgent(headers: Record<string, string>, providerSpecificData: any = {}) {
  const customUserAgent =
    typeof providerSpecificData?.customUserAgent === "string"
      ? providerSpecificData.customUserAgent.trim()
      : "";
  if (customUserAgent) {
    headers["user-agent"] = customUserAgent;
  }
  return headers;
}

function toValidationErrorResult(error: unknown) {
  const message = error instanceof Error ? error.message : String(error || "Validation failed");
  const statusCode = getSafeOutboundFetchErrorStatus(error);

  return {
    valid: false,
    error: message || "Validation failed",
    unsupported: false,
    ...(statusCode ? { statusCode } : {}),
    ...(error instanceof SafeOutboundFetchError && error.code === "TIMEOUT"
      ? { timeout: true }
      : {}),
    ...(isSecurityBlockError(error) ? { securityBlocked: true } : {}),
  };
}

function buildImageProviderValidationHeaders(
  imageProvider: any,
  apiKey: string,
  providerSpecificData: any = {}
) {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (apiKey) {
    switch (String(imageProvider?.authHeader || "").toLowerCase()) {
      case "bearer":
        headers.Authorization = `Bearer ${apiKey}`;
        break;
      case "key":
        headers.Authorization = `Key ${apiKey}`;
        break;
      case "x-key":
        headers["x-key"] = apiKey;
        break;
      case "x-api-key":
        headers["X-API-Key"] = apiKey;
        break;
      case "none":
        break;
      default: {
        const headerName = String(imageProvider?.authHeader || "").trim();
        if (headerName.toLowerCase().startsWith("x-")) {
          headers[headerName] = apiKey;
        } else {
          headers.Authorization = `Bearer ${apiKey}`;
        }
        break;
      }
    }
  }

  return applyCustomUserAgent(headers, providerSpecificData);
}

async function validationRead(url: string, init: RequestInit) {
  return safeOutboundFetch(url, {
    ...SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
    guard: getProviderOutboundGuard(),
    ...init,
  });
}

const pixelRouterBalance = z.object({
  sandbox: z.boolean(),
  available_usd: z.number().finite(),
  frozen: z.boolean(),
});

async function validPixelRouterBalance(response: Response, signal: AbortSignal, sandbox: boolean) {
  try {
    const text = await readResponseTextWithinCap(response, 256 * 1024, signal);
    const balance = pixelRouterBalance.safeParse(JSON.parse(text));
    return balance.success && balance.data.sandbox === sandbox;
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof NonStreamingResponseTooLargeError)
      return false;
    throw error;
  }
}

function startValidationDeadline(deadline: AbortController, url: string) {
  // The transport timeout ends at headers. Keep the same budget through the last body byte.
  const timeoutMs = SAFE_OUTBOUND_FETCH_PRESETS.validationRead.timeoutMs ?? 8000;
  return setTimeout(() => {
    deadline.abort(
      new SafeOutboundFetchError("Pixel Router validation timed out", {
        code: "TIMEOUT",
        url,
        method: "GET",
        attempts: 1,
        timeoutMs,
        isRetryable: true,
      })
    );
  }, timeoutMs);
}
async function validationResult(
  response: Response,
  deadline: AbortController | null,
  apiKey: string
) {
  if (response.ok) {
    if (
      deadline &&
      !(await validPixelRouterBalance(response, deadline.signal, apiKey.startsWith("pr_test_")))
    ) {
      return { valid: false, error: "Invalid Pixel Router balance", method: "image-provider" };
    }
    return { valid: true, error: null, method: "image-provider" };
  }

  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key", method: "image-provider" };
  }

  if (response.status === 429) {
    return {
      valid: false,
      error: "Validation rate limited (429)",
      method: "image-provider",
    };
  }

  if (response.status >= 500) {
    return {
      valid: false,
      error: `Provider unavailable (${response.status})`,
      method: "image-provider",
    };
  }

  return {
    valid: false,
    error: `Validation failed: ${response.status}`,
    method: "image-provider",
  };
}

export async function validateImageProviderApiKey({
  provider,
  apiKey,
  providerSpecificData = {},
}: any) {
  const imageProvider = getImageProvider(provider);
  const validationConfig =
    IMAGE_PROVIDER_VALIDATION_ENDPOINTS[imageProvider?.id] ||
    IMAGE_PROVIDER_VALIDATION_ENDPOINTS[provider];

  if (!imageProvider || !validationConfig) {
    return { valid: false, error: "Provider validation not supported", unsupported: true };
  }

  const pixelRouter = imageProvider.id === "pixelrouter";
  if (
    pixelRouter &&
    (typeof apiKey !== "string" || !/^pr_(?:test_[0-9a-f]{48}|live_[0-9a-f]{64})$/.test(apiKey))
  ) {
    return { valid: false, error: "Invalid API key", method: "image-provider" };
  }

  return requestValidation(imageProvider, validationConfig, apiKey, providerSpecificData);
}

async function requestValidation(
  imageProvider: NonNullable<ReturnType<typeof getImageProvider>>,
  validationConfig: (typeof IMAGE_PROVIDER_VALIDATION_ENDPOINTS)[string],
  apiKey: string,
  providerSpecificData: Record<string, any>
) {
  const pixelRouter = imageProvider.id === "pixelrouter";
  const deadline = pixelRouter ? new AbortController() : null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const baseUrl = normalizeBaseUrl(
      (!pixelRouter && providerSpecificData?.baseUrl) ||
        validationConfig.baseUrl ||
        imageProvider.baseUrl
    );
    const url = `${baseUrl}${validationConfig.path}`;
    if (deadline) timer = startValidationDeadline(deadline, url);
    const response = await validationRead(url, {
      method: validationConfig.method || "GET",
      headers: buildImageProviderValidationHeaders(imageProvider, apiKey, providerSpecificData),
      ...(deadline && { signal: deadline.signal }),
    });

    return await validationResult(response, deadline, apiKey);
  } catch (error) {
    return toValidationErrorResult(deadline?.signal.aborted ? deadline.signal.reason : error);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
