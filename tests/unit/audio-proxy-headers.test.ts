import assert from "node:assert/strict";
import test from "node:test";
import { proxyResponseHeaders } from "../../src/app/api/v1/_shared/audioProxyHeaders.ts";
import { CORS_HEADERS } from "../../src/shared/utils/cors.ts";

test("audio proxies preserve CORS and select only nonempty headers from each provider's list", () => {
  const upstream = new Response(null, {
    headers: {
      "request-id": "one",
      "x-request-id": "two",
      "retry-after": "",
      "access-control-allow-origin": "https://example.org",
    },
  });
  for (const name of ["request-id", "x-request-id"]) {
    const headers = proxyResponseHeaders(upstream, [name, "retry-after", "content-type"]);
    const expected = new Headers(CORS_HEADERS);
    expected.set(name, name === "request-id" ? "one" : "two");
    assert.deepEqual([...headers], [...expected]);
  }
});
