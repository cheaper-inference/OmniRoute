/**
 * tests/unit/radar-sync-conditional-requests.test.ts
 *
 * The Radar feed is verified over its exact bytes, so a sync always needs a body.
 * The static feed host sits behind a CDN that answers 304 to a request carrying
 * `If-Modified-Since` or `If-None-Match`, whatever its routes say. Only a client
 * that sends such a header gets that answer, so the guarantee lives here: the
 * client never sends one, with or without a cached feed, and it never takes a 304
 * for a feed.
 */

import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
process.env.RADAR_FEED_PUBKEY = publicKey
  .export({ type: "spki", format: "der" })
  .toString("base64");

const FIXTURE_BYTES = fs.readFileSync(
  path.resolve(import.meta.dirname!, "../fixtures/radar-feed-canonical.json")
);
const FIXTURE_STRING = FIXTURE_BYTES.toString("utf-8");
const SIGNATURE = crypto.sign(null, FIXTURE_BYTES, privateKey).toString("base64");

const syncMod = await import("../../src/lib/radar/sync.ts");

const CONDITIONAL_HEADERS = [
  "if-none-match",
  "if-modified-since",
  "if-match",
  "if-unmodified-since",
  "if-range",
];

interface SeenRequest {
  url: string;
  init: RequestInit | undefined;
}

function response(body: Buffer, headers: Record<string, string>, status: number): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: new Map(Object.entries(headers)),
    arrayBuffer: () =>
      Promise.resolve(body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength)),
  } as unknown as Response;
}

function recordingFetch(seen: SeenRequest[], reply: () => Response): typeof globalThis.fetch {
  return ((input: RequestInfo | URL, init?: RequestInit) => {
    if (new URL(String(input)).pathname === "/health") {
      return Promise.resolve(new Response(null, { status: 404 }));
    }
    seen.push({ url: String(input), init });
    return Promise.resolve(reply());
  }) as unknown as typeof globalThis.fetch;
}

function assertUnconditional({ url, init }: SeenRequest): void {
  assert.match(url, /\/v1\/catalog\/latest$/);
  assert.equal(init?.method ?? "GET", "GET");
  const headers = new Headers(init?.headers);
  for (const name of CONDITIONAL_HEADERS) {
    assert.equal(headers.has(name), false, `the feed request must not send ${name}`);
  }
  // A cache mode that revalidates would let the runtime add a validator on its own.
  assert.ok(
    init?.cache === undefined || init.cache === "no-store",
    "the feed request must not ask the runtime to revalidate a cached response"
  );
}

const signedFeed = () => response(FIXTURE_BYTES, { "x-omniroute-feed-signature": SIGNATURE }, 200);
const cachedFeed = (version: string) => ({
  version,
  tier: "community" as const,
  payload: FIXTURE_STRING,
  signature: "old-sig",
});

test("syncRadar: the first feed request carries no conditional header", async () => {
  for (const supporterKey of [null, "supporter-key"]) {
    const seen: SeenRequest[] = [];
    const result = await syncMod.syncRadar({
      getFlag: () => true,
      getSettings: () => ({ optIn: true, supporterKey }),
      getCache: () => null,
      setCache: () => {},
      fetch: recordingFetch(seen, signedFeed),
    });

    assert.equal(result.status, "updated");
    assert.equal(seen.length, 1);
    assertUnconditional(seen[0]);
    // Radar is free for everyone: a key stored by an older version is never sent.
    assert.equal(new Headers(seen[0].init?.headers).get("authorization"), null);
  }
});

test("syncRadar: a cached feed adds no conditional header to the next request", async () => {
  for (const [version, status] of [
    ["2026.08.01.1", "stale"],
    ["2026.07.01.1", "updated"],
  ] as const) {
    const seen: SeenRequest[] = [];
    const result = await syncMod.syncRadar({
      getFlag: () => true,
      getSettings: () => ({ optIn: true, supporterKey: null }),
      getCache: () => cachedFeed(version),
      setCache: () => {},
      touchCache: () => {},
      fetch: recordingFetch(seen, signedFeed),
    });

    assert.equal(result.status, status);
    assert.equal(seen.length, 1);
    assertUnconditional(seen[0]);
  }
});

test("syncRadar: a 304 is never taken for a feed and leaves the cache alone", async () => {
  const seen: SeenRequest[] = [];
  let cacheChanged = false;
  const result = await syncMod.syncRadar({
    getFlag: () => true,
    getSettings: () => ({ optIn: true, supporterKey: null }),
    getCache: () => cachedFeed("2026.08.01.1"),
    setCache: () => {
      cacheChanged = true;
    },
    touchCache: () => {
      cacheChanged = true;
    },
    fetch: recordingFetch(seen, () => response(Buffer.alloc(0), {}, 304)),
  });

  assert.equal(result.status, "error");
  if (result.status === "error") assert.match(result.reason, /304/);
  assert.equal(cacheChanged, false, "a 304 must neither replace nor renew the cached feed");
  assertUnconditional(seen[0]);
});
