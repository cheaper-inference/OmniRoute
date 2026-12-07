import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { classifyRoute } from "../../../src/server/authz/classify.ts";
import { getInternalServiceAuthHeaders } from "../../../src/lib/api/internalServiceAuth.ts";
import { resetDbInstance } from "../../../src/lib/db/core.ts";
import { isStoreEdition } from "../../../src/lib/env/storeEdition.ts";
import { managementPolicy } from "../../../src/server/authz/policies/management.ts";
import { isStoreEditionBlocked } from "../../../src/server/authz/storeEditionGuard.ts";

test.after(() => resetDbInstance());

const blockedMutations = [
  "/api/settings/mitm",
  "/api/cli-tools/antigravity-mitm",
  "/api/cli-tools/antigravity-mitm/alias",
  "/api/tools/agent-bridge/server",
  "/api/tools/traffic-inspector/internal/ingest",
  "/api/tunnels/cloudflared",
  "/api/tunnels/tailscale/install",
  "/api/local/redis/start",
  "/api/local/redis/stop",
  "/api/vnc-session",
  "/api/system/version",
  "/api/version-manager/install",
  "/api/version-manager/start",
  "/api/version-manager/restart",
];

const blockedServicePaths = [
  "/api/services",
  "/api/services/9router/install",
  "/api/services/9router/models",
  "/api/services/9router/status",
  "/api/services/bifrost/status",
  "/api/services/dario/status",
  "/api/services/llmlingua/status",
  "/api/services/mux/status",
  "/api/services/openwa/status",
  "/api/services/cliproxy/status",
];

test("server Store edition flag is explicit and defaults to off", () => {
  assert.equal(isStoreEdition({}), false);
  for (const value of ["1", "true", "0", "false", "yes"]) {
    assert.equal(
      isStoreEdition({ OMNIROUTE_STORE_EDITION: value }),
      value === "1" || value === "true"
    );
  }
});

test("matches only blocked prefixes at path boundaries and preserves safe methods", () => {
  for (const path of blockedMutations) {
    for (const method of ["POST", "PUT", "DELETE", "PATCH"]) {
      assert.equal(isStoreEditionBlocked(path, method), true, `${method} ${path}`);
    }
    for (const method of ["GET", "HEAD", "OPTIONS"]) {
      assert.equal(isStoreEditionBlocked(path, method), false, `${method} ${path}`);
    }
  }
  for (const path of blockedServicePaths) {
    for (const method of ["GET", "HEAD", "OPTIONS", "POST"]) {
      assert.equal(isStoreEditionBlocked(`${path}/`, method), true, `${method} ${path}`);
    }
  }
  for (const path of [
    "/api/services-foo",
    "/api/localization",
    "/api/vnc-session-extra",
    "/api/system/version-history",
    "/api/settings/mitm-status",
    "/api/tunnels/ngrok",
    "/api/tunnels/tailscale/enable",
    "/api/tunnels/tailscale/login",
    "/api/tunnels/tailscale/start-daemon",
    "/api/tunnels/tailscale/disable",
    "/api/version-manager/stop",
    "/api/version-manager/check-update",
  ]) {
    assert.equal(isStoreEditionBlocked(path, "POST"), false, path);
  }
});

test("normalizes path variants before matching Store restrictions", () => {
  for (const path of [
    "/API//Services//9router/install/",
    "/api/local/./redis/start",
    "/api/system/other/../version/",
    "/api/local/%2e/redis/start",
    "/api/services/9router/%malformed",
  ]) {
    assert.equal(isStoreEditionBlocked(path, "POST"), true, path);
  }
  assert.equal(isStoreEditionBlocked("/api/services/../health", "GET"), false);
});

function setEnv(t: TestContext, name: string, value: string | undefined) {
  const previous = process.env[name];
  t.after(() => {
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
  });
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

function evaluate(path: string, method: string, peer = "127.0.0.1") {
  const classification = classifyRoute(path, method);
  assert.equal(classification.routeClass, "MANAGEMENT", `${method} ${path}`);
  return managementPolicy.evaluate({
    classification,
    request: {
      method,
      headers: new Headers(getInternalServiceAuthHeaders()),
      socket: { remoteAddress: peer },
    },
    requestId: "store-edition-test",
  });
}

test("store edition denies local management mutations and preserves the remote LOCAL_ONLY gate", async (t) => {
  setEnv(t, "OMNIROUTE_STORE_EDITION", "1");
  setEnv(t, "OMNIROUTE_INTERNAL_SERVICE_TOKEN", "store-edition-test");
  for (const path of [...blockedMutations, "/api/services/9router/install"]) {
    const local = await evaluate(path, "POST");
    assert.equal(local.allow, false, path);
    assert.deepEqual(local, {
      allow: false,
      status: 403,
      code: "STORE_EDITION_DISABLED",
      message: "This feature is unavailable in the Microsoft Store edition.",
    });
    const remote = await evaluate(path, "POST", "203.0.113.9");
    assert.equal(remote.allow, false, path);
    assert.equal(remote.code, "LOCAL_ONLY", path);
  }
});

test("store edition denies reads across the embedded service API", async (t) => {
  setEnv(t, "OMNIROUTE_STORE_EDITION", "true");
  setEnv(t, "OMNIROUTE_INTERNAL_SERVICE_TOKEN", "store-edition-test");
  for (const path of blockedServicePaths) {
    for (const method of ["GET", "HEAD"]) {
      const local = await evaluate(path, method);
      assert.equal(local.allow, false, path);
      assert.equal(local.status, 403, path);
      assert.equal(local.code, "STORE_EDITION_DISABLED", path);
    }
  }
  assert.equal((await evaluate("/api/tunnels/cloudflared", "GET")).allow, true);
});

test("standard edition still authorizes local management requests", async (t) => {
  setEnv(t, "OMNIROUTE_STORE_EDITION", undefined);
  setEnv(t, "OMNIROUTE_INTERNAL_SERVICE_TOKEN", "store-edition-test");
  for (const path of blockedMutations) {
    assert.equal((await evaluate(path, "POST")).allow, true, path);
  }
  for (const path of blockedServicePaths) {
    assert.equal((await evaluate(path, "GET")).allow, true, path);
  }
});
