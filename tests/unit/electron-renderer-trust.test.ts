/**
 * Trust boundary of the Electron main process (electron/lib/rendererTrust.js + electron/main.js):
 * localhost resolves to IPv4 loopback only, the dashboard window stays on the app origin, and IPC
 * answers only the app's top-level frame or the remote-server prompt window.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const {
  navigationDecision,
  isTrustedAppSender,
  isSenderWindow,
} = require("../../electron/lib/rendererTrust");

const electronDir = join(import.meta.dirname, "../../electron");
const mainSource = readFileSync(join(electronDir, "main.js"), "utf8");
const preloadSource = readFileSync(join(electronDir, "preload.js"), "utf8");
const APP = "http://localhost:20128";

function setupIpcBody(): string {
  const start = mainSource.indexOf("function setupIpcHandlers() {");
  assert.ok(start > 0, "setupIpcHandlers not found");
  const end = mainSource.indexOf("\n}\n", start);
  return mainSource.slice(start, end);
}

describe("navigationDecision", () => {
  it("allows the app origin, any path", () => {
    assert.equal(navigationDecision("http://localhost:20128/dashboard?x=1", APP), "allow");
    assert.equal(navigationDecision("http://localhost:20128/", APP), "allow");
  });

  it("sends other http(s) origins to the system browser", () => {
    assert.equal(navigationDecision("https://example.com/", APP), "external");
    assert.equal(navigationDecision("http://localhost:20129/", APP), "external");
    assert.equal(navigationDecision("http://127.0.0.1:20128/", APP), "external");
    assert.equal(navigationDecision("https://localhost:20128/", APP), "external");
  });

  it("blocks every other scheme and malformed URLs", () => {
    for (const url of [
      "file:///etc/passwd",
      "javascript:alert(1)",
      "data:text/html,x",
      "",
      "not a url",
    ]) {
      assert.equal(navigationDecision(url, APP), "block", url);
    }
  });

  it("follows a remote server origin", () => {
    const remote = "https://omniroute.example.com";
    assert.equal(navigationDecision("https://omniroute.example.com/dashboard", remote), "allow");
    assert.equal(navigationDecision(`${APP}/dashboard`, remote), "external");
  });
});

describe("isTrustedAppSender", () => {
  const frame = (url: string, parent: unknown = null) => ({ senderFrame: { url, parent } });

  it("accepts a top-level frame on the app origin", () => {
    assert.equal(isTrustedAppSender(frame(`${APP}/dashboard`), APP), true);
  });

  it("refuses subframes, other origins and missing frames", () => {
    assert.equal(isTrustedAppSender(frame(`${APP}/embed`, { url: APP }), APP), false);
    assert.equal(isTrustedAppSender(frame("https://example.com/"), APP), false);
    assert.equal(isTrustedAppSender(frame("http://127.0.0.1:20128/"), APP), false);
    assert.equal(isTrustedAppSender(frame("file:///tmp/x.html"), APP), false);
    assert.equal(isTrustedAppSender({ senderFrame: null }, APP), false);
    assert.equal(isTrustedAppSender({}, APP), false);
    assert.equal(isTrustedAppSender(undefined, APP), false);
  });
});

describe("isSenderWindow", () => {
  const webContents = {};
  const window = { webContents, isDestroyed: () => false };

  it("accepts only the given window's web contents", () => {
    assert.equal(isSenderWindow({ sender: webContents }, window), true);
    assert.equal(isSenderWindow({ sender: {} }, window), false);
  });

  it("refuses a closed or destroyed window", () => {
    assert.equal(isSenderWindow({ sender: webContents }, null), false);
    assert.equal(
      isSenderWindow({ sender: webContents }, { ...window, isDestroyed: () => true }),
      false
    );
    assert.equal(isSenderWindow(undefined, window), false);
  });
});

describe("electron/main.js wiring", () => {
  it("maps localhost to IPv4 loopback before the app is ready", () => {
    assert.match(mainSource, /const LOCALHOST_RESOLVER_RULE = "MAP localhost 127\.0\.0\.1";/);
    const switchAt = mainSource.indexOf(
      'app.commandLine.appendSwitch("host-resolver-rules", LOCALHOST_RESOLVER_RULE);'
    );
    assert.ok(switchAt > 0, "host-resolver-rules switch missing");
    assert.ok(switchAt < mainSource.indexOf("app.whenReady()"), "switch must be set before ready");
  });

  it("guards main-frame navigations and redirects of the dashboard window", () => {
    assert.match(mainSource, /window\.webContents\.on\("will-navigate", guardNavigation\);/);
    assert.match(mainSource, /window\.webContents\.on\("will-redirect", guardNavigation\);/);
    assert.match(mainSource, /navigationDecision\(target, getServerUrl\(\)\)/);
  });

  it("registers no IPC channel without a sender check", () => {
    const body = setupIpcBody();
    assert.doesNotMatch(body, /ipcMain\./);
    const registered = [...body.matchAll(/\b(appHandle|appOn|promptHandle|promptOn)\("([^"]+)"/g)];
    const byChannel = new Map(registered.map(([, wrapper, channel]) => [channel, wrapper]));
    assert.equal(byChannel.size, registered.length, "a channel is registered twice");

    for (const [channel, wrapper] of byChannel) {
      const promptChannel = channel.startsWith("remote-server-prompt:");
      assert.equal(wrapper.startsWith("prompt"), promptChannel, `${channel} uses ${wrapper}`);
    }

    const whitelisted = new Set(
      [...preloadSource.matchAll(/"([a-z-]+(?::[a-z-]+)?)"/g)]
        .map(([, name]) => name)
        .filter((name) => byChannel.has(name) || /^(window-|remote-server-prompt:)/.test(name))
    );
    for (const channel of whitelisted) {
      assert.ok(byChannel.has(channel), `preload channel ${channel} has no guarded handler`);
    }
  });

  it("ships the trust module in the packaged app", () => {
    const pkg = JSON.parse(readFileSync(join(electronDir, "package.json"), "utf8"));
    assert.ok(pkg.build.files.includes("lib/rendererTrust.js"));
  });
});
