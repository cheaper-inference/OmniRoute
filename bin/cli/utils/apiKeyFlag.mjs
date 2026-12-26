import { isLoopbackUrl } from "../api.mjs";

/**
 * The root program declares `--api-key` too (bin/cli/program.mjs), and Commander
 * gives it the value even when the flag comes after the subcommand. A subcommand
 * with its own `--api-key` therefore never sees it in `opts`.
 *
 * Returns `opts` with the key typed on the command line. A key that only came
 * from OMNIROUTE_API_KEY is left out: each command decides where the environment
 * ranks against the active context.
 *
 * Warns when `--remote` would carry that key over plain HTTP to another machine.
 * It does not refuse: plain HTTP over a LAN or VPN is a documented setup.
 */
export function withApiKeyFlag(opts, cmd) {
  let root = cmd;
  while (root.parent) root = root.parent;
  if (root.getOptionValueSource("apiKey") !== "cli") return opts;
  if (/^http:/i.test(opts.remote) && !isLoopbackUrl(opts.remote)) {
    console.warn(
      "Warning: --remote is plain HTTP, so others on the network can read your API key. " +
        "Use https:// unless you trust that network."
    );
  }
  return { ...opts, apiKey: root.opts().apiKey };
}
