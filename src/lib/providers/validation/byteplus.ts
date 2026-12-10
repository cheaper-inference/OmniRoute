import { getByteplusBaseUrl } from "@omniroute/open-sse/config/byteplus.ts";
import { byteplusProvider } from "@omniroute/open-sse/config/providers/registry/byteplus/index.ts";
import { parseUpstreamError, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { buildBearerHeaders } from "./headers";
import { validateOpenAILikeProvider } from "./openaiFormat";
import { validationWrite } from "./transport";

const AUTH_ERROR =
  /AuthenticationError|InvalidApiKey|(?:invalid|incorrect) api key|\bunauthorized\b/i;
const PLAN_OR_MODEL_ERROR = /\b(?:AccessDenied|InvalidSubscription|ModelNotOpen)\b/i;

async function evaluateByteplusProbe(response: Response, apiKey: string) {
  if (response.ok) return { valid: true, error: null };
  if (response.status === 401) {
    return { valid: false, error: "Invalid API key", statusCode: response.status };
  }

  const { statusCode, errorCode, errorType, message } = await parseUpstreamError(response);
  const code = typeof errorCode === "string" ? errorCode : "";
  const type = typeof errorType === "string" ? errorType : "";
  if (!PLAN_OR_MODEL_ERROR.test(code) && AUTH_ERROR.test(`${code} ${type} ${message}`)) {
    return { valid: false, error: "Invalid API key", statusCode };
  }
  if (statusCode >= 500) {
    return { valid: false, error: `BytePlus ModelArk unavailable (${statusCode})`, statusCode };
  }
  const detail = [code, message].filter(Boolean).join(" ");
  return {
    valid: true,
    error: null,
    warning: sanitizeErrorMessage(
      `BytePlus ModelArk (HTTP ${statusCode}): ${detail.replaceAll(apiKey, "[REDACTED]")}`
    ),
  };
}

export async function validateByteplusProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: Record<string, unknown> | null;
}) {
  const model = providerSpecificData?.validationModelId;
  const modelId = (typeof model === "string" && model.trim()) || byteplusProvider.models[0].id;
  const customBaseUrl = providerSpecificData?.baseUrl;
  if (typeof customBaseUrl === "string" && customBaseUrl.trim()) {
    return validateOpenAILikeProvider({
      apiKey,
      baseUrl: customBaseUrl.trim(),
      providerSpecificData,
      modelId,
      modelsUrl: byteplusProvider.modelsUrl,
    });
  }

  const url = `${getByteplusBaseUrl(providerSpecificData?.endpointMode)}/chat/completions`;
  const response = await validationWrite(url, {
    method: "POST",
    headers: buildBearerHeaders(apiKey, providerSpecificData),
    body: JSON.stringify({
      model: modelId,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    }),
  });
  return evaluateByteplusProbe(response, apiKey);
}
