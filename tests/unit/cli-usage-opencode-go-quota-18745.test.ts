import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { NextRequest } from "next/server";

const cli = fileURLToPath(new URL("../../bin/omniroute.mjs", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "omniroute-cli-quota-18745-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = "fixture-usage-quota";
const core = await import("../../src/lib/db/core.ts");
const providerDb = await import("../../src/lib/db/providers.ts");
const limitDb = await import("../../src/lib/db/providerLimits.ts");
const keyDb = await import("../../src/lib/db/apiKeys.ts");
const settings = await import("../../src/lib/db/settings.ts");
const limiter = await import("../../open-sse/services/rateLimitManager.ts");
const quotaRoute = await import("../../src/app/api/usage/quota/route.ts");
const cacheRoute = await import("../../src/app/api/usage/provider-limits/route.ts");
const { runAuthzPipeline } = await import("../../src/server/authz/pipeline.ts");
const paths = {
  quota: "/api/usage/quota",
  cache: "/api/usage/provider-limits",
};

test.after(async () => {
  await limiter.__resetRateLimitManagerForTests();
  core.resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("usage quota shows cached OpenCode Go subscription windows without replacing rate limits", async (t) => {
  await settings.updateSettings({ requireLogin: true });
  const manager = await keyDb.createApiKey("fixture quota operator", "quota-test-host");
  await keyDb.updateApiKeyPermissions(manager.id, { scopes: ["manage"] });
  const inference = await keyDb.createApiKey("fixture quota inference", "quota-test-host");
  const go = (name: string, isActive = true) =>
    providerDb.createProviderConnection({
      provider: "opencode-go",
      authType: "apikey",
      name,
      isActive,
    });
  const [uncached, exhausted, disabled] = await Promise.all([
    go("no cached quota"),
    go("monthly exhausted"),
    go("disabled", false),
  ]);
  const other = await providerDb.createProviderConnection({
    provider: "anthropic",
    authType: "apikey",
    name: "other provider",
  });
  assert.ok(exhausted && uncached && disabled && other);
  limiter.enableRateLimitProtection(exhausted.id);
  limiter.updateFromHeaders(
    "opencode-go",
    exhausted.id,
    new Headers({
      "x-ratelimit-limit-requests": "100",
      "x-ratelimit-remaining-requests": "25",
    }),
    200
  );
  const future = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const expired = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const seed = (id: string, quotas: Record<string, unknown>) =>
    limitDb.setProviderLimitsCache(id, {
      fetchedAt: new Date().toISOString(),
      quotas,
      plan: "fixture",
      message: null,
    });
  seed(exhausted.id, {
    session: { remainingPercentage: (1 - 0.37126) * 100, resetAt: future, unlimited: false },
    weekly: { remainingPercentage: 0, resetAt: expired, unlimited: false },
    mcp_monthly: {
      remainingPercentage: 0,
      used: 60,
      total: 60,
      currency: "USD",
      resetAt: future,
      unlimited: false,
    },
    vendor_internal: { remainingPercentage: 10, resetAt: future, unlimited: false },
  });
  seed(disabled.id, {
    session: { remainingPercentage: 12, resetAt: future, unlimited: false },
  });
  seed(other.id, {
    mcp_monthly: { remainingPercentage: 19, resetAt: future, unlimited: false },
  });

  const requests: Array<{ method: string; path: string; filter: string | null }> = [];
  let cacheStatus = 200;
  let delayCacheBody = false;
  let slowCacheHeadersAt: number | undefined;
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      const request = new NextRequest(url, {
        method: req.method,
        headers: new Headers(req.headers as Record<string, string>),
      });
      requests.push({
        method: request.method,
        path: url.pathname,
        filter: url.searchParams.get("provider"),
      });
      const auth = await runAuthzPipeline(request, { enforce: true });
      let response: Response;
      if (auth.headers.get("x-middleware-next") !== "1") response = auth;
      else if (url.pathname === paths.quota) response = await quotaRoute.GET(request);
      else if (url.pathname === paths.cache) {
        response =
          cacheStatus === 200
            ? await cacheRoute.GET()
            : new Response(null, { status: cacheStatus });
      } else response = new Response(null, { status: 404 });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      const body = await response.text();
      if (url.pathname === paths.cache && response.ok && delayCacheBody) {
        slowCacheHeadersAt = performance.now();
        res.flushHeaders();
        const timer = setTimeout(() => res.end(body), 8_000);
        res.once("close", () => clearTimeout(timer));
      } else {
        res.end(body);
      }
    } catch (error) {
      res.writeHead(500).end(String(error));
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(
    () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      })
  );
  const baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const cliHome = join(dir, "cli-home");
  mkdirSync(cliHome);
  const run = (provider: string, output = "json") =>
    promisify(execFile)(
      process.execPath,
      [cli, "usage", "quota", "--provider", provider, "--output", output],
      {
        cwd: dir,
        timeout: 15_000,
        env: {
          PATH: process.env.PATH,
          SystemRoot: process.env.SystemRoot,
          HOME: cliHome,
          USERPROFILE: cliHome,
          DATA_DIR: cliHome,
          NODE_OPTIONS: process.env.NODE_OPTIONS,
          CI: "1",
          OMNIROUTE_LANG: "en",
          STORAGE_ENCRYPTION_KEY: Buffer.alloc(32, 1).toString("hex"),
          OMNIROUTE_BASE_URL: baseUrl,
          OMNIROUTE_API_KEY: manager.key,
          OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV: "1",
          OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
          OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
        },
      }
    );
  const filtered = JSON.parse((await run("opencode-go")).stdout);
  assert.equal(filtered.length, 2);
  const known = filtered.find((row: { remaining: unknown }) => row.remaining === 25);
  const unknown = filtered.find((row: { remaining: unknown }) => row.remaining === null);
  assert.ok(known && unknown, JSON.stringify(filtered));
  assert.equal(known.state, "available");
  assert.equal(unknown.state, "unknown");
  assert.equal("subscriptionWindows" in unknown, false);
  assert.equal(known.resetAt, null);
  assert.deepEqual(known.subscriptionWindows, [
    { window: "session", percentRemaining: 62.9, resetAt: future },
    { window: "mcp_monthly", percentRemaining: 0, resetAt: future },
  ]);
  assert.equal(
    filtered.filter((row: { subscriptionWindows?: unknown[] }) => row.subscriptionWindows).length,
    1
  );
  assert.deepEqual(requests.splice(0), [
    { method: "GET", path: paths.quota, filter: "opencode-go" },
    { method: "GET", path: paths.cache, filter: null },
  ]);
  const table = (await run("opencode-go", "table")).stdout;
  assert.match(table, /Cached Subscription Windows/);
  assert.match(table, /session: 62\.9%/);
  assert.match(table, /mcp_monthly: 0%/);
  const csv = (await run("opencode-go", "csv")).stdout;
  assert.match(csv, /Cached Subscription Windows/);
  assert.match(csv, /session: 62\.9%/);
  assert.match(csv, /mcp_monthly: 0%/);
  requests.length = 0;

  const unrelated = JSON.parse((await run("anthropic")).stdout);
  assert.equal(unrelated.length, 1);
  assert.equal("subscriptionWindows" in unrelated[0], false);
  assert.deepEqual(requests.splice(0), [{ method: "GET", path: paths.quota, filter: "anthropic" }]);

  cacheStatus = 404;
  const unavailable = JSON.parse((await run("opencode-go")).stdout);
  assert.equal(unavailable.length, 2);
  assert.ok(unavailable.every((row: Record<string, unknown>) => !("subscriptionWindows" in row)));
  cacheStatus = 200;
  delayCacheBody = true;
  requests.length = 0;
  const slowCache = JSON.parse((await run("opencode-go")).stdout);
  delayCacheBody = false;
  assert.ok(
    slowCacheHeadersAt !== undefined && performance.now() - slowCacheHeadersAt < 3_500,
    "the report must respect the 2-second cache budget, allowing 1.5 seconds for scheduling"
  );
  assert.deepEqual(
    slowCache,
    unavailable,
    "a slow cache body must not delay the base quota report"
  );
  assert.deepEqual(requests, [
    { method: "GET", path: paths.quota, filter: "opencode-go" },
    { method: "GET", path: paths.cache, filter: null },
  ]);
  for (const path of Object.values(paths)) {
    const denied = await fetch(baseUrl + path, {
      headers: { Authorization: `Bearer ${inference.key}` },
    });
    assert.equal(denied.status, 403);
  }
});
