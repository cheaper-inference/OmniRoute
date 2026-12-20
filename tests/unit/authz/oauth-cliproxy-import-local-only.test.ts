import { test } from "node:test";
import assert from "node:assert/strict";
import { isPublicApiRoute } from "../../../src/shared/constants/publicApiRoutes.ts";
import { classifyRoute } from "../../../src/server/authz/classify.ts";
import { isLocalOnlyPath, requiresAuthOffLoopback } from "../../../src/server/authz/routeGuard.ts";
import { SPAWN_CAPABLE_PREFIXES } from "../../../src/shared/constants/spawnCapablePrefixes.ts";

// /api/oauth/cliproxy-import reads the CLIProxyAPI auth files from the host's home directory
// (~/.cli-proxy-api, or CLIPROXYAPI_CONFIG_DIR) and imports them as provider connections.
// Like the Kiro and Mistral Vibe auto-import routes, it must not ride the PUBLIC /api/oauth/
// prefix: it has to classify MANAGEMENT and reach the loopback-only gate.

const ROUTE = "/api/oauth/cliproxy-import";

test("cliproxy-import is excluded from PUBLIC classification", () => {
  for (const method of ["GET", "POST"]) {
    assert.equal(isPublicApiRoute(ROUTE, method), false, `${method} ${ROUTE} must not be PUBLIC`);
    assert.equal(classifyRoute(ROUTE, method).routeClass, "MANAGEMENT");
  }
  assert.equal(isPublicApiRoute(`${ROUTE}/`, "POST"), false);
});

test("cliproxy-import is LOCAL_ONLY for both the preview and the import", () => {
  assert.equal(isLocalOnlyPath(ROUTE), true);
  assert.equal(isLocalOnlyPath(ROUTE, "GET"), true);
  assert.equal(isLocalOnlyPath(ROUTE, "POST"), true);
});

test("cliproxy-import is held to the host-credential bar: no manage-scope bypass, auth off loopback", () => {
  assert.ok(SPAWN_CAPABLE_PREFIXES.includes(ROUTE), "must be in the never-bypassable list");
  assert.equal(requiresAuthOffLoopback(ROUTE, "POST"), true);
});

test("the OAuth browser flows next to it stay PUBLIC", () => {
  assert.equal(isPublicApiRoute("/api/oauth/codex/authorize"), true);
  assert.equal(isPublicApiRoute("/api/oauth/cursor/callback"), true);
});
