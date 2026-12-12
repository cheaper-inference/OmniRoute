// Only request text. Avoid rasterizing untrusted page-sized images or running
// document scripts, actions, embedded objects and links in a browser viewer.
export async function readPdfText(bytes: Uint8Array): Promise<string> {
  if (
    bytes.length > 8 * 1024 * 1024 ||
    new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-"
  ) {
    throw new Error("Unsupported PDF");
  }
  const pdf = await import("pdfjs-dist/legacy/build/pdf.mjs");
  if (typeof window !== "undefined") {
    pdf.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString();
  }
  const task = pdf.getDocument({
    data: bytes.slice(),
    isEvalSupported: false,
    disableFontFace: true,
    useSystemFonts: false,
    useWorkerFetch: false,
    useWasm: false,
    maxImageSize: 1_000_000,
    stopAtErrors: true,
    verbosity: 0,
  });
  return extractPdf(task);
}

type PdfTask = Pick<
  ReturnType<typeof import("pdfjs-dist/legacy/build/pdf.mjs").getDocument>,
  "promise" | "destroy"
>;

/** Bound both initial loading and text extraction. Worker teardown may never settle. */
export async function extractPdf(task: PdfTask) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("PDF preview timed out")), 10_000);
  });
  try {
    return await Promise.race([readPages(task), deadline]);
  } finally {
    clearTimeout(timer);
    void task.destroy().catch(() => undefined);
  }
}

async function readPages(task: PdfTask) {
  const doc = await task.promise;
  if (doc.numPages > 80) throw new Error("Too many PDF pages");
  let length = 0;
  async function pageText(pageNo: number) {
    const page = await doc.getPage(pageNo);
    const reader = page.streamTextContent().getReader();
    const text: string[] = [];
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const part of value.items) {
          if (!("str" in part)) continue;
          length += part.str.length + 1;
          if (length > 500_000) throw new Error("PDF text is too long");
          text.push(part.str, part.hasEOL ? "\n" : " ");
        }
      }
    } finally {
      await reader.cancel().catch(() => undefined);
      page.cleanup();
    }
    return text.join("").trim();
  }
  const pages: string[] = [];
  for (let pageNo = 1; pageNo <= doc.numPages; pageNo++) {
    pages.push(await pageText(pageNo));
  }
  const result = pages.join("\n\n").trim();
  if (!result) throw new Error("PDF has no selectable text");
  return result;
}
