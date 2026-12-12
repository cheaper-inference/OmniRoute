import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { getRadarFeedBaseUrl, trimTrailingSlashes } from "../../src/lib/radar/feedBaseUrl.ts";

test.afterEach(() => {
  delete process.env.RADAR_FEED_URL;
});

test("trimTrailingSlashes drops every trailing slash and keeps the rest", () => {
  assert.equal(trimTrailingSlashes("https://feed.example.com///"), "https://feed.example.com");
  assert.equal(trimTrailingSlashes("https://feed.example.com/v1/"), "https://feed.example.com/v1");
  assert.equal(trimTrailingSlashes("https://feed.example.com"), "https://feed.example.com");
  assert.equal(trimTrailingSlashes("///"), "");
  assert.equal(trimTrailingSlashes(""), "");
});

test("trimTrailingSlashes stays linear on a long run of slashes", () => {
  const input = `https://feed.example.com${"/".repeat(200_000)}x${"/".repeat(200_000)}`;
  const started = performance.now();
  assert.equal(trimTrailingSlashes(input), input.slice(0, input.length - 200_000));
  assert.ok(performance.now() - started < 1000);
});

test("the feed base URL comes from RADAR_FEED_URL, else the public feed", () => {
  assert.equal(getRadarFeedBaseUrl(), "https://radar.omniroute.online");
  process.env.RADAR_FEED_URL = "";
  assert.equal(getRadarFeedBaseUrl(), "https://radar.omniroute.online");
  process.env.RADAR_FEED_URL = "https://mirror.example.com//";
  assert.equal(getRadarFeedBaseUrl(), "https://mirror.example.com");
});

test("every Radar feed request resolves the base URL through the shared helper", () => {
  for (const file of [
    "src/lib/radar/referralsSync.ts",
    "src/lib/radar/starFeedRequest.ts",
    "src/lib/radar/starGateStatus.ts",
    "src/lib/radar/starPass.ts",
  ]) {
    const source = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
    assert.match(source, /getRadarFeedBaseUrl\(\)/, file);
    assert.doesNotMatch(source, /process\.env\.RADAR_FEED_URL|\.replace\(\/\\\/\+\$\//, file);
  }
});
