import assert from "node:assert/strict";
import { test } from "node:test";

import {
  getApiBridgeTimeoutConfig,
  getMainServerTimeoutConfig,
} from "../../src/shared/utils/runtimeTimeouts.ts";

test("bridge headers keep a one-second margin without reducing a longer deadline", () => {
  const env = { API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS: "8000" };
  assert.equal(
    getApiBridgeTimeoutConfig({ ...env, API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS: "8999" })
      .serverHeadersTimeoutMs,
    9000
  );
  assert.equal(
    getApiBridgeTimeoutConfig({ ...env, API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS: "12000" })
      .serverHeadersTimeoutMs,
    12000
  );
});

test("disabling only one timer leaves the other intact on both HTTP servers", () => {
  for (const [keepAlive, headers] of [
    [8000, 0],
    [0, 500],
  ] as const) {
    const bridge = getApiBridgeTimeoutConfig({
      API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS: String(keepAlive),
      API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS: String(headers),
    });
    const main = getMainServerTimeoutConfig({
      MAIN_SERVER_KEEPALIVE_TIMEOUT_MS: String(keepAlive),
      MAIN_SERVER_HEADERS_TIMEOUT_MS: String(headers),
    });
    assert.equal(bridge.serverHeadersTimeoutMs, headers);
    assert.equal(bridge.serverKeepAliveTimeoutMs, keepAlive);
    assert.equal(main.headersTimeoutMs, headers);
    assert.equal(main.keepAliveTimeoutMs, keepAlive);
  }
});

test("an invalid bridge header deadline falls back before applying the keep-alive margin", () => {
  const warnings: string[] = [];
  const config = getApiBridgeTimeoutConfig(
    {
      API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS: "-1",
      API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS: "70000",
      API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS: "  ",
    },
    (message) => warnings.push(message)
  );
  assert.equal(config.serverHeadersTimeoutMs, 71000);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS/);
});

test("the bridge request deadline covers the larger shared or proxy timeout unless explicitly disabled", () => {
  const env = { REQUEST_TIMEOUT_MS: "800000", API_BRIDGE_PROXY_TIMEOUT_MS: "450000" };
  assert.equal(getApiBridgeTimeoutConfig(env).serverRequestTimeoutMs, 800000);
  assert.equal(
    getApiBridgeTimeoutConfig({ ...env, API_BRIDGE_PROXY_TIMEOUT_MS: "900000" })
      .serverRequestTimeoutMs,
    900000
  );
  assert.equal(
    getApiBridgeTimeoutConfig({ ...env, API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS: "0" })
      .serverRequestTimeoutMs,
    0
  );
});
