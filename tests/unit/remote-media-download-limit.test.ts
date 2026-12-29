import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";

// The media fetcher can decide a body's byte limit on its first bytes (`resolveMaxBytes`).
// Gemini Web uses it to keep the video limit only for a body whose first bytes are a video, the
// same signature check that decides the attachment's final type; any other body is cut at the
// file limit while it streams, a document URL sent in `file_data` included. ChatGPT Web already
// passes its limit before the download.
const { fetchRemoteMedia } = await import("../../open-sse/utils/remoteMediaFetch.ts");
const {
  extractGeminiWebAttachments,
  resolveGeminiWebAttachments,
  GeminiWebAttachmentError,
  MAX_GEMINI_WEB_FILE_BYTES,
  MAX_GEMINI_WEB_VIDEO_BYTES,
} = await import("../../open-sse/executors/gemini-web/attachments.ts");
const {
  resolveChatGptWebAttachments,
  ChatGptWebAttachmentError,
  MAX_CHATGPT_WEB_FILE_BYTES,
  MAX_CHATGPT_WEB_IMAGE_BYTES,
} = await import("../../open-sse/utils/chatgptWebAttachments.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

// The media fetcher imports the SQLite feature-flag store (outboundUrlGuardPolicy.ts).
test.after(() => {
  resetDbInstance();
});

const MiB = 1024 * 1024;
const lookup = async () => [{ address: "203.0.113.10", family: 4 }];
const PDF_HEAD = Buffer.from("%PDF-1.7\n%\xe2\xe3\xcf\xd3\n", "latin1");
const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64"
);

type Served = { fetchImpl: typeof fetch; pulled: () => number; cancelled: () => boolean };

/** A body made of `head` and zero filler up to `totalBytes`, counting what the reader pulled. */
function serve(head: Buffer, totalBytes: number, headers: Record<string, string> = {}): Served {
  const filler = Buffer.alloc(MiB);
  let sent = 0;
  let cancelled = false;
  const fetchImpl = (async () => {
    const body = new ReadableStream<Uint8Array>(
      {
        pull(controller) {
          if (sent >= totalBytes) return controller.close();
          const chunk = sent === 0 ? head : filler.subarray(0, Math.min(MiB, totalBytes - sent));
          sent += chunk.byteLength;
          controller.enqueue(new Uint8Array(chunk));
        },
        cancel() {
          cancelled = true;
        },
      },
      { highWaterMark: 0 }
    );
    return new Response(body, { headers });
  }) as typeof fetch;
  return { fetchImpl, pulled: () => sent, cancelled: () => cancelled };
}

/** The real fetcher behind the readers' fetchRemoteMedia seam, on a served body. */
function viaFetcher(served: Served) {
  return ((url: string, options: Record<string, unknown>) =>
    fetchRemoteMedia(url, { ...options, fetchImpl: served.fetchImpl, lookup })) as never;
}

function box(type: string, payload: Buffer, size = 8 + payload.length): Buffer {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(size, 0);
  header.write(type, 4, "latin1");
  return Buffer.concat([header, payload]);
}

/** ftyp + moov/mvhd (10 s) + the header of an mdat box that fills the body up to `totalBytes`. */
function mp4Head(totalBytes: number): Buffer {
  const mvhd = Buffer.alloc(100);
  mvhd.writeUInt32BE(1000, 12);
  mvhd.writeUInt32BE(10_000, 16);
  const ftyp = Buffer.concat([Buffer.from("isom", "latin1"), Buffer.alloc(4), Buffer.from("mp42")]);
  const boxes = Buffer.concat([box("ftyp", ftyp), box("moov", box("mvhd", mvhd))]);
  return Buffer.concat([boxes, box("mdat", Buffer.alloc(0), totalBytes - boxes.length)]);
}

const isGeminiTooLarge = (error: unknown) =>
  error instanceof GeminiWebAttachmentError &&
  error.status === 413 &&
  /too large/i.test(error.message);

test("Gemini Web cuts a non-video URL body at the file limit while it streams", async () => {
  const served = serve(PDF_HEAD, 150 * MiB, { "content-type": "application/pdf" });
  await assert.rejects(
    resolveGeminiWebAttachments([{ ref: "https://cdn.example.test/report.pdf" }], {
      fetchRemoteMedia: viaFetcher(served),
    }),
    isGeminiTooLarge
  );
  assert.ok(
    served.pulled() <= MAX_GEMINI_WEB_FILE_BYTES + 2 * MiB,
    `pulled ${served.pulled()} bytes`
  );
  assert.equal(served.cancelled(), true);
});

test("Gemini Web refuses a declared length above the file limit right after the first bytes", async () => {
  const total = 150 * MiB;
  const served = serve(PDF_HEAD, total, { "content-length": String(total) });
  await assert.rejects(
    resolveGeminiWebAttachments([{ ref: "https://cdn.example.test/report.pdf" }], {
      fetchRemoteMedia: viaFetcher(served),
    }),
    isGeminiTooLarge
  );
  assert.ok(served.pulled() < 2 * MiB, `pulled ${served.pulled()} bytes`);
});

test("Gemini Web still accepts a content-encoded body whose declared length is above the file limit", async () => {
  // fetch() hands over the decoded body, while content-length counts the encoded bytes.
  const served = serve(PDF_HEAD, MiB, {
    "content-encoding": "gzip",
    "content-length": String(MAX_GEMINI_WEB_FILE_BYTES + 50 * MiB),
    "content-type": "application/pdf",
  });
  const [pdf] = await resolveGeminiWebAttachments(
    [{ ref: "https://cdn.example.test/report.pdf" }],
    {
      fetchRemoteMedia: viaFetcher(served),
    }
  );
  assert.equal(pdf.mimeType, "application/pdf");
  assert.equal(pdf.data.length, MiB);
});

test("Gemini Web cuts a document URL sent in file_data at the file limit while it streams", async () => {
  const url = "https://cdn.example.test/report";
  const sources = extractGeminiWebAttachments([
    { role: "user", content: [{ type: "file", file: { file_data: url, filename: "report" } }] },
  ]);
  assert.deepEqual(
    sources.map((source) => source.ref),
    [url]
  );
  const served = serve(PDF_HEAD, 150 * MiB, { "content-type": "application/pdf" });
  await assert.rejects(
    resolveGeminiWebAttachments(sources, { fetchRemoteMedia: viaFetcher(served) }),
    isGeminiTooLarge
  );
  assert.ok(
    served.pulled() <= MAX_GEMINI_WEB_FILE_BYTES + 2 * MiB,
    `pulled ${served.pulled()} bytes`
  );
  assert.equal(served.cancelled(), true);
});

test("Gemini Web still accepts a real video above the file limit, whatever its URL and type say", async () => {
  const total = MAX_GEMINI_WEB_FILE_BYTES + MiB;
  const served = serve(mp4Head(total), total, { "content-type": "application/octet-stream" });
  const [video] = await resolveGeminiWebAttachments([{ ref: "https://cdn.example.test/v?id=1" }], {
    fetchRemoteMedia: viaFetcher(served),
  });
  assert.equal(video.mimeType, "video/mp4");
  assert.equal(video.data.length, total);
  assert.equal(video.durationSeconds, 10);
  assert.ok(total < MAX_GEMINI_WEB_VIDEO_BYTES);
});

test("the first bytes are gathered across small chunks and the limit is decided once", async () => {
  const heads: number[] = [];
  const chunks = [
    Buffer.from("abcd"),
    Buffer.from("efgh"),
    Buffer.from("ijkl"),
    Buffer.from("mnop"),
  ];
  const result = await fetchRemoteMedia("https://cdn.example.test/a.bin", {
    fetchImpl: (async () =>
      new Response(
        new ReadableStream<Uint8Array>({
          pull(controller) {
            const next = chunks.shift();
            if (next) controller.enqueue(new Uint8Array(next));
            else controller.close();
          },
        })
      )) as typeof fetch,
    guard: "public-only",
    lookup,
    maxBytes: 64,
    resolveMaxBytes: (head: Buffer) => {
      heads.push(head.byteLength);
      return 64;
    },
  });
  assert.equal(result.buffer.toString(), "abcdefghijklmnop");
  assert.deepEqual(heads, [12]);
});

test("a body shorter than the head still gets its limit decided, on the whole body", async () => {
  const heads: string[] = [];
  const result = await fetchRemoteMedia("https://cdn.example.test/tiny.txt", {
    fetchImpl: (async () => new Response(Buffer.from("tiny"))) as typeof fetch,
    guard: "public-only",
    lookup,
    maxBytes: 64,
    resolveMaxBytes: (head: Buffer) => {
      heads.push(head.toString());
      return 64;
    },
  });
  assert.equal(result.buffer.toString(), "tiny");
  assert.deepEqual(heads, ["tiny"]);
});

test("the decided limit can lower maxBytes but never raise it", async () => {
  const body = () => (async () => new Response(Buffer.alloc(20))) as typeof fetch;
  const options = { guard: "public-only" as const, lookup, maxBytes: 16 };
  await assert.rejects(
    fetchRemoteMedia("https://cdn.example.test/a.bin", {
      ...options,
      fetchImpl: body(),
      resolveMaxBytes: () => 1_000_000,
    }),
    /exceeds 16 byte limit/
  );
  await assert.rejects(
    fetchRemoteMedia("https://cdn.example.test/a.bin", {
      ...options,
      maxBytes: 64,
      fetchImpl: body(),
      resolveMaxBytes: () => 8,
    }),
    /exceeds 8 byte limit/
  );
});

test("without resolveMaxBytes the download limit is maxBytes, as before", async () => {
  const fetchBody = (bytes: number, headers: Record<string, string> = {}) =>
    (async () => new Response(Buffer.alloc(bytes), { headers })) as typeof fetch;
  const options = { guard: "public-only" as const, lookup, maxBytes: 16 };
  const exact = await fetchRemoteMedia("https://cdn.example.test/a.bin", {
    ...options,
    fetchImpl: fetchBody(16),
  });
  assert.equal(exact.buffer.length, 16);
  await assert.rejects(
    fetchRemoteMedia("https://cdn.example.test/a.bin", { ...options, fetchImpl: fetchBody(17) }),
    /exceeds 16 byte limit/
  );
  const served = serve(Buffer.alloc(4), 17, { "content-length": "17" });
  await assert.rejects(
    fetchRemoteMedia("https://cdn.example.test/a.bin", { ...options, fetchImpl: served.fetchImpl }),
    /exceeds 16 byte limit/
  );
  assert.equal(served.pulled(), 0);
});

test("ChatGPT Web passes its image and file limits to the fetcher before downloading", async () => {
  const limits: unknown[] = [];
  await resolveChatGptWebAttachments(
    [
      { kind: "image", ref: "https://cdn.example.test/a.png", name: "a.png" },
      { kind: "file", ref: "https://cdn.example.test/b.pdf", name: "b.pdf" },
    ],
    {
      fetchRemoteMedia: (async (url: string, options: Record<string, unknown>) => {
        limits.push(options.maxBytes);
        const isImage = url.endsWith(".png");
        return {
          buffer: isImage ? PNG_1X1 : PDF_HEAD,
          contentType: isImage ? "image/png" : "application/pdf",
          url,
        };
      }) as never,
    }
  );
  assert.deepEqual(limits, [MAX_CHATGPT_WEB_IMAGE_BYTES, MAX_CHATGPT_WEB_FILE_BYTES]);
});

test("ChatGPT Web cuts a file URL body at its file limit while it streams", async () => {
  const served = serve(PDF_HEAD, MAX_CHATGPT_WEB_FILE_BYTES + 10 * MiB);
  await assert.rejects(
    resolveChatGptWebAttachments(
      [{ kind: "file", ref: "https://cdn.example.test/b.pdf", name: "b.pdf" }],
      { fetchRemoteMedia: viaFetcher(served) }
    ),
    (error: unknown) =>
      error instanceof ChatGptWebAttachmentError && /too large/i.test(error.message)
  );
  assert.ok(
    served.pulled() <= MAX_CHATGPT_WEB_FILE_BYTES + 2 * MiB,
    `pulled ${served.pulled()} bytes`
  );
});
