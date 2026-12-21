// Remote Cursor/zai-web images: every hop connects only to the addresses that were checked for
// that hop. A factory seam stands in for the pinned connection (a real one would open a socket),
// and globalThis.fetch is replaced by a function that fails the test if a direct request uses it.
import { test } from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";

import {
  CursorImageError,
  resolveCursorImages,
  setCursorImagePinnedFetchFactoryForTest,
} from "../../open-sse/utils/cursorImages";

type Addresses = Array<{ address: string; family: number }>;

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);

const ANSWERS: Record<string, Addresses> = {
  "img.public.example": [
    { address: "93.184.216.34", family: 4 },
    { address: "2606:2800:220:1:248:1893:25c8:1946", family: 6 },
  ],
  "cdn.public.example": [{ address: "151.101.1.69", family: 4 }],
  "internal.public.example": [{ address: "169.254.169.254", family: 4 }],
  "mixed.public.example": [
    { address: "93.184.216.34", family: 4 },
    { address: "10.0.0.7", family: 4 },
  ],
};

function pngResponse(): Response {
  return new Response(new Uint8Array(TINY_PNG), {
    status: 200,
    headers: { "content-type": "image/png" },
  });
}

function withDirectFetchForbidden(t: { after: (fn: () => void) => void }) {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("a direct image request must not use the global fetch");
  };
  t.after(() => {
    globalThis.fetch = realFetch;
    setCursorImagePinnedFetchFactoryForTest();
  });
}

function mockLookup(t: { mock: { method: typeof test.mock.method } }) {
  t.mock.method(dns.promises, "lookup", async (host: string) => {
    const answer = ANSWERS[host];
    if (!answer) throw new Error(`unexpected lookup for ${host}`);
    return answer;
  });
}

test("a remote image is read over a connection pinned to every checked address", async (t) => {
  mockLookup(t);
  withDirectFetchForbidden(t);
  const pinned: Addresses[] = [];
  setCursorImagePinnedFetchFactoryForTest((addresses) => {
    pinned.push(addresses);
    return async () => pngResponse();
  });

  const out = await resolveCursorImages(["https://img.public.example/a.png"]);

  assert.equal(out.length, 1);
  assert.deepEqual(pinned, [ANSWERS["img.public.example"]]);
});

test("each redirect hop gets its own checked, pinned connection", async (t) => {
  mockLookup(t);
  withDirectFetchForbidden(t);
  const pinned: Addresses[] = [];
  setCursorImagePinnedFetchFactoryForTest((addresses) => {
    pinned.push(addresses);
    return async () =>
      pinned.length === 1
        ? new Response(null, {
            status: 302,
            headers: { location: "https://cdn.public.example/b.png" },
          })
        : pngResponse();
  });

  const out = await resolveCursorImages(["https://img.public.example/a.png"]);

  assert.equal(out.length, 1);
  assert.deepEqual(pinned, [ANSWERS["img.public.example"], ANSWERS["cdn.public.example"]]);
});

test("a host with any private answer is refused before a connection opens", async (t) => {
  mockLookup(t);
  withDirectFetchForbidden(t);
  let opened = 0;
  setCursorImagePinnedFetchFactoryForTest(() => {
    opened++;
    return async () => pngResponse();
  });

  await assert.rejects(
    () => resolveCursorImages(["https://mixed.public.example/a.png"]),
    (e) => e instanceof CursorImageError && /blocked address/i.test((e as Error).message)
  );
  assert.equal(opened, 0);
});

test("a redirect to a host that resolves privately is refused before the second connection", async (t) => {
  mockLookup(t);
  withDirectFetchForbidden(t);
  const pinned: Addresses[] = [];
  setCursorImagePinnedFetchFactoryForTest((addresses) => {
    pinned.push(addresses);
    return async () =>
      new Response(null, {
        status: 302,
        headers: { location: "https://internal.public.example/latest/meta-data/" },
      });
  });

  await assert.rejects(
    () => resolveCursorImages(["https://img.public.example/a.png"]),
    (e) => e instanceof CursorImageError && /blocked address/i.test((e as Error).message)
  );
  assert.deepEqual(pinned, [ANSWERS["img.public.example"]]);
});

test("a request through a configured proxy keeps the global fetch", async (t) => {
  mockLookup(t);
  const saved = {
    HTTPS_PROXY: process.env.HTTPS_PROXY,
    https_proxy: process.env.https_proxy,
    NO_PROXY: process.env.NO_PROXY,
    no_proxy: process.env.no_proxy,
  };
  process.env.HTTPS_PROXY = "http://proxy.public.example:3128";
  delete process.env.https_proxy;
  delete process.env.NO_PROXY;
  delete process.env.no_proxy;
  const realFetch = globalThis.fetch;
  let globalCalls = 0;
  globalThis.fetch = async () => {
    globalCalls++;
    return pngResponse();
  };
  setCursorImagePinnedFetchFactoryForTest(() => {
    throw new Error("a proxied request must not open a pinned connection");
  });
  t.after(() => {
    globalThis.fetch = realFetch;
    setCursorImagePinnedFetchFactoryForTest();
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  const out = await resolveCursorImages(["https://img.public.example/a.png"]);

  assert.equal(out.length, 1);
  assert.equal(globalCalls, 1);
});
