// API contract: https://github.com/speker/evren-sdk/blob/87f0083ecc1f10f6e8dad98dc33cdb6a1aa78df8/tests/test_llm_tasks.py
import type { OcrTransformation } from "../ocrRegistry.ts";
import { ocrDocumentSource } from "./ocrSpace.ts";

/** EVREN OCR accepts an embedded image, not a Mistral PDF or remote URL. */
function imageSource(document: unknown): string | null {
  try {
    const source = ocrDocumentSource(document);
    return /^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/]+={0,2}$/.test(source) ? source : null;
  } catch {
    return null;
  }
}

export const EVREN_OCR_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["data-url"],
  validateDocument: (document) => imageSource(document) !== null,
  buildRequest({ baseUrl, token, body, modelId }) {
    const image = imageSource(body.document);
    if (!image) throw new Error("EVREN OCR requires a base64 image data URL");
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ model: modelId, image }),
        redirect: "manual",
      },
    };
  },
  parseResponse(raw) {
    const result = raw as { text?: unknown; model?: unknown };
    if (typeof result?.text !== "string" || typeof result.model !== "string") {
      throw new Error("Invalid EVREN OCR response");
    }
    return {
      pages: [{ index: 0, markdown: result.text }],
      model: result.model,
      usage_info: { pages_processed: 1 },
    };
  },
};
