import { z } from "zod";

import type { OcrTransformation } from "../ocrRegistry.ts";
import { appendOcrDocument, ocrDocumentSource } from "./ocrSpace.ts";

const response = z.object({ output: z.object({ markdown: z.string() }) });

export const NUTRIENT_TRANSFORMATION: OcrTransformation = {
  documentInputs: ["data-url"],
  buildRequest({ baseUrl, token, body, modelId }) {
    const form = new FormData();
    appendOcrDocument(form, "file", ocrDocumentSource(body.document));
    form.set("instructions", JSON.stringify({ mode: modelId, output: { format: "markdown" } }));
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
  parseResponse(raw) {
    const parsed = response.safeParse(raw);
    if (!parsed.success) throw new Error("Nutrient did not return Markdown");
    return { pages: [{ index: 0, markdown: parsed.data.output.markdown }], model: "nutrient" };
  },
};
