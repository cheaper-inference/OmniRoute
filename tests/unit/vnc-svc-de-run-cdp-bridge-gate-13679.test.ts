import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const CDP_BRIDGE_RUN = path.join(REPO_ROOT, "docker/vnc-browser/chromium/svc-cdp-bridge-run");
const DOCKERFILE = path.join(REPO_ROOT, "docker/vnc-browser/chromium/Dockerfile");

// #13679 item #10 (residual gap): the old svc-de-run unconditionally spawned
// cdp-bridge.py on every container start, even though CDP_BRIDGE_TOKEN may be
// unset (in which case cdp-bridge.py's has_valid_token() fails closed for
// every caller anyway, per #12571) — the process still binds 0.0.0.0:9223
// and accepts+drops connections for no reason. Gate the spawn behind the
// token actually being configured so an unconfigured container does not run
// a debug listener at all.
//
// The refreshed linuxserver/chromium base no longer ships `svc-de`, so the
// bridge now runs as its own registered s6-rc longrun instead of replacing
// that base service.

function readScript(): string {
  return fs.readFileSync(CDP_BRIDGE_RUN, "utf8");
}

test("svc-cdp-bridge-run only starts the CDP bridge when CDP_BRIDGE_TOKEN is configured", () => {
  const script = readScript();
  const lines = script.split("\n");
  const launchIndex = lines.findIndex(
    (line) => !/^\s*#/.test(line) && line.includes("cdp-bridge.py")
  );
  assert.notEqual(launchIndex, -1, "expected a bridge launch");

  const guard = script.match(
    /if \[ -z "\$\{CDP_BRIDGE_TOKEN:-\}" \]; then\n  echo [^\n]+\n  exec sleep infinity\nfi/
  );
  assert.ok(guard?.index !== undefined, "expected a token-configured guard before the launch");
  assert.ok(
    guard.index < script.indexOf("cdp-bridge.py", guard.index + guard[0].length),
    "the token guard must precede the bridge launch"
  );
});

test("the Chromium image registers the CDP bridge s6 service", () => {
  const dockerfile = fs.readFileSync(DOCKERFILE, "utf8");
  assert.match(
    dockerfile,
    /COPY svc-cdp-bridge-run \/etc\/s6-overlay\/s6-rc\.d\/svc-cdp-bridge\/run/
  );
  assert.match(dockerfile, /svc-cdp-bridge\/type/);
  assert.match(dockerfile, /user\/contents\.d\/svc-cdp-bridge/);
  assert.doesNotMatch(dockerfile, /svc-de-run|\/s6-rc\.d\/svc-de\//);
});
