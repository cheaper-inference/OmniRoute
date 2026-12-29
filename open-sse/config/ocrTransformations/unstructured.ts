import { z } from "zod";

import type { OcrTransformation } from "../ocrRegistry.ts";
import { appendOcrDocument, ocrDocumentSource } from "./ocrSpace.ts";

const job = z.object({ status: z.string() });
const documentResult = z.object({
  markdown: z.string(),
  profile: z.string().nullish(),
  metadata: z.object({ page_count: z.number().int().nonnegative().nullish() }).nullish(),
});
const response = z.union([
  documentResult,
  z.object({ result: documentResult }).transform(({ result }) => result),
]);

export const UNSTRUCTURED_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["data-url"],
  buildRequest({ baseUrl, token, body, modelId }) {
    const form = new FormData();
    appendOcrDocument(form, "input", ocrDocumentSource(body.document));
    form.set("profile", modelId);
    form.set("output", "markdown");
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { "unstructured-api-key": token },
        body: form,
        redirect: "manual",
      },
    };
  },
  pollUrl(res) {
    if (res.status !== 202) return null;
    const location = res.headers.get("Location");
    if (!location) throw new Error("Unstructured did not return a job location");
    return new URL(location, res.url || "https://transform.unstructured.io").href;
  },
  pollState(raw) {
    const parsed = job.safeParse(raw);
    if (!parsed.success) return "failed";
    switch (parsed.data.status) {
      case "completed":
      case "completed_with_warnings":
        return "succeeded";
      case "queued":
      case "processing":
        return "running";
      default:
        return "failed";
    }
  },
  parseResponse(raw) {
    const parsed = response.safeParse(raw);
    if (!parsed.success) throw new Error("Unstructured did not return Markdown");
    const { markdown, profile, metadata } = parsed.data;
    return {
      pages: [{ index: 0, markdown }],
      model: profile ?? "unstructured",
      ...(metadata?.page_count != null && { usage_info: { pages_processed: metadata.page_count } }),
    };
  },
};
