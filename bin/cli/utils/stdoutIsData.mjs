import { getNativeAgyCommand, isReviewCommand } from "./storageKeyProvision.mjs";

/**
 * Decide whether stdout carries machine-readable data for this invocation, so the
 * entry point must send console.log/warn to stderr before anything else runs.
 *
 * MCP stdio transport uses stdout exclusively for JSON-RPC messages. The redirect
 * has to happen before the tsx/esm and polyfill imports, since those (and their
 * transitive module graphs, e.g. DB init) can themselves log during evaluation.
 * Redirecting after those imports let early output leak straight into the
 * JSON-RPC stream and corrupt it client-side (e.g. Claude Desktop:
 * "Unexpected token 'D', \"[DB] Changi\"... is not valid JSON").
 *
 * `deploy` needs the same treatment for the same reason: it prints Kubernetes
 * YAML (or JSON) on stdout and is meant to be piped —
 * `omniroute deploy k8s | kubectl apply -f -`. Env-loading notices and DB
 * warnings on stdout make that YAML unparseable ("control characters are not
 * allowed"), so they belong on stderr where a human still sees them. Same for
 * `launch`/`gateway` and JSON output from `radar star`.
 *
 * @param {string[]} argv - process.argv (node + script + args).
 * @returns {boolean}
 */
export function isStdoutData(argv) {
  // Review prints structured data or exact replacement text, including when redirected.
  if (getNativeAgyCommand(argv) || isReviewCommand(argv.slice(2))) return true;
  if (argv.includes("--mcp") || /^(deploy|launch|gateway)$/.test(argv[2])) return true;
  const radarArg = argv.indexOf("radar", 2);
  return (
    radarArg !== -1 &&
    argv.includes("star", radarArg + 1) &&
    argv.some(
      (arg, index) =>
        arg === "--json" ||
        arg === "--output=json" ||
        (arg === "--output" && argv[index + 1] === "json")
    )
  );
}
