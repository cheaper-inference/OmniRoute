import type { IncomingHttpHeaders } from "node:http";
import { isForbiddenUpstreamHeaderName } from "../shared/constants/upstreamHeaders.ts";
import { isCredentialName, maskSecret } from "./maskSecrets.ts";

const MASKED_CREDENTIAL_HEADERS = new Set([
  "authorization",
  "api-key",
  "x-api-key",
  "x-auth-token",
  "x-goog-api-key",
]);
const FULLY_REDACTED_HEADERS = new Set(["cookie", "set-cookie"]);

function sanitizeCredentialValue(value: string): string {
  const masked = maskSecret(value);
  return masked === value ? "[REDACTED]" : masked;
}

type HeaderInput = IncomingHttpHeaders | Record<string, string | string[] | undefined>;

function sanitize(headers: HeaderInput, maskByName: boolean): Record<string, string> {
  const sanitized: Record<string, string> = {};
  for (const [rawName, rawValue] of Object.entries(headers)) {
    const name = rawName.trim().toLowerCase();
    if (!name) continue;
    if (isForbiddenUpstreamHeaderName(name)) continue;
    if (FULLY_REDACTED_HEADERS.has(name)) {
      sanitized[name] = "[REDACTED]";
      continue;
    }
    if (rawValue === undefined) continue;

    const value = Array.isArray(rawValue) ? rawValue.join(", ") : rawValue;
    sanitized[name] =
      MASKED_CREDENTIAL_HEADERS.has(name) || (maskByName && isCredentialName(name))
        ? sanitizeCredentialValue(value)
        : value;
  }
  return sanitized;
}

/**
 * The copy of a request's headers that the Traffic Inspector shows and exports: also masks any
 * header whose name says it is a credential.
 */
export function sanitizeHeaders(headers: HeaderInput): Record<string, string> {
  return sanitize(headers, true);
}

/**
 * The headers `MitmHandlerBase.fetchRouter` forwards to the router. These are request data, so a
 * header the client chose keeps its value (an Idempotency-Key must stay distinct per request);
 * only the fixed credential, cookie and hop-by-hop headers are changed, as before name-based
 * masking was added for the display copy.
 */
export function sanitizeForwardedHeaders(headers: HeaderInput): Record<string, string> {
  return sanitize(headers, false);
}
