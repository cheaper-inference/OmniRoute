import {
  DOTHOOSH_FORMATS,
  DOTHOOSH_INFERENCE_URLS,
  type DotHooshFormat,
} from "@omniroute/open-sse/config/providers/registry/dothoosh/index.ts";
import { discoverDotHooshConnection, dotHooshAuthHeaders } from "@/lib/providerModels/dothoosh";
import { validationRead, validationWrite } from "./transport";

function probeBody(model: string, format: DotHooshFormat) {
  const messages = [{ role: "user", content: "Reply with OK." }];
  if (format === "openai-responses") {
    return { model, input: messages, max_output_tokens: 16 };
  }
  if (format === "openai" && /^(?:o[134]|gpt-[5-9])(?:[._-]|$)/i.test(model)) {
    return { model, messages, max_completion_tokens: 1 };
  }
  return { model, messages, max_tokens: 1 };
}

export async function validateDotHooshProvider({ apiKey }: { apiKey: string }) {
  const { models, failure } = await discoverDotHooshConnection(apiKey, validationRead);
  const format = DOTHOOSH_FORMATS.find((lane) =>
    models.some((model) => model.supportedFormats.includes(lane))
  );
  const model = format && models.find((row) => row.supportedFormats.includes(format));
  if (!format || !model) {
    const unauthorized = failure?.status === 401 || failure?.status === 403;
    return {
      valid: false,
      error: unauthorized ? "Invalid API key" : "DotHoosh returned no model for key validation",
    };
  }

  // Both listing endpoints can answer anonymously. Validate at the inference endpoint.
  const response = await validationWrite(DOTHOOSH_INFERENCE_URLS[format], {
    method: "POST",
    headers: { "Content-Type": "application/json", ...dotHooshAuthHeaders(format, apiKey) },
    body: JSON.stringify(probeBody(model.id, format)),
  });
  if (response.ok) return { valid: true, error: null };
  return {
    valid: false,
    error:
      response.status === 401 || response.status === 403
        ? "Invalid API key"
        : `DotHoosh key validation failed (HTTP ${response.status})`,
  };
}
