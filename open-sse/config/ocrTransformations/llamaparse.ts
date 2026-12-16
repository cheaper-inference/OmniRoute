import { z } from "zod";

import type { OcrTransformation } from "../ocrRegistry.ts";
import { appendOcrDocument, ocrDocumentSource } from "./ocrSpace.ts";

const submission = z.object({ id: z.string().regex(/^[a-z0-9_-]+$/i) });
const job = z.object({ job: z.object({ status: z.string() }) });
const result = z.object({
  job: z.object({ tier: z.string().nullish() }),
  markdown: z.object({
    pages: z.array(
      z.object({
        page_number: z.number().int().positive(),
        markdown: z.string().nullish(),
      })
    ),
  }),
});

export const LLAMAPARSE_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["data-url"],
  // The FAQ reports about 45 seconds per block of pages; allow a minute for polling.
  // https://developers.llamaindex.ai/llamaparse/general/faq/
  pollMaxAttempts: 30,
  pollIntervalMs: 2000,
  buildRequest({ baseUrl, token, body, modelId }) {
    const form = new FormData();
    appendOcrDocument(form, "file", ocrDocumentSource(body.document));
    form.set("configuration", JSON.stringify({ tier: modelId, version: "latest" }));
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
        redirect: "manual",
      },
    };
  },
  pollUrlFromBody(raw, requestUrl) {
    const submitted = submission.safeParse(raw);
    if (!submitted.success) throw new Error("LlamaParse did not return a job ID");
    const url = new URL(requestUrl);
    url.pathname = `${url.pathname.replace(/\/upload\/?$/, "")}/${submitted.data.id}`;
    return url.href;
  },
  pollState(raw) {
    const parsed = job.safeParse(raw);
    if (!parsed.success) return "failed";
    switch (parsed.data.job.status) {
      case "COMPLETED":
        return "succeeded";
      case "PENDING":
      case "RUNNING":
        return "running";
      default:
        return "failed";
    }
  },
  resultUrl(_raw, pollUrl) {
    const url = new URL(pollUrl);
    url.searchParams.set("expand", "markdown");
    return url.href;
  },
  parseResponse(raw) {
    const parsed = result.safeParse(raw);
    if (!parsed.success) throw new Error("LlamaParse did not return Markdown pages");
    const pages = parsed.data.markdown.pages.map(({ page_number, markdown }) => ({
      index: page_number - 1,
      markdown: markdown ?? "",
    }));
    return {
      pages,
      model: parsed.data.job.tier ?? "llamaparse",
      usage_info: { pages_processed: pages.length },
    };
  },
};
