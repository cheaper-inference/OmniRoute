import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "grok-tls-first-byte-"));
const { tlsFetchGrok } = await import("../../open-sse/services/grokTlsClient.ts");

// grokTlsClient loads the real wreq-js module; patch its transport calls so no network is used.
const wreq = createRequire(import.meta.url)("wreq-js") as Record<string, unknown>;
const original = { fetch: wreq.fetch, createTransport: wreq.createTransport };
test.after(() => {
  Object.assign(wreq, original);
  fs.rmSync(process.env.DATA_DIR as string, { recursive: true, force: true });
});

const encoder = new TextEncoder();

// Headers at once, first body chunk after `delayMs`, then the end of the body.
function useSlowFirstChunk(delayMs: number) {
  wreq.createTransport = async () => ({ async close() {} });
  wreq.fetch = async () => {
    let sent = false;
    return new Response(
      new ReadableStream<Uint8Array>({
        async pull(controller) {
          if (sent) return controller.close();
          sent = true;
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          controller.enqueue(encoder.encode('{"result":{"response":{"token":"hi"}}}\n'));
        },
      }),
      { status: 200, headers: { "content-type": "application/x-ndjson" } }
    );
  };
}

const url = "https://grok.com/rest/app-chat/conversations/new";

test(
  "Grok stream: a first chunk that arrives after 5 s is still streamed",
  { timeout: 30_000 },
  async () => {
    useSlowFirstChunk(6000);
    const result = await tlsFetchGrok(url, {
      method: "POST",
      stream: true,
      timeoutMs: 30_000,
      streamEofSymbol: "[DONE]",
    });
    assert.ok(result.body !== null, `buffered fallback instead of a stream: text=${result.text}`);
    const text = await new Response(result.body).text();
    assert.match(text, /"token":"hi"/);
  }
);

test("Grok stream: a first chunk that arrives at once is streamed", async () => {
  useSlowFirstChunk(0);
  const result = await tlsFetchGrok(url, {
    method: "POST",
    stream: true,
    timeoutMs: 30_000,
    streamEofSymbol: "[DONE]",
  });
  assert.ok(result.body !== null);
});
