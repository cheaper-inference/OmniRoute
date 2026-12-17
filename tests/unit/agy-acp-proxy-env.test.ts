/**
 * The spawned CLI runs outside OmniRoute's fetch, so the connection's own egress
 * must be handed to it explicitly. A rotating account that hops IPs is the
 * fastest way to look like abuse; this pins the per-connection proxy to the
 * spawned process and nothing else.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { connectionProxyEnv } from "../../open-sse/executors/agyCliExecutor.ts";
import { connectionProxyTestOverride } from "../../open-sse/services/connectionProxyFetch.ts";

test.after(() => {
  connectionProxyTestOverride.resolveProxyForConnection = null;
});

test("the connection proxy becomes CLI proxy variables", async () => {
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({
    proxy: {
      host: "127.0.0.1",
      port: 1080,
      protocol: "socks5",
      username: "user",
      password: "p@ss word",
    },
  });

  const env = await connectionProxyEnv("conn-1");
  const expected = "socks5://user:p%40ss%20word@127.0.0.1:1080";
  assert.equal(env.HTTPS_PROXY, expected);
  assert.equal(env.HTTP_PROXY, expected);
  assert.equal(env.ALL_PROXY, expected);
});

test("a connection with no proxy gets no proxy variables", async () => {
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({ proxy: null });
  assert.deepEqual(await connectionProxyEnv("conn-2"), {});
});

test("a failed resolver is not an unassigned route", async () => {
  connectionProxyTestOverride.resolveProxyForConnection = async () => null;
  await assert.rejects(connectionProxyEnv("failed"), /assigned proxy is unavailable/i);
});

test("no connection id means no lookup", async () => {
  connectionProxyTestOverride.resolveProxyForConnection = async () => {
    throw new Error("must not be called");
  };
  assert.deepEqual(await connectionProxyEnv(undefined), {});
});
