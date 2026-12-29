import { t } from "../i18n.mjs";

// Node's setTimeout cannot represent longer delays: it truncates them to 1ms.
export const MAX_TIMEOUT_MS = 2_147_483_647;

const CANONICAL_TIMEOUT_MS = /^(0|[1-9]\d*)$/;

/**
 * Read a --timeout value, or either value for `mcp call`. The options that must be positive use
 * parseTimeoutMs() from positiveInteger.mjs, which stops the command on anything else.
 *
 * - missing → undefined
 * - a canonical non-negative integer (no sign, no leading zeros, no surrounding
 *   whitespace) → milliseconds, clamped to MAX_TIMEOUT_MS so a "very long"
 *   timeout never turns into an immediate 1ms abort
 * - anything else (blank, " 50 ", "00", "007", "abc", "-1", "300ms", "1e3", "0.5")
 *   → { invalid: true }: the caller warns and treats it like a missing value
 */
export function readTimeoutMs(raw) {
  if (raw == null) return { timeout: undefined, invalid: false };
  const s = String(raw);
  if (!CANONICAL_TIMEOUT_MS.test(s)) return { timeout: undefined, invalid: true };
  return { timeout: Math.min(Number(s), MAX_TIMEOUT_MS), invalid: false };
}

export function warnInvalidTimeout(name, value) {
  process.stderr.write(t("common.timeoutInvalid", { name, value }) + "\n");
}

let warnedAboutEnv = false;

/**
 * OMNIROUTE_HTTP_TIMEOUT_MS, or undefined when it is empty, 0 or not a number of milliseconds.
 * Unlike --timeout, the variable has always accepted leading zeros and a trailing "ms".
 */
export function httpTimeoutFromEnv() {
  const raw = process.env.OMNIROUTE_HTTP_TIMEOUT_MS?.trim();
  if (!raw) return undefined;
  const digits = /^(\d+)(?:\s*ms)?$/i.exec(raw)?.[1];
  if (digits) return Math.min(Number(digits), MAX_TIMEOUT_MS) || undefined;
  if (!warnedAboutEnv) {
    warnedAboutEnv = true;
    warnInvalidTimeout("OMNIROUTE_HTTP_TIMEOUT_MS", raw);
  }
  return undefined;
}
