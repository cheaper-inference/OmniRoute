import { resolveMcpCallTimeoutMs } from "./commands/mcp.mjs";
import { t } from "./i18n.mjs";

/**
 * How long a command waits for one model answer when the user did not choose a time. The server
 * allows its slowest models 20 minutes; this is DEFAULT_STREAM_ACTIVE_TIMEOUT_MS from
 * src/shared/utils/runtimeTimeouts.ts, so the CLI does not give up before the server does.
 */
export const MODEL_ANSWER_TIMEOUT_MS = 1_260_000;

/**
 * `eval run` waits without a limit: the server runs the cases one after another, so the total
 * depends on the suite, and it finishes the run even when the CLI has given up.
 */
export const EVAL_RUN_TIMEOUT_MS = 0;

/**
 * The time to pass to apiFetch: --timeout, else OMNIROUTE_HTTP_TIMEOUT_MS, else `whenUnset`.
 * 0 means no limit. `undefined` leaves the choice to apiFetch, which reads the variable.
 */
export function answerTimeout(cmd, whenUnset) {
  // Commander fills the global --timeout with "30000" even when the user did not type it.
  const typed = cmd.getOptionValueSourceWithGlobals?.("timeout") !== "default";
  const raw = typed ? cmd.optsWithGlobals().timeout : undefined;
  const { timeout, invalid } = resolveMcpCallTimeoutMs(raw);
  if (invalid) process.stderr.write(t("common.timeoutInvalid", { value: raw }) + "\n");
  if (timeout !== undefined) return timeout;
  const fromEnv = Number.parseInt(process.env.OMNIROUTE_HTTP_TIMEOUT_MS || "", 10);
  return fromEnv ? undefined : whenUnset;
}
