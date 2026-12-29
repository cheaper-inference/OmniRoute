/** Parsed Inner.ai session credential. */
export interface InnerAiCredential {
  token: string;
  credEmail: string;
}

const TOKEN_COOKIE_KEYS = new Set(["token", "user-token", "user_token"]);
const EMAIL_COOKIE_KEYS = new Set(["email", "user-email", "user_email"]);

/** Header names a user may paste in front of the value, copied from DevTools. */
const HEADER_NAME_PREFIXES = ["cookie:", "authorization:", "user-token:"];

function stripHeaderNamePrefix(raw: string): string {
  const lower = raw.toLowerCase();
  const prefix = HEADER_NAME_PREFIXES.find((name) => lower.startsWith(name));
  return prefix ? raw.slice(prefix.length).trim() : raw;
}

function stripBearerAndTrailingSemi(raw: string): string {
  let out = raw.trim();
  if (out.endsWith(";")) out = out.slice(0, -1).trim();
  if (out.toLowerCase().startsWith("bearer ")) out = out.slice(7).trim();
  return out;
}

function isExplicitEmailSuffix(suffix: string): boolean {
  return suffix.includes("@") && !suffix.includes("=") && !suffix.includes(";");
}

function parseTrailingEmail(raw: string): { head: string; credEmail: string } {
  const lastSpace = raw.lastIndexOf(" ");
  if (lastSpace <= 0) return { head: raw, credEmail: "" };

  const rawSuffix = raw.slice(lastSpace + 1).trim();
  const suffix = rawSuffix.toLowerCase().startsWith("email=")
    ? rawSuffix.slice(6).trim()
    : rawSuffix;
  if (!isExplicitEmailSuffix(suffix)) return { head: raw, credEmail: "" };

  return { head: raw.slice(0, lastSpace).trim(), credEmail: suffix };
}

function parseCookiePairs(header: string): { token: string | null; email: string | null } {
  let token: string | null = null;
  let email: string | null = null;

  for (const part of header.split(";")) {
    const entry = part.trim();
    const eq = entry.indexOf("=");
    if (eq <= 0) continue;

    const key = entry.slice(0, eq).trim().toLowerCase();
    const val = entry
      .slice(eq + 1)
      .trim()
      .replace(/^['"]|['"]$/g, "");

    if (TOKEN_COOKIE_KEYS.has(key) || (token === null && val.startsWith("eyJ"))) {
      token = val;
    } else if (EMAIL_COOKIE_KEYS.has(key)) {
      email = val;
    }
  }

  return { token, email };
}

function extractInnerAiToken(head: string, cookieToken: string | null): string {
  if (cookieToken !== null) return stripBearerAndTrailingSemi(cookieToken);

  const eqIdx = head.indexOf("=");
  const stripped = eqIdx > 0 && !head.startsWith("eyJ") ? head.slice(eqIdx + 1).trim() : head;
  return stripBearerAndTrailingSemi(stripped.split(";")[0]);
}

/**
 * Parse an Inner.ai credential string.
 *
 * Accepted forms:
 *   "eyJhbG..."                                  — token only
 *   "Bearer eyJhbG..."                           — token with Bearer prefix
 *   "eyJhbG... user@example.com"                 — token plus an explicit email
 *   "token=eyJhbG... user@example.com"           — same, with a token= prefix
 *   "token=<jwt>; email=user@x.com"              — cookie line with token and email
 *   "token=<jwt>; _ga=1; theme=dark user@x.com"  — cookie line plus an explicit email
 */
export function parseInnerAiCredential(rawApiKey: string): InnerAiCredential {
  const trimmed = stripHeaderNamePrefix(rawApiKey.trim());
  if (!trimmed) return { token: "", credEmail: "" };

  const { head, credEmail: trailingEmail } = parseTrailingEmail(trimmed);
  const { token: cookieToken, email: cookieEmail } = parseCookiePairs(head);

  return {
    token: extractInnerAiToken(head, cookieToken),
    credEmail: trailingEmail || cookieEmail || "",
  };
}
