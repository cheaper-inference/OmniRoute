import { hasUnsafeModelIdSyntax } from "../utils/modelIdSafety.ts";
import { NUTRIENT_TRANSFORMATION } from "./ocrTransformations/nutrient.ts";
import { UNSTRUCTURED_TRANSFORMATION } from "./ocrTransformations/unstructured.ts";
import { DATALAB_TRANSFORMATION } from "./ocrTransformations/datalab.ts";
import { LLAMAPARSE_TRANSFORMATION } from "./ocrTransformations/llamaparse.ts";
import { OCR_SPACE_TRANSFORMATION } from "./ocrTransformations/ocrSpace.ts";
import { EVREN_OCR_TRANSFORMATION } from "./ocrTransformations/evren.ts";

/**
 * OCR Provider Registry
 *
 * Defines providers that support the /v1/ocr endpoint.
 * Follows Mistral's OCR API format.
 */

export interface OcrModel {
  id: string;
  name: string;
}

export interface OcrProvider {
  id: string;
  baseUrl: string;
  authType: string;
  authHeader: string;
  models: OcrModel[];
  transformation?: OcrTransformation;
}

export interface ParsedOcrModel {
  provider: string | null;
  model: string | null;
}

export interface OcrResponseShape {
  pages: Array<{ index: number; markdown: string }>;
  model: string;
  usage_info?: Record<string, unknown>;
}

export interface OcrTransformation {
  buildRequest(args: {
    baseUrl: string;
    token: string;
    body: Record<string, unknown>;
    modelId: string;
  }): { url: string; init: RequestInit };
  parseResponse(raw: unknown): OcrResponseShape;
  /** Async providers (Azure DI): return the poll URL from the first response, else null. */
  pollUrl?(res: Response): string | null;
  pollUrlFromBody?(body: unknown, requestUrl: string): string | null;
  pollState?(body: unknown): "succeeded" | "failed" | "running";
  resultUrl?(pollBody: unknown, pollUrl: string): string | null;
  documentInputs?: ReadonlyArray<"url" | "data-url">;
  validateDocument?(document: unknown): boolean;
  pollMaxAttempts?: number;
  pollIntervalMs?: number;
}

export const MISTRAL_PASSTHROUGH: OcrTransformation = {
  buildRequest({ baseUrl, token, body, modelId }) {
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...body, model: modelId }),
      },
    };
  },
  parseResponse(raw) {
    return raw as OcrResponseShape;
  },
};

export function getOcrTransformation(providerId: string): OcrTransformation {
  return OCR_PROVIDERS[providerId]?.transformation ?? MISTRAL_PASSTHROUGH;
}

const AZURE_DI_API_VERSION = "2024-11-30";

function azureDiSource(document: Record<string, unknown> | undefined): Record<string, string> {
  if (!document) return {};
  const url = String(document.document_url ?? document.image_url ?? "");
  if (url.startsWith("data:")) {
    const comma = url.indexOf(",");
    return { base64Source: comma >= 0 ? url.slice(comma + 1) : "" };
  }
  return url ? { urlSource: url } : {};
}

export const AZURE_DI_TRANSFORMATION: OcrTransformation = {
  buildRequest({ baseUrl, token, body, modelId }) {
    const root = baseUrl.replace(/\/+$/, "");
    return {
      url: `${root}/documentintelligence/documentModels/${modelId}:analyze?api-version=${AZURE_DI_API_VERSION}&outputContentFormat=markdown`,
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", "Ocp-Apim-Subscription-Key": token },
        body: JSON.stringify(azureDiSource(body.document as Record<string, unknown>)),
      },
    };
  },
  pollUrl(res) {
    return res.headers.get("Operation-Location");
  },
  parseResponse(raw) {
    const r = raw as {
      analyzeResult?: { content?: string; pages?: unknown[] };
    };
    const pageCount = r.analyzeResult?.pages?.length ?? 1;
    // Azure returns the whole-document markdown in `content`; we mirror it into the
    // Mistral shape as a single aggregated "page" (index 0), preserving pageCount.
    return {
      pages: [{ index: 0, markdown: r.analyzeResult?.content ?? "" }],
      model: "prebuilt-read",
      usage_info: { pages_processed: pageCount },
    };
  },
};

/**
 * Vertex AI DeepSeek OCR (self-deployed Model Garden endpoint), served through Vertex's generic
 * OpenAI-compatible partner endpoint ("openapi/chat/completions"). Modeled on litellm's
 * VertexAIDeepSeekOCRConfig (litellm/llms/vertex_ai/ocr/deepseek_transformation.py):
 *   - request: OpenAI chat-completions shape, model id sent as supplied, the OCR
 *     document sent as a single image_url content part (document_url documents are mapped to
 *     the same image_url shape — Vertex accepts both gs:// and https:// URLs there).
 *   - response: an OpenAI chat-completions body whose choices[0].message.content is either a
 *     JSON string already in the canonical {pages,model,usage_info} shape, or plain markdown
 *     text — both are normalized into OcrResponseShape.
 *
 * The full project/location endpoint URL is resolved into credentials.baseUrl upstream (see
 * resolveOcrCredentials in src/app/api/v1/ocr/route.ts, the same pattern Azure DI uses for its
 * resource endpoint) — buildRequest treats baseUrl as the complete URL, exactly like Mistral.
 */
function vertexDeepseekOcrContent(document: Record<string, unknown> | undefined): {
  type: string;
  image_url: string;
} {
  const url = String(document?.document_url ?? document?.image_url ?? "");
  return { type: "image_url", image_url: url };
}

/**
 * Google retired the managed (MaaS) `deepseek-ocr-maas` model on Vertex AI on 2026-10-21; the only
 * remaining path is a self-deployed DeepSeek-OCR on Model Garden (#20423). The provider therefore
 * has no built-in model: callers pass `vertex-deepseek-ocr/<deployed-model-id>` plus the dedicated
 * endpoint in `providerSpecificData.baseUrl`, and the id is sent upstream exactly as supplied.
 */
export const VERTEX_DEEPSEEK_RETIRED_MODEL_ID = "deepseek-ocr-maas";

export const VERTEX_DEEPSEEK_TRANSFORMATION: OcrTransformation = {
  buildRequest({ baseUrl, token, body, modelId }) {
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          model: modelId,
          messages: [
            {
              role: "user",
              content: [vertexDeepseekOcrContent(body.document as Record<string, unknown>)],
            },
          ],
        }),
      },
    };
  },
  parseResponse(raw) {
    const r = raw as {
      model?: string;
      choices?: Array<{ message?: { content?: unknown } }>;
      usage?: Record<string, unknown>;
    };
    const model = r.model ?? "vertex-deepseek-ocr";
    const content = r.choices?.[0]?.message?.content;

    if (typeof content === "string") {
      const trimmed = content.trim();
      if (trimmed.startsWith("{")) {
        try {
          const parsed = JSON.parse(trimmed) as Partial<OcrResponseShape>;
          if (Array.isArray(parsed.pages)) {
            return {
              pages: parsed.pages,
              model: parsed.model ?? model,
              usage_info: parsed.usage_info ?? r.usage,
            };
          }
        } catch {
          // Not JSON after all — fall through and treat it as plain markdown.
        }
      }
      return { pages: [{ index: 0, markdown: content }], model, usage_info: r.usage };
    }

    return { pages: [{ index: 0, markdown: "" }], model, usage_info: r.usage };
  },
};

export const OCR_PROVIDERS: Record<string, OcrProvider> = {
  evren: {
    id: "evren",
    baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/ocr",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "dots-ocr", name: "Dots OCR" },
      { id: "deepseek-ocr-2", name: "DeepSeek OCR 2" },
    ],
    transformation: EVREN_OCR_TRANSFORMATION,
  },
  mistral: {
    id: "mistral",
    baseUrl: "https://api.mistral.ai/v1/ocr",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "mistral-ocr-latest", name: "Mistral OCR" },
      { id: "mistral-ocr-2512", name: "Mistral OCR 3" },
    ],
  },
  "azure-document-intelligence": {
    id: "azure-document-intelligence",
    baseUrl: "",
    authType: "apikey",
    authHeader: "Ocp-Apim-Subscription-Key",
    models: [{ id: "prebuilt-read", name: "Azure Document Intelligence (Read)" }],
    transformation: AZURE_DI_TRANSFORMATION,
  },
  "vertex-deepseek-ocr": {
    id: "vertex-deepseek-ocr",
    baseUrl: "",
    authType: "apikey",
    authHeader: "bearer",
    models: [],
    transformation: VERTEX_DEEPSEEK_TRANSFORMATION,
  },
  nutrient: {
    id: "nutrient",
    baseUrl: "https://api.nutrient.io/extraction/parse",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "text", name: "Text" },
      { id: "structure", name: "Structure" },
      { id: "understand", name: "Understand" },
      { id: "agentic", name: "Agentic" },
      { id: "auto", name: "Auto" },
    ],
    transformation: NUTRIENT_TRANSFORMATION,
  },
  unstructured: {
    id: "unstructured",
    baseUrl: "https://transform.unstructured.io/api/v2/parse",
    authType: "apikey",
    authHeader: "unstructured-api-key",
    models: [
      { id: "balanced", name: "Balanced" },
      { id: "best", name: "Best" },
    ],
    transformation: UNSTRUCTURED_TRANSFORMATION,
  },
  llamaparse: {
    id: "llamaparse",
    baseUrl: "https://api.cloud.llamaindex.ai/api/v2/parse/upload",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "fast", name: "Fast" },
      { id: "cost_effective", name: "Cost Effective" },
      { id: "agentic", name: "Agentic" },
      { id: "agentic_plus", name: "Agentic Plus" },
    ],
    transformation: LLAMAPARSE_TRANSFORMATION,
  },
  datalab: {
    id: "datalab",
    baseUrl: "https://www.datalab.to/api/v1/convert",
    authType: "apikey",
    authHeader: "X-API-Key",
    models: [
      { id: "lite", name: "Lite" },
      { id: "fast", name: "Fast" },
      { id: "balanced", name: "Balanced" },
      { id: "accurate", name: "Accurate" },
    ],
    transformation: DATALAB_TRANSFORMATION,
  },
  "ocr-space": {
    id: "ocr-space",
    baseUrl: "https://api.ocr.space/parse/image",
    authType: "apikey",
    authHeader: "apikey",
    models: [
      { id: "1", name: "OCR Engine 1" },
      { id: "2", name: "OCR Engine 2" },
      { id: "3", name: "OCR Engine 3" },
    ],
    transformation: OCR_SPACE_TRANSFORMATION,
  },
};

/**
 * Get OCR provider config by ID.
 */
export function getOcrProvider(providerId: string): OcrProvider | null {
  return OCR_PROVIDERS[providerId] || null;
}

/**
 * Parse an OCR model string.
 *
 * Accepts either a "provider/model" prefixed string or a bare model id that
 * matches one of the registered OCR models.
 */
export function parseOcrModel(modelStr: string | null | undefined): ParsedOcrModel {
  if (!modelStr || hasUnsafeModelIdSyntax(modelStr)) return { provider: null, model: null };

  for (const providerId of Object.keys(OCR_PROVIDERS)) {
    if (modelStr.startsWith(providerId + "/")) {
      return { provider: providerId, model: modelStr.slice(providerId.length + 1) };
    }
  }

  for (const [providerId, config] of Object.entries(OCR_PROVIDERS)) {
    if (config.models.some((m) => m.id === modelStr)) {
      return { provider: providerId, model: modelStr };
    }
  }

  if (modelStr.startsWith("mistral-ocr-")) {
    return { provider: "mistral", model: modelStr };
  }

  return { provider: null, model: modelStr };
}

/**
 * Get all OCR models as a flat list.
 */
export function getAllOcrModels(): Array<{ id: string; name: string; provider: string }> {
  const models: Array<{ id: string; name: string; provider: string }> = [];
  for (const [providerId, config] of Object.entries(OCR_PROVIDERS)) {
    for (const model of config.models) {
      models.push({
        id: `${providerId}/${model.id}`,
        name: model.name,
        provider: providerId,
      });
    }
  }
  return models;
}
