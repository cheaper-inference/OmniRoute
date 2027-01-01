import assert from "node:assert/strict";
import test from "node:test";

import {
  isProxyHealthAutoDeactivateEnabled,
  resolveHealthCheckStatusWrite,
} from "@/lib/proxyHealth/statusPolicy";

test("unrelated process settings leave both probe outcomes read-only", () => {
  const env: NodeJS.ProcessEnv = { NODE_ENV: "test" };
  assert.equal(isProxyHealthAutoDeactivateEnabled(env), false);
  assert.equal(resolveHealthCheckStatusWrite(true, env), null);
  assert.equal(resolveHealthCheckStatusWrite(false, env), null);
});

test("process and minimal environments use the same explicit opt-in", () => {
  const flag = { PROXY_HEALTH_AUTO_DEACTIVATE: " True " };
  const env: NodeJS.ProcessEnv = { NODE_ENV: "test", ...flag };
  for (const settings of [env, flag]) {
    assert.equal(isProxyHealthAutoDeactivateEnabled(settings), true);
    assert.equal(resolveHealthCheckStatusWrite(true, settings), "active");
    assert.equal(resolveHealthCheckStatusWrite(false, settings), "inactive");
  }
});
