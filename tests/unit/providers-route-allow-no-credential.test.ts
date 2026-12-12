import test from "node:test";
import assert from "node:assert/strict";

// Regression: POST /api/providers referenced providerAllowsOptionalApiKey without
// importing it (introduced with `--allow-no-credential`, 06090d3c). The check sits
// behind `allowNoCredential === true`, so the route only threw a ReferenceError
// (HTTP 500) for that request shape; every other create path stayed green.

import dns from "node:dns";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MockAgent, setGlobalDispatcher } from "undici";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-providers-route-nocred-"));
process.env.DATA_DIR = DATA_DIR;

// The create handler starts the new connection's auto-test as a tracked follow-up, and the
// afterEach above waits at most 10 s for it. On the network, the ovhcloud probe reached the real
// provider and outlived that wait on a slow CI runner: it failed twice in one job and passed on
// another runner (omni-queue b122 and b127, 2026-12-09). Keep every probe off the network.
const network = new MockAgent();
network.disableNetConnect();
setGlobalDispatcher(network);

const core = await import("../../src/lib/db/core.ts");
const route = await import("../../src/app/api/providers/route.ts");
const { waitForConnectionFollowUps } =
  await import("../../src/lib/providers/connectionFollowUps.ts");

// After the imports: loading the route loads proxyFetch, which replaces globalThis.fetch with its
// own fetch on explicit dispatchers (the MockAgent above never sees those). A stub assigned before
// the import is overwritten, and the auto-test reaches the real provider.
const originalFetch = globalThis.fetch;
const upstreamCalls: string[] = [];
globalThis.fetch = (async (input: string | URL | Request) => {
  upstreamCalls.push(
    typeof input === "string" ? input : input instanceof URL ? input.href : input.url
  );
  return Response.json({ data: [], models: [] });
}) as typeof fetch;

// The probe goes through safeOutboundFetch, which resolves the provider host before the request
// (resolveCheckedHost in src/shared/network/safeOutboundFetch.ts, up to 5 s). Answer that lookup
// here as well, with a documentation address (RFC 5737), so the runner's DNS cannot slow it down.
const originalLookup = dns.promises.lookup;
dns.promises.lookup = (async () => [
  { address: "203.0.113.10", family: 4 },
]) as unknown as typeof dns.promises.lookup;

test.after(async () => {
  globalThis.fetch = originalFetch;
  dns.promises.lookup = originalLookup;
  core.resetDbInstance();
  await network.close();
  rmSync(DATA_DIR, { recursive: true, force: true });
});

function post(body: Record<string, unknown>) {
  return route.POST(
    new Request("http://localhost/api/providers", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

test("allowNoCredential on a provider that requires a key is refused with 400, not a ReferenceError", async () => {
  const res = await post({ provider: "openai", name: "no-cred", allowNoCredential: true });
  assert.equal(res.status, 400);
  const body = (await res.json()) as { error?: unknown };
  assert.match(JSON.stringify(body), /does not allow a connection without a credential/);
});

test("allowNoCredential on a provider that allows an optional key passes the optional-key gate", async () => {
  const res = await post({
    provider: "ollama-local",
    name: "no-cred-local",
    allowNoCredential: true,
  });
  assert.notEqual(res.status, 500, "must not 500 (ReferenceError) on the allowNoCredential branch");
  const text = JSON.stringify(await res.json().catch(() => ({})));
  assert.doesNotMatch(text, /does not allow a connection without a credential/);
});

test("allowNoCredential on a registry provider marked optional is accepted by the route", async () => {
  const res = await post({
    provider: "ovhcloud",
    name: "no-cred-ovhcloud",
    allowNoCredential: true,
  });
  assert.equal(res.status, 201, "an allowed keyless connection must be created with 201");
  const body = (await res.json()) as { connection?: { provider?: string }; error?: unknown };
  assert.equal(body.connection?.provider, "ovhcloud");
  assert.doesNotMatch(JSON.stringify(body), /does not allow a connection without a credential/);
  assert.equal(await waitForConnectionFollowUps(5_000), true, "the auto-test settles on the stub");
  assert.ok(upstreamCalls.length > 0, "the auto-test reached the stub, not the network");
});
