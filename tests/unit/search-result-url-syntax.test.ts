import test from "node:test";
import assert from "node:assert/strict";
import { validSearchResultUrl } from "../../open-sse/handlers/search/resultFilters.ts";

test("rejects raw authority markers that the URL parser would erase", () => {
  for (const link of ["https://@example.com/reference", "https://example.com:/reference"]) {
    assert.equal(validSearchResultUrl(link), false);
  }
  for (const link of [
    "https://example.com/reference@part",
    "https://example.com:8443/reference",
    "http://[2001:db8::1]/reference",
  ]) {
    assert.equal(validSearchResultUrl(link), true);
  }
});
