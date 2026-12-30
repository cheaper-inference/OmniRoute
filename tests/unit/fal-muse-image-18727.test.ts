/**
 * #18727: Meta Muse Image lives at the fal root namespace
 * (`https://fal.run/meta/muse-image/text-to-image`), not under `fal-ai/`. The image
 * registry lists it, and both endpoint resolvers send it there verbatim.
 */
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-fal-muse-"));

const originalDnsLookup = dns.promises.lookup;
(dns.promises as { lookup: unknown }).lookup = (async (
  _hostname: string,
  options?: { all?: boolean }
) => {
  const record = { address: "203.0.113.1", family: 4 };
  return options?.all ? [record] : record;
}) as typeof dns.promises.lookup;
process.on("exit", () => {
  (dns.promises as { lookup: unknown }).lookup = originalDnsLookup;
});

const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { setPinnedFetchTestOverride } = await import("../../src/shared/network/remoteImageFetch.ts");
const { falSelectionEndpoint } = await import("../../open-sse/config/falEndpoint.ts");
const { getAllImageModels } = await import("../../open-sse/config/imageRegistry.ts");

const MUSE = "meta/muse-image/text-to-image";

test("a Muse Image generation posts to fal's root meta namespace with the mapped body", async () => {
  const originalFetch = globalThis.fetch;
  const posted: { url: string; body: Record<string, unknown> }[] = [];
  const mockFetch: typeof fetch = async (url, init) => {
    const target = String(url);
    if (init?.method === "POST") {
      posted.push({ url: target, body: JSON.parse(String(init.body)) });
      return Response.json({ images: [{ url: "https://cdn.example.com/muse.png" }] });
    }
    if (target === "https://cdn.example.com/muse.png") {
      return new Response(new Uint8Array([8, 9, 10]), { headers: { "content-type": "image/png" } });
    }
    throw new Error("Unexpected URL: " + target);
  };
  globalThis.fetch = mockFetch;
  setPinnedFetchTestOverride(mockFetch);
  try {
    const result = await handleImageGeneration({
      body: { model: "fal-ai/" + MUSE, prompt: "a lighthouse", size: "1792x1024", n: 2 },
      credentials: { apiKey: "fal-test-key" },
      log: null,
    });
    assert.equal(result.success, true);
    assert.equal(posted.length, 1);
    assert.equal(posted[0].url, "https://fal.run/" + MUSE);
    assert.equal(posted[0].body.aspect_ratio, "16:9");
    assert.equal(posted[0].body.num_images, 2);
  } finally {
    globalThis.fetch = originalFetch;
    setPinnedFetchTestOverride(undefined);
  }
});

test("the native fal path also resolves the meta owner verbatim, and fal-ai apps keep their prefix", () => {
  assert.equal(falSelectionEndpoint(MUSE), MUSE);
  assert.equal(falSelectionEndpoint("flux-2-pro"), "fal-ai/flux-2-pro");
  assert.equal(falSelectionEndpoint("nano-banana-pro"), "fal-ai/nano-banana-pro");
  assert.equal(
    falSelectionEndpoint("bytedance/seedream/v4.5/text-to-image"),
    "fal-ai/bytedance/seedream/v4.5/text-to-image"
  );
});

test("the image catalog lists Meta Muse Image under fal-ai", () => {
  const ids = getAllImageModels().map((entry) => entry.id);
  assert.ok(ids.includes("fal-ai/" + MUSE), "fal-ai/" + MUSE + " is discoverable");
});
