import { z } from "zod";

import type { OcrTransformation } from "../ocrRegistry.ts";

const extensionByMime: Readonly<Record<string, string>> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
};

export function ocrDocumentSource(document: unknown): string {
  if (typeof document === "string") return document.trim();
  const { document_url, image_url } = document as Record<string, unknown>;
  const source = typeof document_url === "string" ? document_url : image_url;
  if (typeof source !== "string") throw new Error("Missing OCR document source");
  return source.trim();
}

const base64Document = z.string().regex(/^[A-Za-z0-9+/]+={0,2}$/);

export function appendOcrDocument(form: FormData, field: string, source: string): void {
  const match = /^data:([\w.+-]+\/[\w.+-]+)((?:;[^,;]+)*),(.+)$/is.exec(source);
  if (!match) throw new Error("Invalid OCR data URL");
  const [, mediaType, parameters, data] = match;
  const mime = mediaType.toLowerCase();
  const base64 = /;base64$/i.test(parameters);
  const payload = decodeURIComponent(data);
  if (base64 && (!base64Document.safeParse(payload).success || payload.length % 4 === 1)) {
    throw new Error("Invalid OCR base64 document");
  }
  const bytes = Buffer.from(payload, base64 ? "base64" : "utf8");
  if (!bytes.length) throw new Error("Empty OCR document");
  const extension = extensionByMime[mime] ?? mime.slice(mime.indexOf("/") + 1);
  form.append(field, new Blob([bytes], { type: mime }), `document.${extension}`);
}

const responseSchema = z.object({
  IsErroredOnProcessing: z.boolean().optional(),
  OCRExitCode: z.union([z.number(), z.string()]).optional(),
  ParsedResults: z.array(z.object({ ParsedText: z.string().nullish() })),
});

export const OCR_SPACE_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["url", "data-url"],
  buildRequest({ baseUrl, token, body, modelId }) {
    const source = ocrDocumentSource(body.document);
    const form = new FormData();
    form.set("OCREngine", modelId);
    if (source.startsWith("data:")) {
      appendOcrDocument(form, "file", source);
    } else {
      form.set("url", source);
    }
    return {
      url: baseUrl,
      init: { method: "POST", headers: { apikey: token }, body: form, redirect: "manual" },
    };
  },
  parseResponse(raw) {
    const parsed = responseSchema.safeParse(raw);
    if (
      !parsed.success ||
      parsed.data.IsErroredOnProcessing ||
      ["3", "4"].includes(String(parsed.data.OCRExitCode))
    ) {
      throw new Error("OCR.space could not parse the document");
    }
    const pages = parsed.data.ParsedResults.map(({ ParsedText }, index) => ({
      index,
      markdown: ParsedText ?? "",
    }));
    return { pages, model: "ocr-space", usage_info: { pages_processed: pages.length } };
  },
};
