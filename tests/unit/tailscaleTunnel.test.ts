import test from "node:test";
import assert from "node:assert/strict";
import {
  assertNothingBlocked,
  fake,
  publicEntry,
  removeDataDir,
  resetFake,
} from "../helpers/fakeTailscale.ts";

const tailscaleTunnel = await import("../../src/lib/tailscaleTunnel.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const dbCore = await import("../../src/lib/db/core.ts");
const mitmManager = await import("../../src/mitm/manager.ts");

test.beforeEach(() => {
  mitmManager.clearCachedPassword();
  resetFake();
});

// The code under test must never run or signal anything but the fake CLI.
test.afterEach(assertNothingBlocked);

test.after(() => {
  dbCore.resetDbInstance();
  mitmManager.clearCachedPassword();
  removeDataDir();
});

test("extractTailscaleAuthUrl and extractTailscaleEnableUrl parse login URLs", () => {
  assert.equal(
    tailscaleTunnel.extractTailscaleAuthUrl(
      "To authenticate, visit https://login.tailscale.com/a/demo-token in your browser."
    ),
    "https://login.tailscale.com/a/demo-token"
  );
  assert.equal(
    tailscaleTunnel.extractTailscaleEnableUrl(
      "Funnel is not enabled yet. Open https://login.tailscale.com/f/funnel-demo to continue."
    ),
    "https://login.tailscale.com/f/funnel-demo"
  );
});

test("getTailscaleUrlFromStatusPayload normalizes DNS names into HTTPS URLs", () => {
  assert.equal(
    tailscaleTunnel.getTailscaleUrlFromStatusPayload({
      Self: { DNSName: "omniroute-demo.tail123.ts.net." },
    }),
    "https://omniroute-demo.tail123.ts.net"
  );
});

test("getTailscaleTunnelStatus reflects a logged-in running funnel", async () => {
  fake.config = publicEntry(20128);

  const status = await tailscaleTunnel.getTailscaleTunnelStatus();

  assert.equal(status.installed, true);
  assert.equal(status.loggedIn, true);
  assert.equal(status.running, true);
  assert.equal(status.phase, "running");
  assert.equal(status.tunnelUrl, "https://omniroute-demo.tail123.ts.net");
  assert.equal(status.apiUrl, "https://omniroute-demo.tail123.ts.net/v1");
});

test("enableTailscaleTunnel returns an auth URL when login is still required", async () => {
  fake.backend = "NeedsLogin";

  const result = await tailscaleTunnel.enableTailscaleTunnel();

  assert.equal(result.success, false);
  assert.equal("needsLogin" in result, true);
  if ("needsLogin" in result) {
    assert.equal(result.authUrl, "https://login.tailscale.com/a/login-token");
  }
});

test("enableTailscaleTunnel returns the funnel enable URL when the tailnet has Funnel disabled", async () => {
  fake.onChange = () => ({
    stdout: "Funnel is not enabled. Continue at https://login.tailscale.com/f/funnel-token",
  });

  const result = await tailscaleTunnel.enableTailscaleTunnel();

  assert.equal(result.success, false);
  assert.equal("funnelNotEnabled" in result, true);
  if ("funnelNotEnabled" in result) {
    assert.equal(result.enableUrl, "https://login.tailscale.com/f/funnel-token");
  }
});

test("enableTailscaleTunnel stores the funnel URL and disableTailscaleTunnel clears it", async () => {
  const enabled = await tailscaleTunnel.enableTailscaleTunnel();
  const settingsAfterEnable = await settingsDb.getSettings();

  assert.equal(enabled.success, true);
  if (enabled.success) {
    assert.equal(enabled.tunnelUrl, "https://omniroute-demo.tail123.ts.net");
  }
  assert.equal(settingsAfterEnable.tailscaleEnabled, true);
  assert.equal(settingsAfterEnable.tailscaleUrl, "https://omniroute-demo.tail123.ts.net");

  const disabled = await tailscaleTunnel.disableTailscaleTunnel();
  const settingsAfterDisable = await settingsDb.getSettings();

  assert.equal(disabled.success, true);
  assert.equal(settingsAfterDisable.tailscaleEnabled, false);
  assert.equal(settingsAfterDisable.tailscaleUrl, "");
});
