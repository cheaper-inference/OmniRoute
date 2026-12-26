/**
 * Unit tests for src/shared/services/claudeGatewayUrls.ts (#22815): which Claude Code base URLs
 * are OmniRoute's own, and the record of the URLs OmniRoute wrote.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-gateway-urls-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
const recordFile = path.join(dataDir, "cli-tools", "claude-gateway-urls.json");

const {
  canonicalClaudeBaseUrl,
  isClaudeSettingsConnectedToOmniRoute,
  isOmniRouteClaudeBaseUrl,
  readRecordedClaudeGatewayUrls,
  recordClaudeGatewayUrl,
  recordClaudeGatewayUrlFromSettings,
} = await import("../../src/shared/services/claudeGatewayUrls.ts");

test.beforeEach(() => fs.rmSync(recordFile, { force: true }));

test.after(() => {
  fs.rmSync(dataDir, { recursive: true, force: true });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

const LOCAL = { recordedUrls: [], apiPort: 20128 };

test("canonicalClaudeBaseUrl gives one form per URL and rejects non-HTTP values", () => {
  assert.equal(canonicalClaudeBaseUrl("  HTTP://LocalHost:20128/ "), "http://localhost:20128");
  assert.equal(canonicalClaudeBaseUrl("https://gw.example:443/root//"), "https://gw.example/root");
  assert.equal(canonicalClaudeBaseUrl("https://gw.example/?a=1#x"), "https://gw.example");
  assert.equal(canonicalClaudeBaseUrl("ftp://gw.example"), null);
  assert.equal(canonicalClaudeBaseUrl("not a url"), null);
  assert.equal(canonicalClaudeBaseUrl(""), null);
  assert.equal(canonicalClaudeBaseUrl(undefined), null);
  assert.equal(canonicalClaudeBaseUrl(42), null);
});

test("a loopback URL on the API port is OmniRoute's, on another port it is not", () => {
  for (const url of ["http://localhost:20128", "http://127.0.0.1:20128/", "http://[::1]:20128"]) {
    assert.equal(isOmniRouteClaudeBaseUrl(url, LOCAL), true, url);
  }
  assert.equal(isOmniRouteClaudeBaseUrl("http://localhost:3000", LOCAL), false);
  assert.equal(
    isOmniRouteClaudeBaseUrl("http://localhost:3000", { ...LOCAL, apiPort: 3000 }),
    true
  );
});

test("the user's own provider URL is not OmniRoute's (#22815)", () => {
  assert.equal(isOmniRouteClaudeBaseUrl("https://api.my-provider.example", LOCAL), false);
  assert.equal(isOmniRouteClaudeBaseUrl("", LOCAL), false);
  assert.equal(isOmniRouteClaudeBaseUrl(null, LOCAL), false);
});

test("a remote URL counts once OmniRoute recorded writing it, in any equivalent spelling", () => {
  const context = { recordedUrls: ["https://gw.example/"], apiPort: 20128 };
  assert.equal(isOmniRouteClaudeBaseUrl("https://GW.example", context), true);
  assert.equal(isOmniRouteClaudeBaseUrl("https://gw.example:443/", context), true);
  assert.equal(isOmniRouteClaudeBaseUrl("https://other.example", context), false);
});

test("recordClaudeGatewayUrl keeps the URLs newest first, once each", () => {
  assert.deepEqual(readRecordedClaudeGatewayUrls(), [], "no record yet");
  recordClaudeGatewayUrl("https://a.example/");
  recordClaudeGatewayUrl("https://b.example");
  recordClaudeGatewayUrl("HTTPS://A.EXAMPLE");
  assert.deepEqual(readRecordedClaudeGatewayUrls(), ["https://a.example", "https://b.example"]);
  assert.equal(isOmniRouteClaudeBaseUrl("https://b.example"), true, "default context reads it");
});

test("recordClaudeGatewayUrl ignores values that are not URLs", () => {
  recordClaudeGatewayUrl("");
  recordClaudeGatewayUrl(undefined);
  recordClaudeGatewayUrl("not a url");
  assert.equal(fs.existsSync(recordFile), false);
});

test("the record keeps at most 20 URLs, dropping the oldest", () => {
  for (let index = 0; index < 25; index += 1) recordClaudeGatewayUrl(`https://gw-${index}.example`);
  const urls = readRecordedClaudeGatewayUrls();
  assert.equal(urls.length, 20);
  assert.equal(urls[0], "https://gw-24.example");
  assert.equal(urls.includes("https://gw-4.example"), false);
});

test("a corrupt or foreign record reads as empty and is replaced on the next write", () => {
  fs.mkdirSync(path.dirname(recordFile), { recursive: true });
  fs.writeFileSync(recordFile, "{ not json");
  assert.deepEqual(readRecordedClaudeGatewayUrls(), []);
  fs.writeFileSync(recordFile, JSON.stringify({ urls: "https://gw.example" }));
  assert.deepEqual(readRecordedClaudeGatewayUrls(), []);
  recordClaudeGatewayUrl("https://gw.example");
  assert.deepEqual(readRecordedClaudeGatewayUrls(), ["https://gw.example"]);
});

test("recordClaudeGatewayUrlFromSettings records the base URL of a written settings.json", () => {
  recordClaudeGatewayUrlFromSettings(
    JSON.stringify({ env: { ANTHROPIC_BASE_URL: "https://gw.example", OTHER: "1" } })
  );
  recordClaudeGatewayUrlFromSettings("{ not json");
  recordClaudeGatewayUrlFromSettings(JSON.stringify({ env: {} }));
  assert.deepEqual(readRecordedClaudeGatewayUrls(), ["https://gw.example"]);
});

test("isClaudeSettingsConnectedToOmniRoute reads env.ANTHROPIC_BASE_URL of a settings document", () => {
  const context = { recordedUrls: ["https://gw.example"], apiPort: 20128 };
  assert.equal(
    isClaudeSettingsConnectedToOmniRoute(
      { env: { ANTHROPIC_BASE_URL: "https://gw.example" } },
      context
    ),
    true
  );
  assert.equal(
    isClaudeSettingsConnectedToOmniRoute(
      { env: { ANTHROPIC_BASE_URL: "https://api.my-provider.example" } },
      context
    ),
    false
  );
  assert.equal(isClaudeSettingsConnectedToOmniRoute({}, context), false);
  assert.equal(isClaudeSettingsConnectedToOmniRoute(null, context), false);
});
