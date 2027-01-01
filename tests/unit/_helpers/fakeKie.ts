import assert from "node:assert/strict";

export const KIE_KEY = "synthetic-kie-key";
export const KIE_UPLOAD_URL = "https://kieai.redpandaai.co/api/file-stream-upload";
export const KIE_RESULT_URL = "https://cdn.example/result.png";

export interface KieUpload {
  mime: string;
  bytes: Buffer;
  fileName: string;
  uploadPath: string;
}

export interface FakeKie {
  /** JSON bodies of the generation jobs, in order. */
  jobs: Array<{ url: string; payload: Record<string, unknown> }>;
  uploads: KieUpload[];
  /** Every URL requested, in order. */
  urls: string[];
  restore: () => void;
}

async function readUpload(init: RequestInit): Promise<KieUpload> {
  const contentType = new Headers(init.headers).get("content-type") ?? "";
  const form = await new Response(init.body, {
    headers: { "content-type": contentType },
  }).formData();
  const upload = form.get("file");
  assert.ok(upload instanceof Blob, "the upload must carry a file");
  return {
    mime: upload.type,
    bytes: Buffer.from(await upload.arrayBuffer()),
    fileName: String(form.get("fileName")),
    uploadPath: String(form.get("uploadPath")),
  };
}

/**
 * Replace global fetch with KIE's three hosts of interest. Install it after the module imports:
 * proxyFetch.ts patches the global when it loads. Any other URL fails the test.
 */
export function installFakeKie(
  options: {
    onUpload?: (index: number, signal?: AbortSignal | null) => Response | Promise<Response>;
    /** What the finished job answers in `resultJson`. */
    resultJson?: Record<string, unknown>;
  } = {}
): FakeKie {
  const original = globalThis.fetch;
  const fake: FakeKie = {
    jobs: [],
    uploads: [],
    urls: [],
    restore: () => {
      globalThis.fetch = original;
    },
  };
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = String(input);
    fake.urls.push(url);
    assert.equal(new Headers(init.headers).get("authorization"), `Bearer ${KIE_KEY}`);
    if (url === KIE_UPLOAD_URL) {
      assert.equal(init.redirect, "manual", "the key must not follow a redirect");
      fake.uploads.push(await readUpload(init));
      const index = fake.uploads.length;
      if (options.onUpload) return options.onUpload(index, init.signal);
      return Response.json({
        success: true,
        code: 200,
        data: { downloadUrl: `https://tempfile.example/${index}.png` },
      });
    }
    if (/^https:\/\/api\.kie\.ai\/api\/v1\/(jobs\/createTask|[\w/-]+\/generate)$/.test(url)) {
      fake.jobs.push({ url, payload: JSON.parse(String(init.body)) });
      return Response.json({ code: 200, data: { taskId: "task-1" } });
    }
    if (
      /^https:\/\/api\.kie\.ai\/api\/v1\/[\w/-]+\/(recordInfo|record-info)\?taskId=task-1$/.test(
        url
      )
    ) {
      return Response.json({
        code: 200,
        data: {
          state: "success",
          resultJson: JSON.stringify(options.resultJson ?? { resultUrls: [KIE_RESULT_URL] }),
          response: { resultImageUrl: KIE_RESULT_URL },
        },
      });
    }
    throw new Error(`Unexpected URL: ${url}`);
  }) as typeof globalThis.fetch;
  return fake;
}

const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/** A synthetic PNG: the real signature plus `size` bytes filled with `tag`. */
export function pngBytes(tag: number, size = 4): Buffer {
  return Buffer.concat([Buffer.from(PNG_HEAD), Buffer.alloc(size, tag)]);
}

export function dataUrl(bytes: Buffer, mime = "image/png"): string {
  return `data:${mime};base64,${bytes.toString("base64")}`;
}
