import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import test from "node:test";

const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { sendAntigravityRequest, toSafeAntigravityLog } =
  await import("../../open-sse/executors/antigravity/executeAttempt.ts");
const {
  clearAntigravityVersionCaches,
  seedAntigravityCliVersionCache,
  seedAntigravityIdeVersionCache,
} = await import("../../open-sse/services/antigravityVersion.ts");

type ReceivedRequest = { headers: http.IncomingHttpHeaders; rawHeaderNames: string[] };

/** A local server that records the headers of each request exactly as they arrived. */
async function startRecordingServer(): Promise<{
  url: string;
  received: ReceivedRequest[];
  close: () => Promise<void>;
}> {
  const received: ReceivedRequest[] = [];
  const server = http.createServer((req, res) => {
    received.push({
      headers: req.headers,
      rawHeaderNames: req.rawHeaders.filter((_, index) => index % 2 === 0),
    });
    req.resume();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ response: { candidates: [] } }));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${port}/v1internal:generateContent`,
    received,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

test.afterEach(() => {
  clearAntigravityVersionCaches();
});

for (const profile of ["ide", "cli"] as const) {
  test(`the ${profile} profile's content request arrives with the client's header set`, async () => {
    seedAntigravityIdeVersionCache("2.38.0");
    seedAntigravityCliVersionCache("1.5.25");
    const server = await startRecordingServer();
    try {
      const credentials = {
        accessToken: "wire-test-token",
        connectionId: "wire-test-account",
        providerSpecificData: { clientProfile: profile },
      };
      const headers = new AntigravityExecutor().buildHeaders(credentials, false);
      const { response } = await sendAntigravityRequest(
        profile === "cli" ? "agy" : "antigravity",
        server.url,
        "gemini-4-neon-high",
        // A caller-supplied quota project must not reach the wire either.
        { ...headers, "x-goog-user-project": "fixture-quota-project" },
        { model: "gemini-4-neon-high", project: "fixture-quota-project", request: {} },
        credentials,
        false,
        undefined,
        toSafeAntigravityLog(null),
        0,
        { value: 0 },
        "wire-headers-test"
      );
      await response.arrayBuffer();

      assert.equal(server.received.length, 1);
      const { headers: wire, rawHeaderNames } = server.received[0];
      assert.match(
        wire["user-agent"] ?? "",
        profile === "cli"
          ? /^antigravity\/cli\/1\.5\.25 \(aidev_client; os_type=[^;]+; arch=[^;]+; cl=1036773067; auth_method=consumer\)$/
          : /^antigravity\/hub\/2\.38\.0 \(aidev_client; os_type=darwin; arch=arm64; cl=1036773067\)$/
      );
      assert.equal(wire["accept-encoding"], "gzip");
      assert.equal(wire["content-type"], "application/json");
      assert.equal(wire.authorization, "Bearer wire-test-token");
      for (const absent of ["x-goog-user-project", "x-goog-api-client", "client-metadata"]) {
        assert.equal(wire[absent], undefined, `${absent} must not be sent`);
      }
      // The profiles set no Accept header, as the Go client sends none. Node's fetch cannot
      // omit it: the Fetch standard makes it add `Accept: */*`. That default, and not the old
      // `text/event-stream`, is what arrives. Sending no Accept at all needs a transport that
      // does not go through fetch.
      assert.equal(wire.accept, "*/*");
      assert.equal(
        rawHeaderNames.filter((name) => name.toLowerCase() === "accept").length,
        1,
        "exactly one Accept header, the fetch default"
      );
    } finally {
      await server.close();
    }
  });
}
