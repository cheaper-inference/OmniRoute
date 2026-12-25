/**
 * The root program declares `--api-key` too (bin/cli/program.mjs), and Commander
 * gives it the value even when the flag comes after the subcommand. A subcommand
 * with its own `--api-key` therefore never sees it in `opts`.
 *
 * Returns `opts` with the key typed on the command line. A key that only came
 * from OMNIROUTE_API_KEY is left out: each command decides where the environment
 * ranks against the active context.
 */
export function withApiKeyFlag(opts, cmd) {
  let root = cmd;
  while (root.parent) root = root.parent;
  if (root.getOptionValueSource("apiKey") !== "cli") return opts;
  return { ...opts, apiKey: root.opts().apiKey };
}
