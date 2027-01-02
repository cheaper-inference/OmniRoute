import assert from "node:assert/strict";
import test from "node:test";

import { POST } from "../../src/app/api/playground/presets/route.ts";
import { PUT } from "../../src/app/api/playground/presets/[id]/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const id = "123e4567-e89b-42d3-a456-426614174000";

for (const method of ["POST", "PUT"]) {
  test(`${method} reports the first preset body issue with the route's allowed methods`, async () => {
    for (const [body, expected] of [
      ["{", /^Invalid JSON body$/],
      ["null", /^body: /],
      [JSON.stringify({ name: "", model: "" }), /^name: /],
    ] as const) {
      const url = "http://localhost/api/playground/presets" + (method === "PUT" ? "/" + id : "");
      const request = new Request(url, {
        method,
        body,
        headers: { "content-type": "application/json" },
      });
      const response =
        method === "POST"
          ? await POST(request)
          : await PUT(request, { params: Promise.resolve({ id }) });
      assert.equal(response.status, 400);
      assert.equal(
        response.headers.get("access-control-allow-methods"),
        method === "POST" ? "GET, POST, OPTIONS" : "GET, PUT, DELETE, OPTIONS"
      );
      const payload = await response.json();
      assert.match(payload.error.message, expected);
      assert.doesNotMatch(payload.error.message, /model:/);
    }
  });
}
