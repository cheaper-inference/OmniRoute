import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const { maybeHandleDisallowedMethod } = require("../../scripts/dev/http-method-guard.cjs");

test("raw HTTP guard rejects high-risk unsupported methods before Next.js handles them", () => {
  const cases: Array<{
    label: string;
    method: string;
    url: string;
    allow: string;
  }> = [
    { label: "login TRACE", method: "TRACE", url: "/api/auth/login", allow: "POST" },
    { label: "login QUERY", method: "QUERY", url: "/api/auth/login", allow: "POST" },
    { label: "logout QUERY", method: "QUERY", url: "/api/auth/logout", allow: "POST" },
    { label: "keys QUERY", method: "QUERY", url: "/api/keys", allow: "GET, POST" },
    {
      // dast-smoke 2026-07-06: schemathesis's unsupported-methods check demands
      // 405 (method-first) for QUERY /api/keys/{id}/devices — the auth layer was
      // answering 401 first because the path had no HIGH_RISK rule.
      label: "key devices QUERY",
      method: "QUERY",
      url: "/api/keys/0/devices",
      allow: "GET",
    },
    {
      // POST /api/keys/import must not be swallowed by the /api/keys/{id} rule.
      label: "key import QUERY",
      method: "QUERY",
      url: "/api/keys/import",
      allow: "POST",
    },
    {
      label: "key import PATCH",
      method: "PATCH",
      url: "/api/keys/import",
      allow: "POST",
    },
    {
      // POST /api/keys/groups must not be swallowed by the /api/keys/{id} rule (#20971).
      label: "key groups QUERY",
      method: "QUERY",
      url: "/api/keys/groups",
      allow: "GET, HEAD, POST",
    },
    {
      label: "key groups PATCH",
      method: "PATCH",
      url: "/api/keys/groups",
      allow: "GET, HEAD, POST",
    },
    {
      label: "key group detail POST",
      method: "POST",
      url: "/api/keys/groups/group-1",
      allow: "GET, HEAD, PUT, DELETE",
    },
    {
      label: "key group members PUT",
      method: "PUT",
      url: "/api/keys/groups/group-1/keys",
      allow: "GET, HEAD, POST, DELETE",
    },
    {
      label: "key group permissions PATCH",
      method: "PATCH",
      url: "/api/keys/groups/group-1/permissions",
      allow: "GET, HEAD, POST, DELETE",
    },
    {
      label: "key detail QUERY",
      method: "QUERY",
      url: "/api/keys/0",
      allow: "GET, PATCH, DELETE",
    },
    // dast-smoke 2026-12-19: the remaining /api/auth and /api/keys operations were
    // answered by the auth layer (401/400) instead of 405 for an undeclared method.
    { label: "auth csrf QUERY", method: "QUERY", url: "/api/auth/csrf", allow: "GET, HEAD" },
    { label: "auth status QUERY", method: "QUERY", url: "/api/auth/status", allow: "GET, HEAD" },
    { label: "auth mfa setup QUERY", method: "QUERY", url: "/api/auth/mfa/setup", allow: "POST" },
    { label: "auth mfa enable QUERY", method: "QUERY", url: "/api/auth/mfa/enable", allow: "POST" },
    {
      label: "auth mfa disable QUERY",
      method: "QUERY",
      url: "/api/auth/mfa/disable",
      allow: "POST",
    },
    {
      label: "auth mfa status QUERY",
      method: "QUERY",
      url: "/api/auth/mfa/status",
      allow: "GET, HEAD",
    },
    { label: "auth mfa verify QUERY", method: "QUERY", url: "/api/auth/mfa/verify", allow: "POST" },
    {
      label: "key access QUERY",
      method: "QUERY",
      url: "/api/keys/0/access",
      allow: "POST",
    },
    {
      label: "key regenerate QUERY",
      method: "QUERY",
      url: "/api/keys/0/regenerate",
      allow: "POST",
    },
    {
      label: "key reveal QUERY",
      method: "QUERY",
      url: "/api/keys/0/reveal",
      allow: "GET, HEAD",
    },
    {
      label: "key self-service QUERY",
      method: "QUERY",
      url: "/api/keys/0/self-service",
      allow: "GET, HEAD, PUT",
    },
    {
      label: "key template-policy QUERY",
      method: "QUERY",
      url: "/api/keys/0/template-policy",
      allow: "GET, HEAD",
    },
    {
      label: "key usage-limits QUERY",
      method: "QUERY",
      url: "/api/keys/0/usage-limits",
      allow: "GET, HEAD",
    },
  ];

  for (const testCase of cases) {
    let body = "";
    const headers = new Map<string, string>();
    const response = {
      statusCode: 200,
      setHeader(name: string, value: string) {
        headers.set(name.toLowerCase(), value);
      },
      end(chunk: string) {
        body += chunk;
      },
    };

    const handled = maybeHandleDisallowedMethod(
      { method: testCase.method, url: testCase.url },
      response
    );
    assert.equal(handled, true, testCase.label);
    assert.equal(response.statusCode, 405, testCase.label);
    assert.equal(headers.get("allow"), testCase.allow, testCase.label);
    assert.match(body, /METHOD_NOT_ALLOWED/, testCase.label);
  }
});

test("raw HTTP guard allows documented methods through", () => {
  const response = {
    setHeader() {
      throw new Error("allowed methods should not write headers");
    },
    end() {
      throw new Error("allowed methods should not end the response");
    },
  };

  assert.equal(
    maybeHandleDisallowedMethod({ method: "POST", url: "/api/auth/login" }, response),
    false
  );
  assert.equal(maybeHandleDisallowedMethod({ method: "GET", url: "/api/keys" }, response), false);
  assert.equal(
    maybeHandleDisallowedMethod({ method: "POST", url: "/api/keys/import" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "GET", url: "/api/keys/groups" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "HEAD", url: "/api/keys/groups" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "POST", url: "/api/keys/groups" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "HEAD", url: "/api/keys/groups/group-1" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "HEAD", url: "/api/keys/groups/group-1/keys" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod(
      { method: "HEAD", url: "/api/keys/groups/group-1/permissions" },
      response
    ),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "OPTIONS", url: "/api/keys" }, response),
    false
  );
  assert.equal(
    maybeHandleDisallowedMethod({ method: "QUERY", url: "/api/health/ping" }, response),
    false
  );
  // Every documented method on the newly pinned /api/auth and /api/keys operations
  // must still reach the route handler. Next auto-implements HEAD from GET, so HEAD
  // is a documented method on every GET-bearing path (head-response-guard.cjs); the
  // live dast-smoke schemathesis run is what proves Next serves it, so keep the HEAD
  // entries even though this guard-level table cannot observe Next's response.
  const allowed: Array<[string, string]> = [
    ["GET", "/api/auth/csrf"],
    ["HEAD", "/api/auth/csrf"],
    ["GET", "/api/auth/status"],
    ["HEAD", "/api/auth/status"],
    ["POST", "/api/auth/mfa/setup"],
    ["POST", "/api/auth/mfa/enable"],
    ["POST", "/api/auth/mfa/disable"],
    ["GET", "/api/auth/mfa/status"],
    ["HEAD", "/api/auth/mfa/status"],
    ["POST", "/api/auth/mfa/verify"],
    ["POST", "/api/keys/0/access"],
    ["POST", "/api/keys/0/regenerate"],
    ["GET", "/api/keys/0/reveal"],
    ["HEAD", "/api/keys/0/reveal"],
    ["GET", "/api/keys/0/self-service"],
    ["HEAD", "/api/keys/0/self-service"],
    ["PUT", "/api/keys/0/self-service"],
    ["GET", "/api/keys/0/template-policy"],
    ["HEAD", "/api/keys/0/template-policy"],
    ["GET", "/api/keys/0/usage-limits"],
    ["HEAD", "/api/keys/0/usage-limits"],
  ];
  for (const [method, url] of allowed) {
    assert.equal(
      maybeHandleDisallowedMethod({ method, url }, response),
      false,
      `${method} ${url} must pass through`
    );
  }
});

test("raw HTTP guard rejects undici-unsupported methods (TRACE/TRACK/CONNECT) on ANY path", () => {
  // Regression guard (release v3.8.44 dast-smoke): TRACE reached Next's
  // middleware adapter, which throws `TypeError: 'TRACE' HTTP method is
  // unsupported.` while constructing the fetch Request — an unhandled 500 on
  // EVERY route. The guard must answer a clean 405 before Next sees it.
  for (const method of ["TRACE", "TRACK", "CONNECT"]) {
    for (const url of ["/api/keys/0/devices", "/dashboard", "/v1/chat/completions"]) {
      const headers: Record<string, string> = {};
      const response = {
        statusCode: 0,
        setHeader(name: string, value: string) {
          headers[name] = value;
        },
        body: "",
        end(payload?: string) {
          this.body = payload || "";
        },
      };
      const handled = maybeHandleDisallowedMethod({ method, url }, response);
      assert.equal(handled, true, `${method} ${url} must be handled by the guard`);
      assert.equal(response.statusCode, 405, `${method} ${url} must yield 405`);
      assert.ok(headers.Allow, `${method} ${url} must set an Allow header`);
      assert.match(response.body, /METHOD_NOT_ALLOWED/);
    }
  }
});

test("OpenAPI documents high-risk route auth and setup responses", () => {
  const spec = readFileSync("docs/openapi.yaml", "utf8");
  const apiKeyDetailStart = spec.indexOf("  /api/keys/{id}:");
  const apiKeyDetailEnd = spec.indexOf("\n  /api/combos:", apiKeyDetailStart);
  const apiKeyDetail = spec.slice(apiKeyDetailStart, apiKeyDetailEnd);

  assert.match(apiKeyDetail, /\n    get:/);
  assert.match(apiKeyDetail, /\n    patch:/);
  assert.match(apiKeyDetail, /\n    delete:/);
  assert.match(apiKeyDetail, /"401":\n\s+description: Authentication required/);
  assert.match(apiKeyDetail, /"404":\n\s+description: Key not found/);

  const loginStart = spec.indexOf("  /api/auth/login:");
  const loginEnd = spec.indexOf("\n  /api/auth/logout:", loginStart);
  const login = spec.slice(loginStart, loginEnd);
  assert.match(login, /"400":\n\s+description: Invalid login request/);
  assert.match(login, /"401":\n\s+description: Invalid password/);
  assert.match(login, /"403":\n\s+description: Password setup required/);
  assert.match(login, /"429":\n\s+description: Too many failed attempts/);

  // dast-smoke 2026-12-19 (ST103): the route requires a dashboard session, so the
  // spec has to document the 401 an unauthenticated probe actually receives.
  const csrfStart = spec.indexOf("  /api/auth/csrf:");
  const csrfEnd = spec.indexOf("\n  /api/auth/status:", csrfStart);
  const csrf = spec.slice(csrfStart, csrfEnd);
  assert.match(csrf, /"200":\n\s+description: OK/);
  assert.match(
    csrf,
    /"401":\n\s+\$ref: "#\/components\/responses\/ManagementAuthenticationRequired"/
  );
});
