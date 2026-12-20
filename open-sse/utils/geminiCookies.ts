import { z } from "zod";

type CookieRecord = Record<string, unknown>;

// Exported names are HTTP tokens, and values must use cookie-octet characters.
const cookieExportSchema = z.array(
  z.object({
    name: z.string().regex(/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/),
    value: z.string().regex(/^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]*$/),
  })
);

function cookiePairsFromArray(cookies: unknown[]): string[] {
  const result = cookieExportSchema.safeParse(cookies);
  return result.success ? result.data.map(({ name, value }) => `${name}=${value}`) : [];
}

function cookiePairsFromJson(raw: string): string[] | null {
  if (!raw.startsWith("{") && !raw.startsWith("[")) return null;
  try {
    const parsed = JSON.parse(raw) as CookieRecord | unknown[];
    if (Array.isArray(parsed)) return cookiePairsFromArray(parsed);
    const wrapped = parsed.cookies;
    if (Array.isArray(wrapped)) return cookiePairsFromArray(wrapped);

    const cookies = wrapped && typeof wrapped === "object" ? wrapped : parsed;
    const pairs = Object.entries(cookies)
      .filter(([, value]) => typeof value === "string" && value.trim().length > 0)
      .map(([name, value]) => `${name}=${String(value).trim()}`);
    return pairs.length > 0 ? pairs : null;
  } catch {
    return null;
  }
}

/**
 * #22589: `name=value` pairs pasted without `;` (separated by commas, spaces or newlines) are
 * joined into a Cookie header. Cookie values cannot contain those characters (RFC 6265
 * cookie-octet), so the split is unambiguous. Input that already uses `;` is returned unchanged
 * unless it was line-wrapped.
 */
function joinLoosePairs(pasted: string): string {
  if (!pasted.includes(";")) {
    return pasted
      .split(/[\s,]+/)
      .filter((part) => part.length > 0)
      .join("; ");
  }
  // CR/LF never belong in a Cookie header, so a `;` header that was line-wrapped is re-joined.
  // Split on `;` and line breaks only, so spaces and commas inside values stay intact.
  if (!/[\r\n]/.test(pasted)) return pasted;
  return pasted
    .split(/[;\r\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join("; ");
}

/**
 * Normalize a pasted Gemini cookie header, bare PSID, or browser-export JSON. Strips a pasted
 * `Cookie:` header prefix so the connection test and the executor read the same cookies.
 */
export function normalizeGeminiCookieInput(raw: string, cookieName = "__Secure-1PSID"): string {
  const trimmed = raw.trim().replace(/^cookie:\s*/i, "");
  if (!trimmed) return "";
  const jsonPairs = cookiePairsFromJson(trimmed);
  if (jsonPairs !== null) return jsonPairs.join("; ");
  return trimmed.includes("=") ? joinLoosePairs(trimmed) : `${cookieName}=${trimmed}`;
}

/**
 * #15387: normalize a pasted Gemini credential for the connection test and make sure it
 * actually carries a non-empty `__Secure-1PSID` cookie. Returns `null` when no PSID is present
 * so callers can reject before any network call.
 */
export function normalizeGeminiValidationCookie(raw: string): string | null {
  const cookie = normalizeGeminiCookieInput(raw);
  const psid = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.toLowerCase().startsWith("__secure-1psid="));
  if (!psid || psid.slice(psid.indexOf("=") + 1).trim().length === 0) return null;
  return cookie;
}
