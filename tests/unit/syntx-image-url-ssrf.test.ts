import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";

import { setPinnedFetchTestOverride } from "../../open-sse/utils/remoteMediaFetch.ts";

const mod = await import("../../open-sse/executors/syntx.ts");
const sessions = await import("../../open-sse/services/syntxSessions.ts");

// A chat `image_url` is caller input. The SYNTX executor downloads it and uploads the bytes to
// SYNTX as an attachment, so it must refuse loopback/private targets, including a public URL
// that redirects to one, and must not buffer an unbounded body.

const SECRET = "INTERNAL-ONLY-SECRET-7f3a";
const REDIRECTOR = "203.0.113.20";
const PUBLIC_IMAGE = "203.0.113.21";
const OVERSIZED_IMAGE = "203.0.113.22";
const HTTP_DOWNGRADER = "203.0.113.23";
const UPLOADED_URL = "https://r2.syntx.ai/user/uploaded/x.png";

let internalServer: http.Server;
let internalPort = 0;
let internalHits = 0;
let uploads: string[] = [];
let generateBody: Record<string, unknown> | null = null;
let originalFetch: typeof fetch = globalThis.fetch;

function fakeJwt(): string {
  const payload = { sub: "1", exp: Math.floor(Date.now() / 1000) + 3600 };
  return `eyJhbGciOiJub25lIn0.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.x`;
}

function bodyText(body: unknown): string {
  if (typeof body === "string") return body;
  if (Buffer.isBuffer(body) || body instanceof Uint8Array)
    return Buffer.from(body).toString("latin1");
  return String(body ?? "");
}

function syntxRoute(url: URL, init: RequestInit): Response | undefined {
  if (url.hostname !== "api.syntx.ai" && url.hostname !== "sse.syntx.ai") return undefined;
  if (url.pathname === "/api/v1/chats" && init.method === "POST") {
    return Response.json({ uuid: "ssrf-chat" });
  }
  if (url.pathname === "/api/v1/chats/upload-files") {
    uploads.push(bodyText(init.body));
    return Response.json({ files: [{ url: UPLOADED_URL, status: "success" }] });
  }
  if (url.pathname.includes("/api/v1/llm/generate")) {
    generateBody = JSON.parse(String(init.body || "{}")) as Record<string, unknown>;
    return Response.json({
      job_id: "job-ssrf",
      stream_url: "https://sse.syntx.ai/stream/job-ssrf",
    });
  }
  if (url.pathname.startsWith("/stream/")) {
    return new Response('data: {"type":"content","content":"ok"}\n\ndata: [DONE]\n\n');
  }
  if (url.pathname.includes("/api/v1/llm/models")) return Response.json({ models: [] });
  return new Response(`unexpected ${url}`, { status: 500 });
}

// Stands in for both the global fetch and the DNS-pinned fetch. Real fetch follows redirects
// unless told otherwise, so the redirector does too.
async function mockFetch(input: string | URL | Request, init: RequestInit = {}): Promise<Response> {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.hostname === "127.0.0.1" && url.port === String(internalPort)) {
    return originalFetch(`http://127.0.0.1:${internalPort}${url.pathname}`);
  }
  if (url.hostname === REDIRECTOR) {
    const location = `http://127.0.0.1:${internalPort}/latest/meta-data`;
    if (init.redirect === "manual") {
      return new Response(null, { status: 302, headers: { location } });
    }
    return mockFetch(location, init);
  }
  if (url.hostname === HTTP_DOWNGRADER) {
    const location = `http://${PUBLIC_IMAGE}/cat.png`;
    if (init.redirect === "manual") {
      return new Response(null, { status: 302, headers: { location } });
    }
    return mockFetch(location, init);
  }
  if (url.hostname === PUBLIC_IMAGE) {
    return new Response("public-png-bytes", { headers: { "content-type": "image/png" } });
  }
  if (url.hostname === OVERSIZED_IMAGE) {
    return new Response("x", {
      headers: { "content-type": "image/png", "content-length": String(64 * 1024 * 1024) },
    });
  }
  return syntxRoute(url, init) ?? new Response(`unexpected ${url}`, { status: 500 });
}

async function chatWithImage(imageUrl: string) {
  sessions.__resetSyntxSessionsForTests();
  uploads = [];
  generateBody = null;
  const result = await new mod.SyntxExecutor().execute({
    model: "gpt-5-nano-2025-08-07",
    body: {
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "describe" },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
    },
    stream: false,
    credentials: { apiKey: fakeJwt() },
    signal: null,
  });
  assert.equal(result.response.status, 200);
  return (generateBody?.files as Array<{ object_url: string }> | undefined) ?? [];
}

describe("SYNTX chat image_url download", () => {
  before(async () => {
    internalServer = http.createServer((_req, res) => {
      internalHits++;
      res.end(SECRET);
    });
    await new Promise<void>((resolve) => internalServer.listen(0, "127.0.0.1", resolve));
    internalPort = (internalServer.address() as AddressInfo).port;
    originalFetch = globalThis.fetch;
    globalThis.fetch = mockFetch as typeof fetch;
    setPinnedFetchTestOverride(mockFetch as typeof fetch);
  });

  after(async () => {
    setPinnedFetchTestOverride(undefined);
    globalThis.fetch = originalFetch;
    await new Promise<void>((resolve) => internalServer.close(() => resolve()));
  });

  it("refuses a loopback image_url", async () => {
    internalHits = 0;
    const files = await chatWithImage(`https://127.0.0.1:${internalPort}/latest/meta-data`);
    assert.equal(internalHits, 0);
    assert.equal(files.length, 0);
    assert.ok(!uploads.some((body) => body.includes(SECRET)));
  });

  it("refuses a public image_url that redirects to loopback", async () => {
    internalHits = 0;
    const files = await chatWithImage(`https://${REDIRECTOR}/cat.png`);
    assert.equal(internalHits, 0);
    assert.equal(files.length, 0);
    assert.ok(!uploads.some((body) => body.includes(SECRET)));
  });

  it("refuses a redirect to a plain-http public URL", async () => {
    const files = await chatWithImage(`https://${HTTP_DOWNGRADER}/cat.png`);
    assert.equal(files.length, 0);
    assert.equal(uploads.length, 0);
  });

  it("refuses an image over the size cap", async () => {
    const files = await chatWithImage(`https://${OVERSIZED_IMAGE}/big.png`);
    assert.equal(files.length, 0);
    assert.equal(uploads.length, 0);
  });

  it("still uploads a public image", async () => {
    const files = await chatWithImage(`https://${PUBLIC_IMAGE}/cat.png`);
    assert.deepEqual(
      files.map((f) => f.object_url),
      [UPLOADED_URL]
    );
    assert.ok(uploads[0].includes("public-png-bytes"));
  });
});
