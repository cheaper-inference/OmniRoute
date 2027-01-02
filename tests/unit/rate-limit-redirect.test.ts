import test from "node:test";
import assert from "node:assert/strict";

import { GET, POST } from "../../src/app/api/rate-limit/route.ts";

for (const [method, handler] of [
  ["GET", GET],
  ["POST", POST],
] as const) {
  test(`${method} redirects the legacy rate limit path without consuming the request`, async () => {
    const origin = "https://example.test:8443";
    const query = "?provider=one%2Ftwo&provider=three";
    const request = new Request(`${origin}/api/rate-limit${query}`, {
      method,
      body: method === "POST" ? JSON.stringify({ limit: 3 }) : undefined,
    });

    const response = await handler(request);

    assert.equal(response.status, 308);
    assert.equal(response.headers.get("location"), `${origin}/api/rate-limits${query}`);
    assert.equal(request.bodyUsed, false);
  });
}
