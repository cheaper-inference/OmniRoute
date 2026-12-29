import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const {
  DEFAULT_REQUEST_TIMEOUT_MS,
  buildReadinessUrl,
} = require("../../electron/lib/serverReadiness");

// Regression guard: Electron pins the embedded Next.js server to HOSTNAME: "127.0.0.1"
// (IPv4-only). Probing "http://localhost:<port>" on Windows resolves IPv6 "::1" first
// and stalls ~2s waiting for TCP fallback to 127.0.0.1, exceeding the old 2000ms probe
// timeout and causing false "Server is unreachable" / watchdog restarts. The window
// itself stays on localhost: the dashboard's auth_token cookie and localStorage belong
// to that origin.
describe("Electron IPv4 loopback readiness", () => {
  const mainSource = readFileSync(resolve(join(process.cwd(), "electron/main.js")), "utf-8");

  it("getServerUrl stays on localhost (the window origin)", () => {
    const match = mainSource.match(/const getServerUrl\s*=\s*\(\)\s*=>[^\n;]+/);
    assert.ok(match, "getServerUrl definition not found in electron/main.js");
    assert.match(match[0], /http:\/\/localhost:\$\{serverPort\}/);
    assert.doesNotMatch(match[0], /127\.0\.0\.1/);
  });

  it("probes readiness and health on 127.0.0.1 instead of localhost", () => {
    assert.match(
      mainSource,
      /const getProbeBaseUrl = \(\) => remoteServerUrl \|\| `http:\/\/127\.0\.0\.1:\$\{serverPort\}`;/
    );
    assert.match(
      mainSource,
      /const getServerReadinessUrl = \(\) => buildReadinessUrl\(getProbeBaseUrl\(\)\);/
    );
    assert.match(
      mainSource,
      /waitForServer\(buildReadinessUrl\(`http:\/\/127\.0\.0\.1:\$\{port\}`\), timeoutMs\)/
    );
    assert.doesNotMatch(mainSource, /buildReadinessUrl\(`http:\/\/localhost:/);
  });

  it("uses at least a 5000ms default readiness probe timeout", () => {
    assert.ok(
      DEFAULT_REQUEST_TIMEOUT_MS >= 5000,
      `Expected DEFAULT_REQUEST_TIMEOUT_MS >= 5000, got ${DEFAULT_REQUEST_TIMEOUT_MS}`
    );
    assert.equal(
      buildReadinessUrl("http://127.0.0.1:20128"),
      "http://127.0.0.1:20128/api/health/ping"
    );
  });
});
