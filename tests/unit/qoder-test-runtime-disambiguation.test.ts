/**
 * Issue #2247 — disambiguation of the Qoder OAuth/CLI vs API-key error
 * surface in the provider test route. These tests cover the small helper
 * extracted from src/app/api/providers/[id]/test/route.ts (`hasQoderToken`)
 * to confirm the new branching logic.
 *
 * We intentionally keep this as a focused unit test of the helper rather
 * than spinning up the full route, because the route handler runs SQLite
 * migrations + the OAuth refresh path which require an isolated DATA_DIR
 * and are covered elsewhere.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { hasQoderToken } from "../../src/app/api/providers/[id]/test/cliRuntimeProviderMap.ts";

const ROUTE_FILE = path.resolve("src/app/api/providers/[id]/test/route.ts");
test("#2247 — route.ts exposes Qoder PAT disambiguation message", () => {
  const source = fs.readFileSync(ROUTE_FILE, "utf8");

  // The new message tells the user how to fix it instead of just "CLI not installed"
  assert.match(
    source,
    /Personal Access Token is stored on this connection\. Switch this connection to API Key auth/,
    "expected the disambiguated Qoder message to be present in test/route.ts"
  );
});

test("#2247 — hasQoderToken helper detects connection-level apiKey", () => {
  assert.equal(hasQoderToken({ apiKey: "fixture" }), true);
  assert.equal(hasQoderToken({ apiKey: "  " }), false);
  assert.equal(hasQoderToken(null), false);
  assert.equal(hasQoderToken(undefined), false);
  assert.match(
    fs.readFileSync(ROUTE_FILE, "utf8"),
    /import \{[^}]*hasQoderToken[^}]*\} from "\.\/cliRuntimeProviderMap"/
  );
});

test("Qoder metadata accepts only nonblank strings in the supported fields", () => {
  for (const field of ["personalAccessToken", "pat", "accessToken"]) {
    assert.equal(hasQoderToken({ providerSpecificData: { [field]: "fixture" } }), true);
    assert.equal(hasQoderToken({ providerSpecificData: { [field]: " " } }), false);
    assert.equal(hasQoderToken({ providerSpecificData: { [field]: 42 } }), false);
  }
});

test("#2247 — disambiguated branch is gated on Qoder + non-apikey + token present", () => {
  const source = fs.readFileSync(ROUTE_FILE, "utf8");
  assert.match(source, /isQoderOauthWithToken\s*=\s*\n?\s*provider === "qoder"/);
  assert.match(source, /connection\?\.authType !== "apikey"/);
  assert.match(source, /hasQoderToken\(connection\)/);
});

test("#2247 — original generic 'Local CLI runtime is not installed' is kept for non-Qoder providers", () => {
  const source = fs.readFileSync(ROUTE_FILE, "utf8");
  assert.match(source, /"Local CLI runtime is not installed"/);
});

test("#2247 — early-return on runtime diagnosis short-circuits upstream test", () => {
  const source = fs.readFileSync(ROUTE_FILE, "utf8");
  // The caller must check runtime?.diagnosis first and not fall through to
  // upstream auth tests (which is what produces the cascading 401).
  // GHSA-jmq6-8j86-8xqj: the call now also passes the caller-locality options.
  const runtimeBlock = source.split("getProviderRuntimeStatus(connection, options);")[1] || "";
  assert.match(
    runtimeBlock.slice(0, 600),
    /if \(\(runtime as any\)\?\.diagnosis\)/,
    "expected the route to check runtime?.diagnosis immediately after getProviderRuntimeStatus()"
  );
});
