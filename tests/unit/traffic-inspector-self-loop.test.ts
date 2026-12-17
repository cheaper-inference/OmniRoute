/**
 * The Traffic Inspector HTTP-proxy listener must refuse a request that targets its own loopback
 * port. Before the fix, that request re-entered the handler again and again, and each hop
 * pushed a buffer entry and held a socket.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/traffic-inspector-self-loop.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import { startHttpProxyServer } from "../../src/mitm/inspector/httpProxyServer.ts";
import { globalTrafficBuffer } from "../../src/mitm/inspector/buffer.ts";
import type { WsEvent } from "../../src/mitm/inspector/types.ts";

test("a request that targets the listener's own loopback port gets 508 and one buffer entry", async () => {
  const handle = await startHttpProxyServer(0);
  const events: WsEvent[] = [];
  const unsubscribe = globalTrafficBuffer.subscribe((ev) => events.push(ev));
  try {
    const before = globalTrafficBuffer.size();
    const status = await new Promise<number | string>((resolve) => {
      const req = http.request(
        {
          host: "127.0.0.1",
          port: handle.port,
          method: "GET",
          path: `http://127.0.0.1:${handle.port}/loop`,
          headers: { host: `127.0.0.1:${handle.port}` },
        },
        (res) => {
          res.resume();
          resolve(res.statusCode ?? "no-status");
        }
      );
      req.on("error", (e) => resolve(e.code || "error"));
      req.setTimeout(5000, () => {
        req.destroy();
        resolve("timeout");
      });
      req.end();
    });
    assert.equal(status, 508, "a self-loop must be refused with 508");
    const added = globalTrafficBuffer.size() - before;
    assert.ok(added <= 1, `a self-loop must not re-enter the handler; buffer grew by ${added}`);
    const loopHost = `127.0.0.1:${handle.port}`;
    const created = events.find((ev) => ev.type === "new" && ev.data.host === loopHost);
    assert.ok(created && created.type === "new", "the self-loop request is in the buffer");
    const finished = events.find((ev) => ev.type === "update" && ev.data.id === created.data.id);
    assert.ok(finished && finished.type === "update", "the live view gets an update for the 508");
    assert.equal(finished.data.status, 508);
    assert.equal(globalTrafficBuffer.get(created.data.id)?.status, 508);
  } finally {
    unsubscribe();
    await handle.stop();
  }
});

test("an honest request to another local port is still forwarded, not refused", async () => {
  const upstream = http.createServer((_req, res) => res.end("upstream-ok"));
  await new Promise<void>((resolve) => upstream.listen(0, "127.0.0.1", () => resolve()));
  const upstreamPort = (upstream.address() as { port: number }).port;
  const handle = await startHttpProxyServer(0);
  try {
    const { status, body } = await new Promise<{ status: number; body: string }>(
      (resolve, reject) => {
        const req = http.request(
          {
            host: "127.0.0.1",
            port: handle.port,
            method: "GET",
            path: `http://127.0.0.1:${upstreamPort}/ok`,
            headers: { host: `127.0.0.1:${upstreamPort}` },
          },
          (res) => {
            let data = "";
            res.on("data", (c) => (data += c));
            res.on("end", () => resolve({ status: res.statusCode ?? 0, body: data }));
          }
        );
        req.on("error", reject);
        req.end();
      }
    );
    assert.notEqual(status, 508, "a request to another port must not be treated as a self-loop");
    assert.equal(body, "upstream-ok");
  } finally {
    await handle.stop();
    upstream.close();
  }
});
