import assert from "node:assert/strict";
import test from "node:test";

import { withSelectedConnectionHeader } from "../../src/sse/handlers/chat/selectedConnectionHeader.ts";

const header = "X-OmniRoute-Account-Fallback-Reasons";

test("the first eight positions bound fallback reasons before filtering", () => {
  const accountFallbackReasons = Object.freeze([
    " Capacity ",
    "unknown",
    "HTTP_100",
    "http_600",
    "http_099",
    "capacity",
    "",
    " HTTP_599 ",
    "upstream_error",
  ]);
  const result = withSelectedConnectionHeader(new Response(), null, { accountFallbackReasons });
  assert.equal(result.headers.get(header), "capacity,http_100,capacity,http_599");
});

test("no recognized reasons leaves an immutable response untouched", () => {
  const original = Response.redirect("https://example.org/");
  const result = withSelectedConnectionHeader(original, null, {
    accountFallbackReasons: ["other", "http_700"],
  });
  assert.equal(result, original);
  assert.equal(result.headers.has(header), false);
});
