/** Parsed Inner.ai session credential. */
export interface InnerAiCredential {
  token: string;
  credEmail: string;
}

/**
 * Parse an Inner.ai credential string.
 *
 * Accepted forms:
 *   "eyJhbG..."                                  — token only
 *   "eyJhbG... user@example.com"                 — token plus an explicit email
 *   "token=eyJhbG... user@example.com"           — same, with a token= prefix
 *   "token=<jwt>; _ga=1; theme=dark user@x.com"  — cookie line plus an explicit email
 *
 * The explicit email is only the trailing suffix that contains "@" and is not
 * itself a cookie assignment. A later cookie whose value contains "@" stays in
 * the cookie line. The token is the `token` pair when that pair is present.
 */
export function parseInnerAiCredential(rawApiKey: string): InnerAiCredential {
  const trimmed = rawApiKey.trim();
  if (!trimmed) return { token: "", credEmail: "" };

  let head = trimmed;
  let credEmail = "";
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace > 0) {
    const suffix = trimmed.slice(lastSpace + 1).trim();
    if (isExplicitEmailSuffix(suffix)) {
      credEmail = suffix;
      head = trimmed.slice(0, lastSpace).trim();
    }
  }

  return { token: extractInnerAiToken(head), credEmail };
}

function isExplicitEmailSuffix(suffix: string): boolean {
  return suffix.includes("@") && !suffix.includes("=") && !suffix.includes(";");
}

function extractInnerAiToken(head: string): string {
  const cookie = readTokenCookie(head);
  if (cookie !== null) return cookie;

  const eqIdx = head.indexOf("=");
  const stripped = eqIdx > 0 && !head.startsWith("eyJ") ? head.slice(eqIdx + 1).trim() : head;
  return stripped.split(";")[0].trim();
}

/** Value of the `token` cookie pair, or null when that pair is absent. */
function readTokenCookie(header: string): string | null {
  for (const part of header.split(";")) {
    const entry = part.trim();
    const eq = entry.indexOf("=");
    if (eq <= 0) continue;
    if (entry.slice(0, eq).trim().toLowerCase() !== "token") continue;
    return entry.slice(eq + 1).trim();
  }
  return null;
}
