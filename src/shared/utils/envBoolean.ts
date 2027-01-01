/**
 * Shared env/flag boolean parsing for security guards.
 *
 * Truthy: true / 1 / yes / on (case-insensitive, trimmed)
 * Falsy:  false / 0 / no / off
 * Unset/empty/unknown → fallback
 *
 * @module shared/utils/envBoolean
 */

export function parseEnvBoolean(value: string | undefined | null, fallback: boolean): boolean {
  if (value === undefined || value === null) return fallback;
  const normalized = String(value).trim().toLowerCase();
  if (normalized === "") return fallback;
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return fallback;
}

const BOOLEAN_WORDS = ["1", "true", "yes", "on", "0", "false", "no", "off"];

/** Protection switches set in the environment, with the words each one understands. */
const SWITCH_WORDS: Record<string, string[]> = {
  PII_REDACTION_ENABLED: BOOLEAN_WORDS,
  PII_RESPONSE_SANITIZATION: BOOLEAN_WORDS,
  CREDENTIAL_REDACTION_ENABLED: BOOLEAN_WORDS,
};

/** The switch value in its plain form ("true" or "false"), or undefined when unknown. */
export function readEnvSwitch(name: string, raw: string | undefined): string | undefined {
  const word = raw?.trim().toLowerCase() ?? "";
  if (!SWITCH_WORDS[name]?.includes(word)) return undefined;
  return String(parseEnvBoolean(word, false));
}

/** Switches that are set to a word they do not understand, for the start-up warning. */
export function findUnknownEnvSwitches(
  env: Record<string, string | undefined>
): Array<{ name: string; issue: string }> {
  return Object.entries(SWITCH_WORDS)
    .filter(([name]) => env[name]?.trim() && readEnvSwitch(name, env[name]) === undefined)
    .map(([name, words]) => ({
      name,
      issue: `${name} has an unknown value and the default applies. Use one of: ${words.join(", ")}.`,
    }));
}
