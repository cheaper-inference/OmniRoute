import {
  CREDENTIAL_PATTERNS,
  LABELLED_SECRET_TAIL,
} from "@omniroute/open-sse/utils/credentialPatterns.ts";

const TOKEN_BOUNDARY = /[\s"'\\{}\[\],]/;
const IMAGE_DATA = /data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]*/g;
const AUTH_TAIL =
  /(?:authorization|x-api-key|api-key|apikey)["']?\s*[:=]\s*["']?(?:(?:Bearer|Basic|Token)\s+)?[A-Za-z0-9._~+/=-]*$/i;

function beforeCrossingMatch(text: string, pattern: RegExp, cut: number, forward = false): number {
  for (const match of text.matchAll(
    new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g")
  )) {
    const start = match.index!;
    if (start < cut && start + match[0].length > cut)
      return forward ? start + match[0].length : start;
  }
  return cut;
}

function cutBeforeSensitiveSpan(text: string, cut: number): number {
  const auth = AUTH_TAIL.exec(text);
  if (auth) cut = Math.min(cut, auth.index);
  const labelled = LABELLED_SECRET_TAIL.exec(text);
  if (labelled) cut = Math.min(cut, labelled.index);
  cut = beforeCrossingMatch(text, IMAGE_DATA, cut);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut);
  return cut;
}

/** Cut raw text before an unfinished lexical token or any complete sensitive span. */
export function credentialSafeCut(text: string, desired: number): number {
  let tailStart = text.length;
  while (tailStart > 0 && !TOKEN_BOUNDARY.test(text[tailStart - 1])) tailStart--;
  return cutBeforeSensitiveSpan(text, Math.min(desired, tailStart));
}

/**
 * Cut raw text before any complete or still-arriving sensitive span, but do NOT back off an
 * unfinished ordinary word. A channel drain runs when the lane it empties is about to be
 * followed by another lane, so a withheld word would otherwise be released only at flush -
 * after the answer has already streamed. Splitting a plain word across frames is harmless;
 * splitting a credential is not, and that case is still cut here.
 */
export function credentialPatternSafeCut(text: string, desired: number): number {
  return cutBeforeSensitiveSpan(text, desired);
}

/** A complete catalog match may be emitted atomically when it exceeds the window. */
export function credentialCompleteCut(text: string, desired: number): number {
  let cut = beforeCrossingMatch(text, IMAGE_DATA, desired, true);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut, true);
  return cut;
}
