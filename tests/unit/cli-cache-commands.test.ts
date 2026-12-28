/** `omniroute cache` against the real /api/cache routes on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-cache-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "cli-cache-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const semanticCache = await import("../../src/lib/semanticCache.ts");
const cacheRoute = await import("../../src/app/api/cache/route.ts");
const statsRoute = await import("../../src/app/api/cache/stats/route.ts");
const { runCacheClearCommand, runCacheStatusCommand } =
  await import("../../bin/cli/commands/cache.mjs");

const HANDLERS: Record<string, (request: NextRequest) => Promise<Response>> = {
  "GET /api/cache": cacheRoute.GET,
  "DELETE /api/cache": cacheRoute.DELETE,
  "GET /api/cache/stats": statsRoute.GET,
  "DELETE /api/cache/stats": statsRoute.DELETE,
};

const originalFetch = globalThis.fetch;
const { key: managementKey } = await apiKeys.createApiKey("management", "test-machine", ["manage"]);

globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const method = init.method ?? "GET";
  const { pathname } = new URL(url);
  if (pathname.includes("health")) return Response.json({ status: "ok" });
  const handler = HANDLERS[`${method} ${pathname}`];
  if (!handler) return new Response(null, { status: 404 });
  const headers = { authorization: `Bearer ${managementKey}` };
  return handler(new NextRequest(url, { method, headers }));
}) as typeof fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function printed(run: () => Promise<number>) {
  const lines: string[] = [];
  const { log, error } = console;
  console.log = console.error = (line: string) => lines.push(line);
  try {
    return { exitCode: await run(), text: lines.join("\n") };
  } finally {
    Object.assign(console, { log, error });
  }
}

test("cache clear empties the cache in memory and in the database", async () => {
  semanticCache.setCachedResponse("sig-clear", "openai/gpt-4o", { id: "x" }, 10);
  assert.equal(semanticCache.getCacheStats().dbEntries, 1);

  const { exitCode, text } = await printed(() => runCacheClearCommand({ yes: true }));
  assert.equal(exitCode, 0, text);
  assert.equal(semanticCache.getCacheStats().dbEntries, 0);
  assert.equal(semanticCache.getCacheStats().memoryEntries, 0);
});

test("cache status prints the hits and misses that the server counted", async () => {
  semanticCache.setCachedResponse("sig-status", "openai/gpt-4o", { id: "x" }, 10);
  for (const signature of ["sig-status", "sig-status", "sig-status", "sig-missing"]) {
    semanticCache.getCachedResponse(signature);
  }

  const { exitCode, text } = await printed(() => runCacheStatusCommand({}));
  assert.equal(exitCode, 0);
  assert.match(text, /Hits:\s+3/);
  assert.match(text, /Misses:\s+1/);
  assert.match(text, /Hit rate:\s+75\.0%/);
  assert.match(text, /Entries:\s+1/);
});
