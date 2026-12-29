import assert from "node:assert/strict";
import test from "node:test";

import { parseListFilters } from "../../src/app/api/tools/traffic-inspector/listFilters";

test("list filters use the last value for repeated fields and ignore unknown fields", () => {
  const request = new Request(
    "https://example.com/?profile=all&status=bad&status=2xx&host=example.com&other=x"
  );
  assert.deepEqual(parseListFilters(request), {
    profile: "all",
    status: "2xx",
    host: "example.com",
    agent: undefined,
    source: undefined,
    sessionId: undefined,
  });
});

test("invalid list filters return a JSON 400", async () => {
  const result = parseListFilters(new Request("https://example.com/?status=bad"));
  assert.ok(result instanceof Response);
  assert.equal(result.status, 400);
  assert.equal(result.headers.get("content-type"), "application/json");
  assert.ok((await result.json()).error);
});
