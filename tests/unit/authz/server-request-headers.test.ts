// The custom server owns a small set of request headers: the ones the authz pipeline writes for the
// route handlers and the ones Next.js uses for its own calls. They are set inside this process, so a
// request arrives at Next.js without them.
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";

const { SERVER_OWNED_HEADERS, stampPeerIp, wrapRequestListenerWithPeerStamp } =
  await import("../../../scripts/dev/peer-stamp.mjs");
const { AUTHZ_TRUSTED_HEADERS } = await import("../../../src/server/authz/headers.ts");
const nextConstants = await import("next/dist/lib/constants.js");

const ORIGINAL_STAMP_TOKEN = process.env.OMNIROUTE_PEER_STAMP_TOKEN;

test.after(() => {
  if (ORIGINAL_STAMP_TOKEN === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = ORIGINAL_STAMP_TOKEN;
});

const withOwnedHeaders = (extra: Record<string, string> = {}) => ({
  ...Object.fromEntries(SERVER_OWNED_HEADERS.map((name: string) => [name, "from-the-request"])),
  ...extra,
});

test("the list has every header the authz pipeline writes", () => {
  for (const name of AUTHZ_TRUSTED_HEADERS) assert.ok(SERVER_OWNED_HEADERS.includes(name), name);
});

test("the list has the names the installed Next.js uses", () => {
  const names = [
    nextConstants.PRERENDER_REVALIDATE_HEADER,
    nextConstants.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER,
  ];
  for (const name of names) {
    assert.equal(typeof name, "string");
    assert.ok(SERVER_OWNED_HEADERS.includes(name), name);
  }
});

test("a request keeps its own headers and loses the server's", () => {
  const req = {
    headers: withOwnedHeaders({ authorization: "Bearer example", "x-request-id": "req-1" }),
    socket: { remoteAddress: "203.0.113.99" },
  };
  stampPeerIp(req);
  for (const name of SERVER_OWNED_HEADERS) assert.equal(name in req.headers, false, name);
  assert.equal(req.headers.authorization, "Bearer example");
  assert.equal(req.headers["x-request-id"], "req-1");
});

test("the server's headers are dropped when the peer address is unknown", () => {
  const req = { headers: withOwnedHeaders(), socket: undefined };
  stampPeerIp(req);
  assert.deepEqual(req.headers, {});
});

test("over HTTP the listener never sees them, in any letter case or repeated", async () => {
  let seen: http.IncomingHttpHeaders = {};
  const server = http.createServer(
    wrapRequestListenerWithPeerStamp((req: http.IncomingMessage, res: http.ServerResponse) => {
      seen = req.headers;
      res.end();
    })
  );
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address() as AddressInfo;
    const headers: Record<string, string | string[]> = { "x-request-id": "req-2" };
    for (const name of SERVER_OWNED_HEADERS) headers[name.toUpperCase()] = ["one", "two"];
    await new Promise<void>((resolve, reject) => {
      const request = http.get({ host: "127.0.0.1", port, headers, agent: false }, (res) => {
        res.resume();
        res.on("end", resolve);
      });
      request.on("error", reject);
    });
    for (const name of SERVER_OWNED_HEADERS) assert.equal(seen[name], undefined, name);
    assert.equal(seen["x-request-id"], "req-2");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
