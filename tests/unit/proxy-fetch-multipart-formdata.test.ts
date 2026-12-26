import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { Socket } from "node:net";
import test from "node:test";

import { Agent, buildConnector, fetch as undiciFetch } from "undici";

import { clearDispatcherCache } from "../../open-sse/utils/proxyDispatcher.ts";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import type { FetchWithDispatcher } from "../../open-sse/utils/proxyFetchTransportSupport.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const directHost = "direct-multipart.invalid";
const proxyHost = "proxied-multipart.invalid";

test.before(() => {
  process.env.NO_PROXY = directHost;
  process.env.ENABLE_TLS_FINGERPRINT = "false";
});

test.after(() => resetDbInstance());

for (const route of ["direct", "proxy"] as const) {
  test(`Node FormData is sent as multipart over the ${route} Undici transport`, async () => {
    const origin = createServer((req, res) => {
      res.setHeader("content-type", req.headers["content-type"] ?? "");
      req.pipe(res);
    });
    const sockets = new Set<Socket>();
    let tunnels = 0;
    origin.on("connection", (socket) => {
      sockets.add(socket);
      socket.once("close", () => sockets.delete(socket));
    });
    origin.on("connect", (request, socket, head) => {
      if (request.url !== `${proxyHost}:80`) {
        socket.destroy();
        return;
      }
      tunnels++;
      socket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
      if (head.length) socket.unshift(head);
      origin.emit("connection", socket);
    });
    await new Promise<void>((resolve) => origin.listen(0, "127.0.0.1", resolve));

    const address = origin.address();
    assert.ok(address && typeof address !== "string");
    const connect = buildConnector({});
    const dispatcher = new Agent({
      connect: (options, callback) => connect({ ...options, hostname: "127.0.0.1" }, callback),
    });
    try {
      const bytes = Uint8Array.of(0, 13, 10, 128, 255);
      const body = new FormData();
      body.append("model", "test-model");
      body.append("tag", "primeiro");
      body.append("tag", "último");
      body.append("file", new Blob([bytes], { type: "audio/wav" }), "sample.wav");
      const options = { method: "POST", body, signal: AbortSignal.timeout(15_000) };
      const recordTraffic = () => {};
      const response =
        route === "direct"
          ? await proxyFetch(`http://${directHost}:${address.port}/transcribe`, options, {
              undiciFetch: (input, init) =>
                (undiciFetch as unknown as FetchWithDispatcher)(input, { ...init, dispatcher }),
              nativeFetch: async () => assert.fail("expected the direct Undici transport"),
              recordTraffic,
            })
          : await runWithProxyContext(
              `http://127.0.0.1:${address.port}`,
              () => proxyFetch(`http://${proxyHost}/transcribe`, options, { recordTraffic }),
              { noFastFail: true }
            );

      assert.equal(tunnels, route === "proxy" ? 1 : 0);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
      const form = await response.formData();
      assert.equal(form.get("model"), "test-model");
      assert.deepEqual(form.getAll("tag"), ["primeiro", "último"]);
      const file = form.get("file");
      assert.ok(file instanceof File);
      assert.equal(file.name, "sample.wav");
      assert.equal(file.type, "audio/wav");
      assert.deepEqual(new Uint8Array(await file.arrayBuffer()), bytes);
    } finally {
      clearDispatcherCache();
      for (const socket of sockets) socket.destroy();
      await dispatcher.destroy();
      await new Promise<void>((resolve) => origin.close(() => resolve()));
    }
  });
}
