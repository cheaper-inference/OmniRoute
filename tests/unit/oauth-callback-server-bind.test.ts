import assert from "node:assert/strict";
import type http from "node:http";
import net, { type AddressInfo } from "node:net";
import { test } from "node:test";

import { resolveCallbackBindHost, startLocalServer } from "../../src/lib/oauth/utils/server.ts";

function boundAddress(server: http.Server): string {
  return (server.address() as AddressInfo).address;
}

/** Sends one request with the target exactly as written and resolves the status line. */
function statusLineFor(port: number, target: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let response = "";
    const socket = net.connect(port, "127.0.0.1", () => {
      socket.write(`GET ${target} HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n`);
    });
    socket.setEncoding("utf8");
    socket.on("data", (chunk) => {
      response += chunk;
    });
    socket.on("close", () => resolve(response.split("\r\n")[0] ?? ""));
    socket.on("error", reject);
  });
}

test("the OAuth callback server listens on loopback unless an address is configured", async (t) => {
  const previous = process.env.OAUTH_CALLBACK_BIND_HOST;
  t.after(() => {
    if (previous === undefined) delete process.env.OAUTH_CALLBACK_BIND_HOST;
    else process.env.OAUTH_CALLBACK_BIND_HOST = previous;
  });

  delete process.env.OAUTH_CALLBACK_BIND_HOST;
  const local = await startLocalServer(() => {});
  try {
    assert.equal(boundAddress(local.server), "127.0.0.1");
  } finally {
    local.close();
  }

  process.env.OAUTH_CALLBACK_BIND_HOST = "0.0.0.0";
  const published = await startLocalServer(() => {});
  try {
    assert.equal(boundAddress(published.server), "0.0.0.0");
  } finally {
    published.close();
  }
});

test("OAUTH_CALLBACK_BIND_HOST accepts an IP address and ignores anything else", () => {
  assert.equal(resolveCallbackBindHost({}), "127.0.0.1");
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: "" }), "127.0.0.1");
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: " 0.0.0.0 " }), "0.0.0.0");
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: "::" }), "::");
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: "example.com" }), "127.0.0.1");
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: "true" }), "127.0.0.1");
});

test("a malformed request target is answered with 400", async () => {
  const received: Array<Record<string, string>> = [];
  const { port, close } = await startLocalServer((params) => {
    received.push(params);
  });
  try {
    assert.match(await statusLineFor(port, "//["), /^HTTP\/1\.1 400 /);
    assert.match(await statusLineFor(port, "/callback?code=abc&state=xyz"), /^HTTP\/1\.1 200 /);
    assert.deepEqual(received, [{ code: "abc", state: "xyz" }]);
  } finally {
    close();
  }
});

test("/auth/callback is accepted like /callback and any other path gets 404", async () => {
  const received: Array<Record<string, string>> = [];
  const { port, close } = await startLocalServer((params) => {
    received.push(params);
  });
  try {
    assert.match(
      await statusLineFor(port, "/auth/callback?code=def&state=uvw"),
      /^HTTP\/1\.1 200 /
    );
    assert.match(await statusLineFor(port, "/auth/other?code=ghi"), /^HTTP\/1\.1 404 /);
    assert.match(await statusLineFor(port, "/"), /^HTTP\/1\.1 404 /);
    assert.deepEqual(received, [{ code: "def", state: "uvw" }]);
  } finally {
    close();
  }
});

test("OAUTH_CALLBACK_BIND_HOST=::1 keeps the server on the IPv6 loopback", async (t) => {
  const previous = process.env.OAUTH_CALLBACK_BIND_HOST;
  t.after(() => {
    if (previous === undefined) delete process.env.OAUTH_CALLBACK_BIND_HOST;
    else process.env.OAUTH_CALLBACK_BIND_HOST = previous;
  });
  assert.equal(resolveCallbackBindHost({ OAUTH_CALLBACK_BIND_HOST: "::1" }), "::1");

  process.env.OAUTH_CALLBACK_BIND_HOST = "::1";
  let server: Awaited<ReturnType<typeof startLocalServer>>;
  try {
    server = await startLocalServer(() => {});
  } catch (error) {
    // A host without IPv6 cannot bind ::1; the resolver assertion above still ran.
    t.skip(`IPv6 loopback unavailable: ${(error as Error).message}`);
    return;
  }
  try {
    assert.equal(boundAddress(server.server), "::1");
  } finally {
    server.close();
  }
});
