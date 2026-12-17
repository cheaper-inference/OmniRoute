/**
 * The ACP isolation inventory.
 *
 * On the ACP transport OmniRoute holds no credential for the account: the agy
 * CLI signs its own calls. Every Google-facing surface therefore has to ask
 * `services/agyTransport.ts` before it runs, and a surface that has not been
 * converted must fail closed instead of falling back to HTTP.
 *
 * These assertions are deliberately about wiring, not behaviour: the behaviour
 * (a CLI reading with no `fetch`) is covered by agy-cli-usage.test.ts. What is
 * pinned here is that each surface keeps the call. A new surface added without
 * one — the way this regresses — has to be added to this list consciously.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

function read(relative: string): string {
  return fs.readFileSync(path.join(ROOT, relative), "utf8");
}

/** The slice of a file that a guard must appear in, found by an anchor. */
function blockAfter(source: string, anchor: string, size: number): string {
  const index = source.indexOf(anchor);
  assert.ok(index >= 0, `anchor not found: ${anchor}`);
  return source.slice(index, index + size);
}

test("usage dispatch sends ACP connections to the CLI, not to the HTTP fetcher", () => {
  const source = read("open-sse/services/usage.ts");
  const antigravityCase = blockAfter(source, 'case "antigravity":', 1200);
  const acpAt = antigravityCase.indexOf("isAgyAcpConnection");
  const httpAt = antigravityCase.indexOf("getAntigravityUsage(");

  assert.ok(acpAt >= 0, "the antigravity case must ask the transport");
  assert.ok(antigravityCase.includes("getAgyCliUsage"));
  assert.ok(acpAt < httpAt, "the ACP branch must come before the HTTP fetcher");
});

test("the provider-limits refresh never refreshes an ACP connection's token", () => {
  const source = read("src/lib/usage/providerLimits.ts");
  const acpAt = source.indexOf("isAgyAcpConnection(connection)");
  assert.ok(acpAt >= 0, "fetchLiveProviderLimitsWithOptions must ask the transport");

  // Both HTTP-only steps come after the branch, so its `return` is what keeps
  // them from running: the token refresh and the subscription sync are the two
  // calls that would reach Google on this transport.
  const refreshAt = source.indexOf("refreshAndUpdateCredentials(conn", acpAt);
  assert.ok(refreshAt > acpAt, "the ACP branch must return before the token refresh");
  const subscriptionAt = source.indexOf("syncAntigravitySubscriptionIfNeeded(connection", acpAt);
  assert.ok(subscriptionAt > acpAt, "the ACP branch must return before the subscription sync");

  // And the branch itself has to end, not fall through.
  const branch = source.slice(acpAt, refreshAt);
  assert.match(branch, /return \{ connection, usage \};/);
});

test("usage events and remote OAuth exchanges cannot trigger a local ACP subprocess", () => {
  const limits = blockAfter(
    read("src/lib/usage/providerLimits.ts"),
    "function notifyProviderUsageRecorded(",
    400
  );
  assert.doesNotMatch(limits, /"agy-acp"/);
  const oauth = read("src/app/api/oauth/[provider]/[action]/route.ts");
  assert.match(
    oauth,
    /triggerAutoModelSync\(\s*connection,\s*provider === "agy-acp"\s*\?\s*\{\s*mode:\s*"import",\s*skipHeaderValue:\s*connection\.isActive !== false &&\s*request\.headers\.get\(AUTHZ_HEADER_PEER_LOCALITY\) === "loopback"\s*\?\s*undefined\s*:\s*"true",\s*\}\s*:\s*undefined\s*\)/
  );
});

test("token refresh refuses to mint a credential for an ACP connection", () => {
  const source = read("open-sse/services/tokenRefresh.ts");
  const antigravityCase = blockAfter(source, 'case "antigravity":', 2000);
  const guardAt = antigravityCase.indexOf("isAgyAcpConnection");
  const refreshAt = antigravityCase.indexOf("refreshGoogleToken(");

  assert.ok(guardAt >= 0, "the Google case must ask the transport");
  assert.ok(guardAt < refreshAt, "the guard must run before the refresh");
  assert.ok(antigravityCase.includes("agy_acp_owns_sign_in"));
});

test("model discovery reads the CLI catalog on ACP instead of the HTTP catalog", () => {
  const source = read("src/app/api/providers/[id]/models/route.ts");
  const providerAt = source.indexOf('if (provider === "antigravity" || provider === "agy"');
  assert.ok(providerAt >= 0, "the models route must dispatch Antigravity");

  const acpAt = source.indexOf("if (isAgyAcpConnection(connection))", providerAt);
  const cliAt = source.indexOf("await readAgyCliModels(", providerAt);
  const httpAt = source.indexOf("await fetchAntigravityDiscoveryModelsCached(", providerAt);
  assert.ok(acpAt > providerAt && cliAt > acpAt, "the provider must read models in its ACP branch");
  assert.ok(httpAt > cliAt, "the CLI branch must come before the HTTP discovery");

  const beforeSpawn = source.slice(acpAt, cliAt);
  assert.match(
    beforeSpawn,
    /request\.headers\.get\(AUTHZ_HEADER_PEER_LOCALITY\)\s*!==\s*"loopback"\s*\|\|\s*isModelSyncLocalSpawnDenied\(request\)/,
    "the CLI must be gated on trusted loopback locality and model-sync policy"
  );
  assert.match(beforeSpawn, /return fallback \?\? errorResponse\(403,/);
  assert.match(
    source.slice(cliAt, httpAt),
    /return (?:await )?buildApiDiscoveryResponse\(\s*toDiscoveryModels\(cliModels\.models, staticModels\)/
  );
});

test("background refresh lets the ACP and Hermes readers resolve their own route once", () => {
  const source = read("src/domain/quotaCache.ts");
  const refresh = blockAfter(source, "async function readBackgroundQuota(", 2000);
  assert.match(refresh, /isAgyAcpConnection\(connection\)/);
  assert.match(refresh, /connection.provider === "google-ai-ultra-hermes"/);
  assert.match(refresh, /ownsRoute \? null : await resolveProxyForConnection/);
  assert.match(refresh, /matchesAgyHome\(entry.connectionId, home\)/);
});

test("every surface that asks imports the one resolver", () => {
  const files = [
    "open-sse/services/usage.ts",
    "src/lib/usage/providerLimits.ts",
    "src/domain/quotaCache.ts",
    "open-sse/services/tokenRefresh.ts",
    "src/app/api/providers/[id]/models/route.ts",
    "open-sse/executors/agyCliExecutor.ts",
  ];
  for (const file of files) {
    const source = read(file);
    assert.match(
      source,
      /from ["'][^"']*agyTransport[^"']*["']/,
      `${file} must import the transport resolver`
    );
  }
});
