/**
 * Linear secret scanner for captured Traffic Inspector text.
 *
 * Bearer credentials follow RFC 6750's token alphabet and take precedence over
 * heuristic key masking so no suffix of a credential survives a partial match.
 */

const PREFIXED_KEY_BODY_MIN = 16;
const OPAQUE_TOKEN_MIN = 40;

interface Match {
  start: number;
  end: number;
  replacement: string;
}

function isAsciiLetter(code: number): boolean {
  return (code >= 0x41 && code <= 0x5a) || (code >= 0x61 && code <= 0x7a);
}

function isAsciiDigit(code: number): boolean {
  return code >= 0x30 && code <= 0x39;
}

function isKeyCharCode(code: number): boolean {
  return isAsciiLetter(code) || isAsciiDigit(code) || code === 0x2d || code === 0x5f;
}

function isBearerCoreCharCode(code: number): boolean {
  return isKeyCharCode(code) || code === 0x2e || code === 0x7e || code === 0x2b || code === 0x2f;
}

function isOpaqueCharCode(code: number): boolean {
  return isBearerCoreCharCode(code);
}

function equalsAsciiIgnoreCase(value: string, index: number, expected: string): boolean {
  if (index + expected.length > value.length) return false;
  for (let offset = 0; offset < expected.length; offset += 1) {
    const actualCode = value.charCodeAt(index + offset);
    const expectedCode = expected.charCodeAt(offset);
    const folded = actualCode >= 0x41 && actualCode <= 0x5a ? actualCode + 0x20 : actualCode;
    if (folded !== expectedCode) return false;
  }
  return true;
}

function bearerMatch(value: string, index: number): Match | null {
  if (!equalsAsciiIgnoreCase(value, index, "bearer")) return null;
  if (index > 0 && isKeyCharCode(value.charCodeAt(index - 1))) return null;

  const schemeEnd = index + 6;
  if (value.charCodeAt(schemeEnd) !== 0x20) return null;
  let tokenStart = schemeEnd;
  while (value.charCodeAt(tokenStart) === 0x20) tokenStart += 1;

  let end = tokenStart;
  while (end < value.length && isBearerCoreCharCode(value.charCodeAt(end))) end += 1;
  if (end === tokenStart) return null;
  while (value.charCodeAt(end) === 0x3d) end += 1;

  return { start: tokenStart, end, replacement: "***" };
}

function prefixedKeyMatch(value: string, index: number): Match | null {
  if (index > 0 && isOpaqueCharCode(value.charCodeAt(index - 1))) return null;
  const prefix = value.slice(index, index + 3);
  if (prefix !== "sk-" && prefix !== "ak-" && prefix !== "pk-") return null;

  let end = index + 3;
  while (end < value.length && isOpaqueCharCode(value.charCodeAt(end))) end += 1;
  if (end - (index + 3) < PREFIXED_KEY_BODY_MIN) return null;
  while (value.charCodeAt(end) === 0x3d) end += 1;

  const token = value.slice(index, end);
  return {
    start: index,
    end,
    replacement: `${token.slice(0, 6)}…${token.slice(-2)}`,
  };
}

function opaqueTokenMatch(value: string, index: number): Match | null {
  if (!isOpaqueCharCode(value.charCodeAt(index))) return null;
  if (index > 0 && isOpaqueCharCode(value.charCodeAt(index - 1))) return null;

  let end = index + 1;
  while (end < value.length && isOpaqueCharCode(value.charCodeAt(end))) end += 1;
  if (end - index < OPAQUE_TOKEN_MIN) return null;
  while (value.charCodeAt(end) === 0x3d) end += 1;

  const token = value.slice(index, end);
  return {
    start: index,
    end,
    replacement: `${token.slice(0, 4)}…${token.slice(-2)}`,
  };
}

const CREDENTIAL_WORDS = new Set([
  "key",
  "apikey",
  "accesskey",
  "secretkey",
  "token",
  "accesstoken",
  "refreshtoken",
  "idtoken",
  "authtoken",
  "sessiontoken",
  "secret",
  "clientsecret",
  "password",
  "passwd",
  "pwd",
  "passphrase",
  "credential",
  "credentials",
  "signature",
  "sig",
  "auth",
  "authorization",
]);

/**
 * True when a header, query parameter or JSON field name says it carries a credential. The name is
 * split into words (`-`, `_`, camelCase), so `x-session-token`, `clientSecret` and `api_key` match
 * while `max_tokens`, `keyword` and `author` do not.
 */
export function isCredentialName(name: string): boolean {
  const words = name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/);
  return words.some((word) => CREDENTIAL_WORDS.has(word));
}

const REDACTED = "[REDACTED]";

/** Index of the quote that closes the JSON string whose opening quote is at `open`, or -1. */
function stringEnd(value: string, open: number): number {
  for (let index = open + 1; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code === 0x5c) index += 1;
    else if (code === 0x22) return index;
  }
  return -1;
}

function skipSpaces(value: string, index: number): number {
  while (index < value.length && /\s/.test(value[index])) index += 1;
  return index;
}

/**
 * Replace the value of every `"name": "value"` pair whose name is a credential name. One pass,
 * each character is read once, so a long or unbalanced string cannot make it slow.
 */
function maskCredentialFields(value: string): string {
  let output = "";
  let literalStart = 0;
  let index = value.indexOf('"');
  while (index !== -1) {
    const nameEnd = stringEnd(value, index);
    if (nameEnd === -1) break;
    const colon = skipSpaces(value, nameEnd + 1);
    const valueStart = value[colon] === ":" ? skipSpaces(value, colon + 1) : -1;
    if (valueStart === -1 || value[valueStart] !== '"') {
      index = value.indexOf('"', nameEnd + 1);
      continue;
    }
    const valueEnd = stringEnd(value, valueStart);
    if (valueEnd === -1) break;
    if (isCredentialName(value.slice(index + 1, nameEnd))) {
      output += value.slice(literalStart, valueStart + 1) + REDACTED;
      literalStart = valueEnd;
    }
    index = value.indexOf('"', valueEnd + 1);
  }
  return literalStart === 0 ? value : output + value.slice(literalStart);
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
}

/** Mask the value of every credential-named query parameter in a request path. */
export function maskUrlQuery(path: string): string {
  const queryStart = path.indexOf("?");
  if (queryStart === -1) return path;
  const query = path
    .slice(queryStart + 1)
    .split("&")
    .map((pair) => {
      const eq = pair.indexOf("=");
      if (eq === -1) return pair;
      return isCredentialName(safeDecode(pair.slice(0, eq)))
        ? `${pair.slice(0, eq + 1)}${REDACTED}`
        : pair;
    })
    .join("&");
  return `${path.slice(0, queryStart + 1)}${query}`;
}

/**
 * Mask Bearer credentials, provider-style keys, long opaque tokens, and the string value of any
 * JSON field whose name says it is a credential.
 */
export function maskSecret(value: string): string {
  return maskScannedSecrets(maskCredentialFields(value));
}

function maskScannedSecrets(value: string): string {
  let output = "";
  let literalStart = 0;
  let index = 0;

  while (index < value.length) {
    const match =
      bearerMatch(value, index) ?? prefixedKeyMatch(value, index) ?? opaqueTokenMatch(value, index);
    if (!match) {
      index += 1;
      continue;
    }

    output += value.slice(literalStart, match.start);
    output += match.replacement;
    index = match.end;
    literalStart = match.end;
  }

  if (literalStart === 0) return value;
  return output + value.slice(literalStart);
}
