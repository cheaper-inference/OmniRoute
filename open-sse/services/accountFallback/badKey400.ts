/**
 * xAI and the Gemini API answer a revoked or mistyped API key with HTTP 400, not 401, so the
 * status-based auth handling never sees it. Match the two wire signatures on those two
 * providers only: the same words from another provider, or any other 400 body, are not a
 * credential verdict.
 */
const XAI_BAD_KEY = /\bincorrect api key provided\b/i;
const BAD_KEY_400: Readonly<Record<string, RegExp>> = {
  xai: XAI_BAD_KEY,
  "xai-oauth": XAI_BAD_KEY,
  gemini: /\bapi key not valid\b|\bAPI_KEY_(?:INVALID|EXPIRED)\b/i,
};

export function isBadKey400(
  provider: string | null | undefined,
  status: number,
  errorText: unknown
): boolean {
  if (status !== 400 || !provider || typeof errorText !== "string") return false;
  return BAD_KEY_400[provider]?.test(errorText) ?? false;
}
