/**
 * `omniroute tunnel` used to call /api/tunnels, /api/tunnels/cloudflare and
 * DELETE /api/tunnels/<type>, which the server does not have. The fake server
 * here answers only what the real routes under src/app/api/tunnels answer.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { Readable } from "node:stream";
import { Command } from "commander";
import {
  registerTunnel,
  runTunnelCreateCommand,
  runTunnelInfoCommand,
  runTunnelListCommand,
  runTunnelStatusCommand,
  runTunnelStopCommand,
} from "../../bin/cli/commands/tunnel.mjs";

type Answer = { body: unknown; status?: number };
type Call = { method: string; path: string; body: unknown };

const CLOSED = { running: false, phase: "stopped", publicUrl: null, lastError: null };
const OPEN = { ...CLOSED, running: true, phase: "running", publicUrl: "https://a.example" };
// Tailscale names its URL differently and keeps the last one while the funnel is off.
const TAILSCALE_CLOSED = { running: false, tunnelUrl: "https://ts.example", lastError: null };

const STATUS_ROUTES: Record<string, Answer> = {
  "GET /api/tunnels/cloudflared": { body: OPEN },
  "GET /api/tunnels/tailscale": { body: TAILSCALE_CLOSED },
  "GET /api/tunnels/ngrok": { body: CLOSED },
};

/** Run a command against `routes` and return its exit code, its output and what it called. */
async function run(routes: Record<string, Answer>, command: () => Promise<number>) {
  const calls: Call[] = [];
  const lines: string[] = [];
  const original = { fetch: globalThis.fetch, log: console.log, error: console.error };
  const originalLang = process.env.OMNIROUTE_LANG;
  process.env.OMNIROUTE_LANG = "en";
  console.log = (line = "") => void lines.push(String(line));
  console.error = (line = "") => void lines.push(String(line));
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    const path = new URL(url).pathname;
    if (path === "/api/health") return Response.json({});
    const method = init.method ?? "GET";
    calls.push({ method, path, body: init.body ? JSON.parse(String(init.body)) : undefined });
    const answer = routes[`${method} ${path}`];
    return answer
      ? Response.json(answer.body, { status: answer.status ?? 200 })
      : Response.json({ error: { message: `Unknown API route: ${path}` } }, { status: 404 });
  }) as typeof fetch;
  try {
    const code = await command();
    return { code, calls, output: lines.join("\n") };
  } finally {
    Object.assign(globalThis, { fetch: original.fetch });
    Object.assign(console, { log: original.log, error: original.error });
    if (originalLang === undefined) delete process.env.OMNIROUTE_LANG;
    else process.env.OMNIROUTE_LANG = originalLang;
  }
}

const SWITCHES = [
  { type: "cloudflare", path: () => "/api/tunnels/cloudflared", body: true },
  { type: "ngrok", path: () => "/api/tunnels/ngrok", body: true },
  { type: "tailscale", path: (action: string) => `/api/tunnels/tailscale/${action}`, body: false },
];

for (const { type, path, body } of SWITCHES) {
  test(`tunnel create ${type} opens it on a route the server has`, async () => {
    const route = path("enable");
    assert.ok(serves(route, "POST"), `the server has no POST ${route}`);
    const { code, calls, output } = await run(
      { [`POST ${route}`]: { body: { success: true, status: OPEN } } },
      () => runTunnelCreateCommand(type)
    );
    assert.equal(code, 0, output);
    assert.deepEqual(calls, [
      { method: "POST", path: route, body: body ? { action: "enable" } : undefined },
    ]);
    assert.match(output, /https:\/\/a\.example/);
  });

  test(`tunnel stop ${type} closes it on a route the server has`, async () => {
    const route = path("disable");
    assert.ok(serves(route, "POST"), `the server has no POST ${route}`);
    const { code, calls, output } = await run(
      { [`POST ${route}`]: { body: { success: true, status: CLOSED } } },
      () => runTunnelStopCommand(type, { yes: true })
    );
    assert.equal(code, 0, output);
    assert.deepEqual(calls, [
      { method: "POST", path: route, body: body ? { action: "disable" } : undefined },
    ]);
    assert.match(output, /stopped/i);
  });
}

/** Whether src/app has a handler for the request, so the fake server cannot drift from it. */
function serves(path: string, method: string) {
  const file = new URL(`../../src/app${path}/route.ts`, import.meta.url);
  return (
    existsSync(file) &&
    new RegExp(`export async function ${method}\\b`).test(readFileSync(file, "utf8"))
  );
}

test("tunnel stop does not say stopped while the tunnel is still open", async () => {
  const { code, output } = await run(
    { "POST /api/tunnels/cloudflared": { body: { success: true, status: OPEN } } },
    () => runTunnelStopCommand("cloudflare", { yes: true })
  );
  assert.equal(code, 1);
  assert.match(output, /still open/);
});

for (const [action, command, status] of [
  ["enable", () => runTunnelCreateCommand("tailscale"), 409],
  ["disable", () => runTunnelStopCommand("tailscale", { yes: true }), 500],
] as const) {
  test(`tunnel shows the server's own reason when Tailscale refuses to ${action}`, async () => {
    const error = `The reason not to ${action}.`;
    const { code, output } = await run(
      { [`POST /api/tunnels/tailscale/${action}`]: { body: { error }, status } },
      command
    );
    assert.equal(code, 1);
    assert.match(output, new RegExp(error));
    assert.doesNotMatch(output, /stopped|created/i);
  });
}

for (const [field, value, note] of [
  ["funnel", "open_elsewhere", /Another program keeps port 443/],
  ["funnel", "closed_port", /off for the whole port 443/],
  ["daemon", "needs_password", /sudo password/],
  ["daemon", "unverified", /may still be running/],
  ["daemon", "kept_in_use", /something else is served/],
] as const) {
  test(`tunnel stop tailscale says more than stopped when ${field} is ${value}`, async () => {
    const body = { success: true, status: TAILSCALE_CLOSED, [field]: value };
    const { code, output } = await run({ "POST /api/tunnels/tailscale/disable": { body } }, () =>
      runTunnelStopCommand("tailscale", { yes: true })
    );
    assert.equal(code, 0, output);
    assert.match(output, note);
  });
}

for (const [type, warns] of [
  ["tailscale", true],
  ["cloudflare", false],
] as const) {
  test(`tunnel stop ${type} ${warns ? "warns" : "does not warn"} about remote access first`, async () => {
    const stdin = Object.getOwnPropertyDescriptor(process, "stdin") as PropertyDescriptor;
    Object.defineProperty(process, "stdin", { value: Readable.from(["n\n"]), configurable: true });
    try {
      const { calls, output } = await run({}, () => runTunnelStopCommand(type));
      assert.equal(/you may lose remote access/.test(output), warns);
      assert.deepEqual(calls, []);
    } finally {
      Object.defineProperty(process, "stdin", stdin);
    }
  });
}

test("tunnel create reports why ngrok did not open, which the server sends with a 200", async () => {
  const status = { ...CLOSED, phase: "needs_auth", lastError: "An ngrok authtoken is required." };
  const { code, output } = await run(
    { "POST /api/tunnels/ngrok": { body: { success: true, status } } },
    () => runTunnelCreateCommand("ngrok")
  );
  assert.equal(code, 1);
  assert.match(output, /An ngrok authtoken is required\./);
});

for (const [field, reason] of [
  ["authUrl", "needsLogin"],
  ["enableUrl", "funnelNotEnabled"],
]) {
  test(`tunnel create tailscale shows the page to open on ${reason}`, async () => {
    const body = {
      success: false,
      [reason]: true,
      [field]: "https://login.example/x",
      status: TAILSCALE_CLOSED,
    };
    const { code, output } = await run({ "POST /api/tunnels/tailscale/enable": { body } }, () =>
      runTunnelCreateCommand("tailscale")
    );
    assert.equal(code, 1);
    assert.match(output, /https:\/\/login\.example\/x/);
  });
}

test("tunnel create goes by the answer, not by a status left from an earlier funnel", async () => {
  const body = {
    success: false,
    funnelNotEnabled: true,
    enableUrl: "https://login.example/x",
    status: { ...TAILSCALE_CLOSED, running: true },
  };
  const { code, output } = await run({ "POST /api/tunnels/tailscale/enable": { body } }, () =>
    runTunnelCreateCommand("tailscale")
  );
  assert.equal(code, 1);
  assert.match(output, /https:\/\/login\.example\/x/);
});

test("tunnel create waits for the server instead of giving up on a tunnel that still opens", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { code } = await run({}, () => {
    const answer = globalThis.fetch;
    globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
      if (init.method !== "POST") return answer(url, init);
      t.mock.timers.tick(60_000);
      init.signal?.throwIfAborted();
      return Response.json({ success: true, status: OPEN });
    }) as typeof fetch;
    return runTunnelCreateCommand("cloudflare");
  });
  assert.equal(code, 0);
});

test("tunnel list shows every tunnel, and a URL only for an open one", async () => {
  const { code, output } = await run(STATUS_ROUTES, () => runTunnelListCommand({ json: true }));
  assert.equal(code, 0, output);
  assert.deepEqual(JSON.parse(output), [
    { type: "cloudflare", active: true, url: "https://a.example" },
    { type: "tailscale", active: false, url: null },
    { type: "ngrok", active: false, url: null },
  ]);
});

test("tunnel list fails when a tunnel cannot be checked, instead of leaving it out", async () => {
  const routes = {
    ...STATUS_ROUTES,
    "GET /api/tunnels/ngrok": { body: { error: "Unauthorized" }, status: 401 },
  };
  const { code, output } = await run(routes, () => runTunnelListCommand({}));
  assert.equal(code, 1);
  assert.match(output, /Unauthorized/);
});

test("tunnel status and info read the status route", async () => {
  const status = await run(STATUS_ROUTES, () => runTunnelStatusCommand("cloudflare", {}));
  assert.equal(status.code, 0, status.output);
  assert.match(status.output, /● active/);
  assert.match(status.output, /https:\/\/a\.example/);

  const info = await run(STATUS_ROUTES, () => runTunnelInfoCommand("tailscale", { json: true }));
  assert.equal(info.code, 0, info.output);
  assert.deepEqual(JSON.parse(info.output), TAILSCALE_CLOSED);
});

for (const name of ["stop", "status", "info"]) {
  test(`tunnel ${name} refuses an unknown type before it asks or calls anything`, async () => {
    const program = new Command();
    registerTunnel(program);
    const command = program.commands[0].commands.find((c) => c.name() === name);
    command?.exitOverride().configureOutput({ writeErr: () => {} });
    const { calls } = await run({}, async () => {
      await assert.rejects(
        program.parseAsync(["node", "omniroute", "tunnel", name, "wg"]),
        /Allowed choices are cloudflare, tailscale, ngrok/
      );
      return 0;
    });
    assert.deepEqual(calls, []);
  });
}
