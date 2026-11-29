/**
 * Higgsfield image handler: Key auth header + submit/poll request shape.
 */

import assert from "node:assert/strict";
import dns from "node:dns";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-higgsfield-image-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const {
  buildHiggsfieldImagePayload,
  handleHiggsfieldImageGeneration,
  normalizeHiggsfieldApiKey,
  resolveHiggsfieldAspectRatio,
} = await import("../../open-sse/handlers/imageGeneration/providers/higgsfield.ts");

const BASE_URL = "https://api.higgsfield.ai";
const STATUS_URL = "https://api.higgsfield.ai/requests";
const CDN = "https://cdn.higgsfield.ai/out.png";

const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setPinnedFetchTestOverride } = await import("../../src/shared/network/remoteImageFetch.ts");

const originalFetch = globalThis.fetch;
const originalLookup = dns.promises.lookup;
(dns.promises as { lookup: unknown }).lookup = (async () => [
  { address: "93.184.216.34", family: 4 },
]) as typeof dns.promises.lookup;
setPinnedFetchTestOverride(((input: string | URL | Request, init?: RequestInit) =>
  globalThis.fetch(input, init)) as typeof fetch);

test.after(async () => {
  globalThis.fetch = originalFetch;
  (dns.promises as { lookup: unknown }).lookup = originalLookup;
  setPinnedFetchTestOverride(undefined);
  await waitForCallLogSaves(1_000);
  resetDbInstance();
  rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("normalizeHiggsfieldApiKey strips Bearer/Key prefixes", () => {
  assert.equal(normalizeHiggsfieldApiKey("Key id:secret"), "id:secret");
  assert.equal(normalizeHiggsfieldApiKey("Bearer id:secret"), "id:secret");
  assert.equal(normalizeHiggsfieldApiKey("id:secret"), "id:secret");
});

test("resolveHiggsfieldAspectRatio maps size and aspect_ratio", () => {
  assert.equal(resolveHiggsfieldAspectRatio({ aspect_ratio: "16:9" }), "16:9");
  assert.equal(resolveHiggsfieldAspectRatio({ size: "1024x1024" }), "1:1");
  assert.equal(resolveHiggsfieldAspectRatio({ size: "1792x1024" }), "16:9");
  assert.equal(resolveHiggsfieldAspectRatio({}), "4:3");
});

test("buildHiggsfieldImagePayload soul vs seedream shapes", () => {
  const soul = buildHiggsfieldImagePayload("higgsfield-ai/soul/standard", {
    prompt: "a lighthouse",
    size: "1024x1024",
  });
  assert.deepEqual(soul, {
    prompt: "a lighthouse",
    aspect_ratio: "1:1",
    resolution: "720p",
    num_images: 1,
  });

  const i2i = buildHiggsfieldImagePayload("higgsfield-ai/soul/v2/image-to-image", {
    prompt: "restyle",
    image_url: "https://example.com/a.png",
    quality: "hd",
  });
  assert.equal(i2i.image_url, "https://example.com/a.png");
  assert.equal(i2i.resolution, "1080p");
  assert.equal(i2i.num_images, undefined);

  const seedream = buildHiggsfieldImagePayload("bytedance/seedream/v5.0/pro/text-to-image", {
    prompt: "city",
    aspect_ratio: "9:16",
  });
  assert.deepEqual(seedream, {
    prompt: "city",
    aspect_ratio: "9:16",
    resolution: "2K",
  });
});

test("handleHiggsfieldImageGeneration sends Key auth and polls status", async () => {
  const calls: Array<{ url: string; method: string; auth: string | null; body: unknown }> = [];

  globalThis.fetch = (async (url: unknown, options?: RequestInit) => {
    const href = String(url);
    const headers = new Headers(options?.headers);
    const auth = headers.get("Authorization");
    const method = options?.method || "GET";
    let body: unknown = null;
    if (options?.body) body = JSON.parse(String(options.body));
    calls.push({ url: href, method, auth, body });

    if (href === `${BASE_URL}/higgsfield-ai/soul/standard` && method === "POST") {
      assert.equal(auth, "Key keyid:keysecret");
      assert.deepEqual(body, {
        prompt: "a red apple",
        aspect_ratio: "1:1",
        resolution: "720p",
        num_images: 1,
      });
      return json({
        request_id: "req-1",
        status: "queued",
        status_url: `${STATUS_URL}/req-1/status`,
      });
    }
    if (href === `${STATUS_URL}/req-1/status`) {
      assert.equal(auth, "Key keyid:keysecret");
      return json({
        request_id: "req-1",
        status: "completed",
        images: [{ url: CDN }],
      });
    }
    if (href === CDN) return new Response(new Uint8Array([1, 2, 3, 4]));
    throw new Error(`unexpected fetch ${href}`);
  }) as typeof fetch;

  const result = await handleHiggsfieldImageGeneration({
    model: "higgsfield-ai/soul/standard",
    provider: "higgsfield",
    providerConfig: { baseUrl: BASE_URL, statusUrl: STATUS_URL },
    body: { prompt: "a red apple", size: "1024x1024" },
    credentials: { apiKey: "Key keyid:keysecret" },
    log: null,
    pollIntervalMs: 0,
  });

  assert.equal(result.success, true);
  assert.equal(result.data?.data?.[0]?.b64_json, Buffer.from([1, 2, 3, 4]).toString("base64"));
  assert.equal(calls[0]?.method, "POST");
  assert.equal(calls[0]?.auth, "Key keyid:keysecret");
  assert.equal(calls[1]?.url, `${STATUS_URL}/req-1/status`);
});
