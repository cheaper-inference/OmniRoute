import { maskStoredApiKey } from "@/shared/utils/apiKeyMask";

/**
 * A field name that holds a credential: `apiKey`, `api_key`, `x-api-key`,
 * `ANTHROPIC_AUTH_TOKEN`, `clientSecret`, ... A name that only mentions a token
 * count (`maxTokens`, `max_tokens`) is not one; its value is a number anyway.
 */
const SECRET_FIELD = /(api[-_]?key|token|secret)/i;
const COUNT_FIELD = /(max|min|total|input|output|prompt|completion|context)[-_]?tokens?s?$/i;

const isSecretField = (name: string) => SECRET_FIELD.test(name) && !COUNT_FIELD.test(name);

/**
 * Mask one value like `/api/keys` does (`<first 8>****<last 4>`), so the dashboard
 * can still match it against that list. A value of 12 characters or fewer would
 * be shown whole by that shape, so it is hidden completely.
 */
function maskValue(value: string): string {
  if (value.length === 0) return value;
  if (value.length <= 12) return "****";
  return maskStoredApiKey(value) as string;
}

/**
 * Copy of a parsed CLI tool config with the value of every credential field
 * masked. Base URLs, models and other settings are kept, and so are structured
 * values (a secret reference object has no key to hide). Used by the GET
 * handlers of the CLI tool settings routes, so the dashboard can still see that
 * OmniRoute is configured without the response carrying the key.
 */
export function maskCliConfigSecrets<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => maskCliConfigSecrets(item)) as T;
  if (value === null || typeof value !== "object") return value;
  const out: Record<string, unknown> = {};
  for (const [name, child] of Object.entries(value as Record<string, unknown>)) {
    out[name] =
      typeof child === "string" && isSecretField(name)
        ? maskValue(child)
        : maskCliConfigSecrets(child);
  }
  return out as T;
}

const SECRET_ASSIGNMENT =
  /^(\s*#?\s*[\w.-]*(?:api[-_]?key|token|secret)[\w.-]*\s*=\s*)(["'])((?:\\.|(?!\2)[^\\\n])*)\2/gim;

/**
 * Same as `maskCliConfigSecrets` for a TOML text: masks the quoted value of
 * every `key = "value"` line whose key names a credential. Other lines are left
 * as they are.
 */
export function maskCliConfigText<T extends string | null>(text: T): T {
  if (typeof text !== "string") return text;
  return text.replace(
    SECRET_ASSIGNMENT,
    (_match, head: string, quote: string, value: string) =>
      `${head}${quote}${maskValue(value)}${quote}`
  ) as T;
}
