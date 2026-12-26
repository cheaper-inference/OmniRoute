import { z } from "zod";

import type { OcrTransformation } from "../ocrRegistry.ts";
import { appendOcrDocument, ocrDocumentSource } from "./ocrSpace.ts";

const submission = z.object({
  request_check_url: z.string().min(1),
  success: z.boolean().optional(),
});
const job = z.object({
  status: z.string(),
  success: z.boolean().nullish(),
  markdown: z.string().nullish(),
});
const inlineMarkdown = z.string().refine((markdown) => markdown.trim().length > 0);
const result = z.object({
  markdown: inlineMarkdown,
  page_count: z.number().int().nonnegative().nullish(),
});

export const DATALAB_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["data-url"],
  // The HTTP example allows 300 checks and backs off to a 1-second interval.
  // https://www.datalab.to/blog/faster-api-responses
  pollMaxAttempts: 300,
  pollIntervalMs: 1000,
  buildRequest({ baseUrl, token, body, modelId }) {
    const form = new FormData();
    appendOcrDocument(form, "file", ocrDocumentSource(body.document));
    form.set("mode", modelId);
    form.set("output_format", "markdown");
    return {
      url: baseUrl,
      init: { method: "POST", headers: { "X-API-Key": token }, body: form, redirect: "manual" },
    };
  },
  pollUrlFromBody(raw, requestUrl) {
    const submitted = submission.safeParse(raw);
    if (!submitted.success || submitted.data.success === false) {
      throw new Error("Datalab did not accept the conversion");
    }
    return new URL(submitted.data.request_check_url, requestUrl).href;
  },
  pollState(raw) {
    const parsed = job.safeParse(raw);
    if (!parsed.success || parsed.data.success === false) return "failed";
    switch (parsed.data.status) {
      case "complete":
        // Large results may contain only a signed download URL. This adapter accepts inline Markdown.
        return inlineMarkdown.safeParse(parsed.data.markdown).success ? "succeeded" : "failed";
      case "processing":
        return "running";
      default:
        return "failed";
    }
  },
  parseResponse(raw) {
    const parsed = result.safeParse(raw);
    if (!parsed.success) throw new Error("Datalab did not return Markdown");
    const { markdown, page_count } = parsed.data;
    return {
      pages: [{ index: 0, markdown }],
      model: "datalab",
      ...(page_count != null && { usage_info: { pages_processed: page_count } }),
    };
  },
};
