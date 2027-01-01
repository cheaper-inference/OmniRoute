import assert from "node:assert/strict";
import test from "node:test";
import { get } from "../../src/shared/utils/api.ts";

test("the API error keeps the full parsed body alongside its nested message", async (t) => {
  const body = { error: { message: "Try again", details: [{ retryAfter: 5 }] } };
  t.mock.method(globalThis, "fetch", async () => Response.json(body, { status: 429 }));
  await assert.rejects(get("/sample"), (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.equal(error.message, "Try again");
    assert.ok("status" in error && "data" in error);
    assert.equal(error.status, 429);
    assert.deepEqual(error.data, body);
    return true;
  });
});

test("an empty error body keeps null data and the HTTP status in the fallback", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
  await assert.rejects(get("/sample"), {
    message: "An error occurred (HTTP 503)",
    status: 503,
    data: null,
  });
});
