import { Argument } from "commander";
import { apiFetch, isServerUp } from "../api.mjs";
import { t } from "../i18n.mjs";

// The server has a route per tunnel and none that covers them all.
const TUNNEL_ROUTES = {
  cloudflare: "/api/tunnels/cloudflared",
  tailscale: "/api/tunnels/tailscale",
  ngrok: "/api/tunnels/ngrok",
};
const VALID_TUNNEL_TYPES = Object.keys(TUNNEL_ROUTES);

/** The answer of a tunnel route. Throws with the server's own message when it refuses. */
async function fetchTunnel(route, opts) {
  const res = await apiFetch(route, { retry: false, ...opts });
  await res.assertOk();
  return res.json();
}

/**
 * Open (`enable`) or close (`disable`) a tunnel. There is no time limit here:
 * giving up before the server would report a failure for a tunnel that still opens.
 */
function switchTunnel(type, action) {
  const route = TUNNEL_ROUTES[type];
  // Tailscale has a route per action, the others take the action in the body.
  return type === "tailscale"
    ? fetchTunnel(`${route}/${action}`, { method: "POST", timeout: 0 })
    : fetchTunnel(route, { method: "POST", body: { action }, timeout: 0 });
}

/** What is left to know after a Tailscale Funnel closed, by the `funnel` and `daemon` answers. */
const STOP_NOTES = {
  open_elsewhere: "tunnel.openElsewhere",
  closed_port: "tunnel.closedPort",
  needs_password: "tunnel.daemonNeedsPassword",
  unverified: "tunnel.daemonUnverified",
  kept_in_use: "tunnel.daemonKeptInUse",
};

/** What the commands show of a status. Tailscale keeps its last URL while it is closed. */
function summarize(type, status) {
  const url = status.publicUrl ?? status.tunnelUrl ?? null;
  return { type, active: status.running, url: status.running ? url : null };
}

export function registerTunnel(program) {
  const tunnel = program.command("tunnel").description(t("tunnel.title"));

  tunnel
    .command("list")
    .description(t("tunnel.listDescription"))
    .option("--json", t("common.jsonOpt"))
    .action(async (opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelListCommand({ ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("create")
    .description(t("tunnel.createDescription"))
    .addArgument(
      new Argument("[type]", "Tunnel type").choices(VALID_TUNNEL_TYPES).default("cloudflare")
    )
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelCreateCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("stop")
    .description(t("tunnel.stopDescription"))
    .addArgument(new Argument("<type>", "Tunnel type").choices(VALID_TUNNEL_TYPES))
    .option("--yes", t("common.yesOpt"))
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelStopCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("status")
    .description(t("tunnel.statusDescription"))
    .addArgument(new Argument("<type>", "Tunnel type").choices(VALID_TUNNEL_TYPES))
    .option("--json", t("common.jsonOpt"))
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelStatusCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("logs <type>")
    .description(t("tunnel.logsDescription"))
    .option("--tail <n>", t("tunnel.tailOpt"), "50")
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelLogsCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("info")
    .description(t("tunnel.infoDescription"))
    .addArgument(new Argument("<type>", "Tunnel type").choices(VALID_TUNNEL_TYPES))
    .option("--json", t("common.jsonOpt"))
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelInfoCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  tunnel
    .command("rotate <type>")
    .description(t("tunnel.rotateDescription"))
    .option("--yes", t("common.yesOpt"))
    .action(async (type, opts, cmd) => {
      const globalOpts = cmd.parent.optsWithGlobals();
      const exitCode = await runTunnelRotateCommand(type, { ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });
}

export async function runTunnelListCommand(opts = {}) {
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }

  try {
    const tunnels = await Promise.all(
      VALID_TUNNEL_TYPES.map(async (type) =>
        summarize(type, await fetchTunnel(TUNNEL_ROUTES[type]))
      )
    );

    if (opts.json || opts.output === "json") {
      console.log(JSON.stringify(tunnels, null, 2));
      return 0;
    }

    console.log(`\n\x1b[1m\x1b[36m${t("tunnel.title")}\x1b[0m\n`);
    for (const tunnel of tunnels) {
      const status = tunnel.active ? "\x1b[32m● active\x1b[0m" : "\x1b[2m○ inactive\x1b[0m";
      console.log(`  ${tunnel.type.padEnd(12)} ${tunnel.url || "N/A"} ${status}`);
    }
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelCreateCommand(type = "cloudflare", opts = {}) {
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }

  try {
    const { success, status, authUrl, enableUrl } = await switchTunnel(type, "enable");
    // The server also answers 200 when the tunnel did not open. ngrok shows that in the
    // status, Tailscale in `success`: its status can be left from an earlier funnel.
    if (!success || !status.running) {
      const url = authUrl ?? enableUrl;
      if (url) throw new Error(t("tunnel.approveFirst", { url }));
      throw new Error(status.lastError || t("tunnel.notOpened"));
    }
    console.log(t("tunnel.created", { url: summarize(type, status).url || "N/A" }));
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelStopCommand(type, opts = {}) {
  if (!type) {
    console.error(t("tunnel.typeRequired"));
    return 1;
  }

  if (!opts.yes) {
    if (type === "tailscale") console.log(t("tunnel.tailscaleStopWarning"));
    const readline = await import("node:readline");
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const answer = await new Promise((resolve) =>
      rl.question(t("tunnel.confirmStop", { id: type }) + " [y/N] ", resolve)
    );
    rl.close();
    if (!/^y(es)?$/i.test(answer)) {
      console.log(t("common.cancelled"));
      return 0;
    }
  }

  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }

  try {
    const { status, funnel, daemon } = await switchTunnel(type, "disable");
    if (status.running) throw new Error(t("tunnel.stillOpen"));
    console.log(t("tunnel.stopped"));
    for (const note of [STOP_NOTES[funnel], STOP_NOTES[daemon]]) {
      if (note) console.log(t(note));
    }
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelStatusCommand(type, opts = {}) {
  if (!type) {
    console.error(t("tunnel.typeRequired"));
    return 1;
  }
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }
  try {
    const data = await fetchTunnel(TUNNEL_ROUTES[type]);
    if (opts.json || opts.output === "json") {
      console.log(JSON.stringify(data, null, 2));
      return 0;
    }
    const { active, url } = summarize(type, data);
    const statusLabel = active ? "\x1b[32m● active\x1b[0m" : "\x1b[31m○ inactive\x1b[0m";
    console.log(`\n\x1b[1m${type}\x1b[0m ${statusLabel}`);
    console.log(`  URL:   ${url || "N/A"}`);
    if (data.lastError) console.log(`  Error: ${data.lastError}`);
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelLogsCommand(type, opts = {}) {
  if (!type) {
    console.error(t("tunnel.typeRequired"));
    return 1;
  }
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }
  const tail = Number(opts.tail || 50);
  try {
    const res = await apiFetch(`/api/tunnels/${encodeURIComponent(type)}/logs?tail=${tail}`, {
      retry: false,
      timeout: 5000,
      acceptNotOk: true,
    });
    if (!res.ok) {
      console.error(t("common.error", { message: `HTTP ${res.status}` }));
      return 1;
    }
    const data = await res.json();
    const lines = data.logs || data.lines || data;
    if (!Array.isArray(lines) || lines.length === 0) {
      console.log(t("tunnel.noLogs"));
      return 0;
    }
    for (const line of lines) {
      const ts = line.timestamp || line.ts || "";
      const msg = line.message || line.msg || String(line);
      console.log(`\x1b[2m${ts}\x1b[0m  ${msg}`);
    }
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelInfoCommand(type, opts = {}) {
  if (!type) {
    console.error(t("tunnel.typeRequired"));
    return 1;
  }
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }
  try {
    const data = await fetchTunnel(TUNNEL_ROUTES[type]);
    if (opts.json || opts.output === "json") {
      console.log(JSON.stringify(data, null, 2));
      return 0;
    }
    console.log(`\n\x1b[1m\x1b[36m${t("tunnel.infoTitle", { type })}\x1b[0m\n`);
    for (const [k, v] of Object.entries(data)) {
      console.log(`  ${String(k).padEnd(20)} ${JSON.stringify(v)}`);
    }
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}

export async function runTunnelRotateCommand(type, opts = {}) {
  if (!type) {
    console.error(t("tunnel.typeRequired"));
    return 1;
  }
  if (!opts.yes) {
    const readline = await import("node:readline");
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const answer = await new Promise((resolve) =>
      rl.question(t("tunnel.confirmRotate", { type }) + " [y/N] ", resolve)
    );
    rl.close();
    if (!/^y(es)?$/i.test(answer)) {
      console.log(t("common.cancelled"));
      return 0;
    }
  }
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("common.serverOffline"));
    return 1;
  }
  try {
    const res = await apiFetch(`/api/tunnels/${encodeURIComponent(type)}/rotate`, {
      method: "POST",
      retry: false,
      timeout: 15000,
      acceptNotOk: true,
    });
    if (!res.ok) {
      console.error(t("common.error", { message: `HTTP ${res.status}` }));
      return 1;
    }
    const data = await res.json();
    console.log(t("tunnel.rotated", { url: data.url || "(see dashboard)" }));
    return 0;
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }
}
