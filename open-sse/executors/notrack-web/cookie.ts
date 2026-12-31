import { extractCookieValue, stripCookieInputPrefix } from "@/lib/providers/webCookieAuth";

export function isEncryptedCredentialBlob(value: unknown): boolean {
  return typeof value === "string" && value.trim().startsWith("enc:v1:");
}

/**
 * Resolve the pasted cookie for a notrack-web connection. The dashboard add
 * flow stores it in `apiKey`; the bulk web-session importer (cookie-kind) keeps
 * `apiKey` null and stores the value in `providerSpecificData.cookie` — read
 * both so imported sessions authenticate.
 */
export function resolveNotrackCookieSource(credentials: {
  apiKey?: string;
  providerSpecificData?: Record<string, unknown>;
}): string {
  if (credentials.apiKey && credentials.apiKey.trim()) return credentials.apiKey;
  const psdCookie = credentials.providerSpecificData?.cookie;
  return typeof psdCookie === "string" ? psdCookie : "";
}

/** Shown when nothing from a notrack.ai session was pasted. */
export const NOTRACK_COOKIE_REQUIRED =
  "Notrack requires a session cookie. Log in to notrack.ai, open " +
  "DevTools → Network → any /api request → Request Headers → Cookie, " +
  "and paste the full Cookie header (it must contain uid, si_usr_id, and si_ses_id).";

const SESSION_COOKIES = ["uid", "si_usr_id", "si_ses_id"] as const;

/**
 * Build the `Cookie` header value for notrack.ai from whatever the user pasted.
 *
 * When the pasted string contains the named session cookies (uid, si_usr_id,
 * si_ses_id) we rebuild a clean `Cookie` header with only those pairs — plus
 * `nt_session` (the `ntk_…` auth token set for logged-in accounts) when
 * present, so authenticated sessions are not silently downgraded to anonymous.
 * If any named cookie is missing we forward the raw pasted string verbatim and list
 * it in `missing`, because nothing shows that notrack.ai refuses it. With none of
 * the four there is no session (`hasSession: false`) and nothing to send.
 */
export function buildNotrackCookie(rawApiKey: string): {
  cookie: string;
  hasSession: boolean;
  missing: string[];
} {
  const raw = stripCookieInputPrefix(rawApiKey || "");
  const read = (name: string) => (raw.includes(`${name}=`) ? extractCookieValue(raw, name) : "");
  const ntSession = read("nt_session");
  const missing = SESSION_COOKIES.filter((name) => !read(name));

  if (missing.length > 0) {
    const hasSession = Boolean(ntSession) || missing.length < SESSION_COOKIES.length;
    return { cookie: raw, hasSession, missing };
  }

  const parts = SESSION_COOKIES.map((name) => `${name}=${read(name)}`);
  if (ntSession) parts.push(`nt_session=${ntSession}`);
  return { cookie: parts.join("; "), hasSession: true, missing };
}
