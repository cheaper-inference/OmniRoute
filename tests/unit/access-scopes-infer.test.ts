import test from "node:test";
import assert from "node:assert/strict";
import { inferRequiredScope } from "../../src/server/authz/accessScopes.ts";

test("read methods default to read", () => {
  assert.equal(inferRequiredScope("GET", "/api/v1/models"), "read");
  assert.equal(inferRequiredScope("HEAD", "/api/health"), "read");
  assert.equal(inferRequiredScope("OPTIONS", "/api/anything"), "read");
});

test("mutating methods default to write", () => {
  assert.equal(inferRequiredScope("PUT", "/api/config"), "write");
  assert.equal(inferRequiredScope("PATCH", "/api/combo/x"), "write");
});

test("admin-prefix routes require admin for ANY method", () => {
  assert.equal(inferRequiredScope("GET", "/api/cli/tokens"), "admin");
  assert.equal(inferRequiredScope("POST", "/api/cli/tokens"), "admin");
  assert.equal(inferRequiredScope("DELETE", "/api/cli/tokens/tok_1"), "admin");
  assert.equal(inferRequiredScope("GET", "/api/oauth/start"), "admin");
  assert.equal(inferRequiredScope("POST", "/api/auth/login"), "admin");
  assert.equal(inferRequiredScope("POST", "/api/policy"), "admin");
  assert.equal(inferRequiredScope("POST", "/api/services/foo/start"), "admin");
});

test("admin-mutation prefixes: GET stays read, mutations become admin", () => {
  // providers: status is read, but creating/rotating is admin
  assert.equal(inferRequiredScope("GET", "/api/providers/status"), "read");
  assert.equal(inferRequiredScope("GET", "/api/providers"), "read");
  assert.equal(inferRequiredScope("POST", "/api/providers"), "admin");
  assert.equal(inferRequiredScope("DELETE", "/api/providers/openai"), "admin");
  // cli-tools/apply writes to the host fs
  assert.equal(inferRequiredScope("POST", "/api/cli-tools/apply"), "admin");
});

test("provider nodes and the host CLI config writers follow /api/providers and /apply", () => {
  for (const path of [
    "/api/provider-nodes",
    "/api/provider-nodes/node_1",
    "/api/provider-nodes/validate",
    "/api/cli-tools/guide-settings/opencode",
    "/api/cli-tools/hermes-agent-settings",
    "/api/cli-tools/backups",
  ]) {
    assert.equal(inferRequiredScope("GET", path), "read", path);
    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
      assert.equal(inferRequiredScope(method, path), "admin", method + " " + path);
    }
  }
  assert.equal(inferRequiredScope("POST", "/api/provider-nodes-catalog"), "write");
});

test("resilience inspection is read-only but mutations require operator admin", () => {
  for (const path of [
    "/api/resilience",
    "/api/resilience/cooldowns",
    "/api/resilience/reset",
    "/api/resilience/model-cooldowns",
  ]) {
    assert.equal(inferRequiredScope("GET", path), "read", path);
    assert.equal(inferRequiredScope("HEAD", path), "read", path);
    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
      assert.equal(inferRequiredScope(method, path), "admin", method + " " + path);
    }
  }
  // The inference helper uses path-segment boundaries, not startsWith.
  assert.equal(inferRequiredScope("PATCH", "/api/resilience-reports"), "write");
  assert.equal(inferRequiredScope("GET", "/api/resilience-reports"), "read");
});

test("a brand-new mutating route is write by default (not admin)", () => {
  assert.equal(inferRequiredScope("POST", "/api/some-future-route"), "write");
  assert.equal(inferRequiredScope("GET", "/api/some-future-route"), "read");
});

test("prefix matching does not over-match unrelated paths", () => {
  // "/api/authz-inventory" must NOT be caught by the "/api/auth" admin prefix
  assert.equal(inferRequiredScope("GET", "/api/authz-inventory"), "read");
  // "/api/services" itself and its children are admin, but a lookalike is not
  assert.equal(inferRequiredScope("GET", "/api/services-catalog"), "read");
});

test("API-key management needs admin: a write token cannot mint a manage-scoped key (GHSA-35gq)", () => {
  assert.equal(inferRequiredScope("POST", "/api/keys"), "admin");
  assert.equal(inferRequiredScope("PATCH", "/api/keys/abc"), "admin");
  assert.equal(inferRequiredScope("DELETE", "/api/keys/abc"), "admin");
  assert.equal(inferRequiredScope("POST", "/api/keys/abc/regenerate"), "admin");
  // listing stays readable, but the plaintext reveal is admin even though it is a GET
  assert.equal(inferRequiredScope("GET", "/api/keys"), "read");
  assert.equal(inferRequiredScope("GET", "/api/keys/abc/reveal"), "admin");
  assert.equal(inferRequiredScope("GET", "/api/keys-catalog"), "read");
});

test("the global system prompt is operator-only: a write token cannot rewrite it", () => {
  // The prompt is injected into every request through the gateway, for every client.
  for (const method of ["PUT", "POST", "PATCH", "DELETE"]) {
    assert.equal(inferRequiredScope(method, "/api/settings/system-prompt"), "admin", method);
    assert.equal(inferRequiredScope(method, "/api/settings/system-prompt/"), "admin", method);
  }
  assert.equal(inferRequiredScope("GET", "/api/settings/system-prompt"), "read");
  // Exact path only: the other settings sub-routes keep the method-inferred scope.
  assert.equal(inferRequiredScope("PUT", "/api/settings/combo-defaults"), "write");
});

test("key template writes require admin while reads and unrelated routes retain their scopes", () => {
  for (const method of ["POST", "PATCH", "DELETE"]) {
    assert.equal(inferRequiredScope(method, "/api/key-templates"), "admin");
    assert.equal(inferRequiredScope(method, "/api/key-templates/template-id"), "admin");
    assert.equal(inferRequiredScope(method, "/api/key-templates-catalog"), "write");
  }
  for (const method of ["GET", "HEAD", "OPTIONS"]) {
    assert.equal(inferRequiredScope(method, "/api/key-templates"), "read");
    assert.equal(inferRequiredScope(method, "/api/key-templates/template-id"), "read");
  }
});
