/**
 * What OmniRoute does to port 443 of Tailscale when it opens and closes its Funnel: it changes its
 * own "/" entry, checks the result by reading it back, and leaves every other entry as it was.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import {
  addEntry,
  assertNothingBlocked,
  fake,
  HOST,
  HOST_443,
  isPublic,
  mounts,
  publicEntry,
  readState,
  removeDataDir,
  resetFake,
  tailscaleDir,
  webEntry,
  writeState,
} from "../helpers/fakeTailscale.ts";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const tunnel = await import("../../src/lib/tailscaleTunnel.ts");
const enableRoute = await import("../../src/app/api/tunnels/tailscale/enable/route.ts");
const disableRoute = await import("../../src/app/api/tunnels/tailscale/disable/route.ts");

const OFF = "funnel --https=443 --set-path=/ off";
const OPEN = "funnel --bg 20128";
const MAKE_PRIVATE = "serve --bg --https=443 --set-path=/ http://127.0.0.1:20128";
const REMOVE = "serve --https=443 --set-path=/ off";

test.beforeEach(async () => {
  resetFake();
  await settingsDb.updateSettings({ tailscaleEnabled: false, tailscaleUrl: "" });
});
test.afterEach(() => {
  process.env.API_PORT = "20128";
  assertNothingBlocked();
});
test.after(() => {
  core.resetDbInstance();
  removeDataDir();
});

async function wasOpened() {
  await settingsDb.updateSettings({ tailscaleEnabled: true, tailscaleUrl: `https://${HOST}` });
}
const isEnabled = async () => (await settingsDb.getSettings()).tailscaleEnabled;

const refusedWith = (status: number, text: RegExp) => (error: unknown) => {
  assert.equal((error as { status?: number }).status, status, String(error));
  assert.match(String((error as Error).message), text);
  return true;
};

// ── Opening ────────────────────────────────────────────────────────────────

test("opens the Funnel when nothing uses port 443", async () => {
  const result = await tunnel.enableTailscaleTunnel();

  assert.equal(result.success, true);
  assert.deepEqual(fake.changes, [OPEN]);
  assert.equal(result.status.running, true);
  assert.deepEqual(readState().funnelPorts, [20128]);
  assert.equal(await isEnabled(), true);
});

for (const [name, config] of [
  ["a public entry of another program", publicEntry(3000)],
  ["a private entry on another path", webEntry(3000, "/notes")],
  ["a forwarded TCP port", { TCP: { "443": { TCPForward: "127.0.0.1:22" } } }],
  ["an entry opened from another terminal", { Foreground: { session: webEntry(3000, "/notes") } }],
  [
    "an entry on / that is not a local port",
    {
      TCP: { "443": { HTTPS: true } },
      Web: { [HOST_443]: { Handlers: { "/": { Proxy: "http://192.168.1.9:20128" } } } },
    },
  ],
] as const) {
  test(`does not open the Funnel when port 443 has ${name}`, async () => {
    fake.config = structuredClone(config);

    await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(409, /already in use/));

    assert.deepEqual(fake.changes, []);
    assert.deepEqual(fake.config, config);
    assert.notEqual(await isEnabled(), true);
  });
}

test("an entry on another port does not stop the Funnel from opening", async () => {
  fake.config = { TCP: { "8443": { HTTPS: true } } };

  assert.equal((await tunnel.enableTailscaleTunnel()).success, true);
});

test("does not open the Funnel when the current entries cannot be read", async () => {
  fake.configUnreadable = true;

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(409, /could not check/));

  assert.deepEqual(fake.changes, []);
});

test("closes the port again when another entry appears while the Funnel opens", async () => {
  fake.onChange = (command) => {
    if (command === OPEN) addEntry("/notes", { Proxy: "http://127.0.0.1:3000" });
  };

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(409, /whole port 443/));

  assert.deepEqual(fake.changes, [OPEN, MAKE_PRIVATE, REMOVE]);
  assert.deepEqual(mounts(), ["/notes"]);
  assert.equal(isPublic(), false);
  assert.notEqual(await isEnabled(), true);
});

test("says the port may still be open when it could not be closed again", async () => {
  fake.onChange = (command) => {
    if (command === OPEN) addEntry("/notes", { Proxy: "http://127.0.0.1:3000" });
    else return { code: 1 };
  };

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(500, /may be open/));
});

test("closes the Funnel when the result cannot be read back", async () => {
  fake.onChange = (command) => {
    if (command === OPEN) fake.configUnreadable = true;
  };

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(500, /may be open/));

  assert.equal(isPublic(), false);
  assert.deepEqual(readState().funnelPorts, [20128]);
});

test("does not report a Funnel that Tailscale did not open", async () => {
  fake.onChange = (command) => (command === OPEN ? { code: 1 } : undefined);

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(500, /did not open/));

  assert.notEqual(await isEnabled(), true);
});

test("two ports asked for at the same time leave the open one on record", async (t) => {
  const { rename } = fsPromises;
  let writes = 0;
  let second: Promise<unknown> | undefined;
  t.mock.method(fsPromises, "rename", async (from: string, to: string) => {
    const { funnelPorts } = JSON.parse(fs.readFileSync(from, "utf8"));
    if (String(funnelPorts) === "7777") {
      // Port 8888 is asked for while 7777 is opening. Before that, either one could go first.
      second ??= tunnel.enableTailscaleTunnel({ port: 8888 });
      // The second record of port 7777 alone confirms it. It waits for the other request to end.
      if (++writes === 2) await Promise.race([second, sleep(1000)]);
    }
    return rename(from, to);
  });

  await tunnel.enableTailscaleTunnel({ port: 7777 });
  await second;
  assert.equal(fake.config.Web?.[HOST_443].Handlers["/"].Proxy, "http://127.0.0.1:8888");
  assert.deepEqual(readState().funnelPorts, [8888]);

  assert.equal((await tunnel.disableTailscaleTunnel()).funnel, "closed");
  assert.equal(isPublic(), false);
});

test("leaves / alone when another program takes it while the Funnel opens", async () => {
  fake.onChange = () => {
    fake.config = publicEntry(3000);
    return {};
  };

  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(409, /already in use/));

  assert.deepEqual(fake.changes, [OPEN]);
  assert.deepEqual(fake.config, publicEntry(3000));
});

test("closes the Funnel when it opened but the command failed", async () => {
  fake.onChange = (command) => {
    if (command !== OPEN) return;
    fake.config = publicEntry(20128);
    fake.backend = null;
    return { code: 1 };
  };

  await assert.rejects(tunnel.enableTailscaleTunnel());

  assert.deepEqual(fake.config, {});
  assert.notEqual(await isEnabled(), true);
});

test("keeps the earlier record when it cannot be read", async () => {
  writeState({ funnelPorts: [7777] });
  fake.stateUnreadable = true;

  await assert.rejects(tunnel.enableTailscaleTunnel());

  assert.deepEqual(fake.changes, []);
  assert.deepEqual(readState(), { funnelPorts: [7777] });
});

test("stops the pending command when Tailscale waits for approval", async () => {
  fake.onChange = () => ({
    stdout: "Funnel is not enabled. Visit https://login.tailscale.com/f/funnel?node=n1",
    hang: true,
  });

  const result = await tunnel.enableTailscaleTunnel();

  assert.equal(result.success, false);
  assert.equal(fake.killedChildren, 1);
});

test("runs no Tailscale command when the port cannot be written down first", async () => {
  fs.mkdirSync(path.join(tailscaleDir, "state.json"), { recursive: true });

  await assert.rejects(tunnel.enableTailscaleTunnel());

  assert.deepEqual(fake.changes, []);
});

// ── Closing ────────────────────────────────────────────────────────────────

test("closes only OmniRoute's entry", async () => {
  await tunnel.enableTailscaleTunnel();
  fake.config.TCP!["8443"] = { HTTPS: true };
  fake.config.AllowFunnel![`${HOST}:8443`] = true;
  fake.changes = [];

  const result = await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.changes, [OFF]);
  assert.deepEqual(fake.config, {
    TCP: { "8443": { HTTPS: true } },
    AllowFunnel: { [`${HOST}:8443`]: true },
  });
  assert.equal(result.funnel, "closed");
  assert.equal(result.status.running, false);
  assert.deepEqual(readState().funnelPorts, []);
  assert.equal(await isEnabled(), false);
});

test("reports a failure and stays enabled when the Funnel does not close", async () => {
  await tunnel.enableTailscaleTunnel();
  fake.onChange = () => ({ code: 1 });

  await assert.rejects(tunnel.disableTailscaleTunnel(), refusedWith(500, /may still be open/));

  assert.equal(await isEnabled(), true);
  assert.deepEqual(readState().funnelPorts, [20128]);
});

test("changes nothing when the entries cannot be read, and says how to check", async () => {
  await tunnel.enableTailscaleTunnel();
  fake.changes = [];
  fake.configUnreadable = true;

  await assert.rejects(
    tunnel.disableTailscaleTunnel(),
    refusedWith(500, /may still be open.*tailscale funnel status/)
  );

  assert.deepEqual(fake.changes, []);
  assert.equal(await isEnabled(), true);
  assert.deepEqual(readState().funnelPorts, [20128]);
});

test("says so when another entry keeps port 443 open", async () => {
  await tunnel.enableTailscaleTunnel();
  addEntry("/notes", { Proxy: "http://127.0.0.1:3000" });
  fake.changes = [];

  const result = await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.changes, [OFF]);
  assert.deepEqual(mounts(), ["/notes"]);
  assert.equal(isPublic(), true);
  assert.equal(result.funnel, "open_elsewhere");
  assert.equal(result.status.running, false);
});

test("closes a Funnel opened by a version that kept no record of the port", async () => {
  await wasOpened();
  fake.config = publicEntry(20128);

  await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.changes, [OFF]);
  assert.deepEqual(fake.config, {});
});

for (const [port, closes] of [
  [20128, true],
  [20999, true],
  [3000, false],
] as const) {
  test(`with 20128 recorded and 20999 in use now, ${closes ? "closes" : "leaves"} an entry on ${port}`, async () => {
    process.env.API_PORT = "20999";
    writeState({ funnelPorts: [20128] });
    fake.config = publicEntry(port);

    const result = await tunnel.disableTailscaleTunnel();

    assert.deepEqual(fake.changes, closes ? [OFF] : []);
    assert.equal(result.funnel, closes ? "closed" : "open_elsewhere");
  });
}

test("the port is written down before the Funnel opens", async () => {
  let recorded: unknown;
  fake.onChange = () => {
    recorded = readState().funnelPorts;
    throw new Error("OmniRoute ends here");
  };
  await assert.rejects(tunnel.enableTailscaleTunnel({ port: 7777 }));
  assert.deepEqual(recorded, [7777]);

  fake.onChange = null;
  fake.config = publicEntry(7777);
  fake.changes = [];
  await tunnel.disableTailscaleTunnel();
  assert.deepEqual(fake.changes, [OFF]);
});

test("keeps the earlier port until the new one is confirmed", async () => {
  writeState({ funnelPorts: [20128] });
  fake.config = publicEntry(20128);
  fake.onChange = (command) => (command.startsWith("funnel --bg") ? { code: 1 } : undefined);

  await assert.rejects(tunnel.enableTailscaleTunnel({ port: 7777 }));
  assert.deepEqual(readState().funnelPorts, [20128, 7777]);

  process.env.API_PORT = "20999";
  fake.changes = [];
  await tunnel.disableTailscaleTunnel();
  assert.deepEqual(fake.changes, [OFF]);
  assert.deepEqual(fake.config, {});
});

// ── An entry of OmniRoute that was private from the start ──────────────────

/** An Enable that finds another entry on the port, while removing OmniRoute's own fails. */
async function leaveEntryBehind(failures: number) {
  fake.onChange = (command) => {
    if (command === OPEN) addEntry("/notes", { Proxy: "http://127.0.0.1:3000" });
    if (command === REMOVE && failures-- > 0) return { code: 1 };
  };
  await assert.rejects(tunnel.enableTailscaleTunnel(), refusedWith(409, /whole port 443/));
  assert.deepEqual(mounts().sort(), ["/", "/notes"]);
  assert.equal(isPublic(), false);
}

test("closing removes the entry that a failed Enable could not remove", async () => {
  await leaveEntryBehind(2);

  await tunnel.disableTailscaleTunnel();
  assert.deepEqual(mounts().sort(), ["/", "/notes"], "the second failure");
  await tunnel.disableTailscaleTunnel();
  assert.deepEqual(mounts(), ["/notes"]);

  addEntry("/", { Proxy: "http://127.0.0.1:20128" });
  await tunnel.disableTailscaleTunnel();
  assert.deepEqual(mounts().sort(), ["/", "/notes"], "an entry that OmniRoute did not make");
});

test("an entry left by a failed Enable does not stay after the next Funnel closes", async () => {
  await leaveEntryBehind(1);
  delete fake.config.Web![HOST_443].Handlers["/notes"];
  fake.onChange = null;
  await tunnel.enableTailscaleTunnel();

  await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.config, {});
});

test("leaves a private entry to OmniRoute alone", async () => {
  fake.config = webEntry(20128);

  const result = await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.changes, []);
  assert.deepEqual(fake.config, webEntry(20128));
  assert.equal(result.status.running, false);
});

test("a private entry that was there before the Funnel stays after it closes", async () => {
  fake.config = webEntry(20128);
  await tunnel.enableTailscaleTunnel();
  await tunnel.enableTailscaleTunnel();
  assert.equal(isPublic(), true);
  fake.changes = [];

  const result = await tunnel.disableTailscaleTunnel();

  assert.deepEqual(fake.changes, [MAKE_PRIVATE]);
  assert.deepEqual(mounts(), ["/"]);
  assert.equal(isPublic(), false);
  assert.equal(result.funnel, "closed");
});

test("says so when closing turned Funnel off for the other entries too", async () => {
  fake.config = webEntry(20128);
  await tunnel.enableTailscaleTunnel();
  addEntry("/notes", { Proxy: "http://127.0.0.1:3000" });

  const result = await tunnel.disableTailscaleTunnel();

  assert.deepEqual(mounts(), ["/", "/notes"]);
  assert.equal(isPublic(), false);
  assert.equal(result.funnel, "closed_port");
});

// ── Status ─────────────────────────────────────────────────────────────────

test("status counts only OmniRoute's Funnel when the entries can be read", async () => {
  await wasOpened();
  fake.config = publicEntry(3000);
  assert.equal((await tunnel.getTailscaleTunnelStatus()).running, false);

  fake.config = publicEntry(20128);
  assert.equal((await tunnel.getTailscaleTunnelStatus()).running, true);

  fake.config = webEntry(20128);
  assert.equal((await tunnel.getTailscaleTunnelStatus()).running, false);
});

test("status keeps saying running when the entries cannot be read", async () => {
  await wasOpened();
  fake.configUnreadable = true;
  assert.equal((await tunnel.getTailscaleTunnelStatus()).running, true);
});

test("status does not say running when Tailscale itself is not running", async () => {
  await wasOpened();
  fake.configUnreadable = true;
  fake.backend = null;
  assert.equal((await tunnel.getTailscaleTunnelStatus()).running, false);
});

// ── Routes ─────────────────────────────────────────────────────────────────

const post = (action: string) =>
  new Request(`http://localhost/api/tunnels/tailscale/${action}`, { method: "POST" });

test("the enable route answers 409 with the reason and nothing about the other entry", async () => {
  fake.config = publicEntry(3000, "/private-notes");

  const res = await enableRoute.POST(post("enable"));

  assert.equal(res.status, 409);
  const body = await res.text();
  assert.match(JSON.parse(body).error, /already in use/);
  assert.doesNotMatch(body, /private-notes|3000/);
});

test("the disable route answers with an error when the Funnel is not confirmed closed", async () => {
  fake.configUnreadable = true;

  const res = await disableRoute.POST(post("disable"));

  assert.equal(res.status, 500);
  assert.match(((await res.json()) as { error: string }).error, /may still be open/);
});
