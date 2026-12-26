import {
  CREDENTIAL_PATTERNS,
  CREDENTIAL_LABEL_WORDS,
  LABELLED_SECRET_TAIL,
} from "@omniroute/open-sse/utils/credentialPatterns.ts";

export const TOKEN_BOUNDARY = /[\s"'\\{}\[\],]/;
export const IMAGE_DATA = /data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]*/g;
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

const LABEL_FRAGMENTS = [
  ...new Set(
    CREDENTIAL_LABEL_WORDS.flatMap((word) =>
      Array.from({ length: word.length }, (_, index) => word.slice(0, index + 1))
    )
  ),
].sort((left, right) => right.length - left.length);
const LABEL_WORDS = [...CREDENTIAL_LABEL_WORDS].sort((left, right) => right.length - left.length);
const MAX_LABEL_LENGTH = LABEL_WORDS[0].length;

function labelFragmentStart(text: string): number {
  let end = text.length;
  while (end > 0 && /\s/.test(text[end - 1])) end--;
  if (end > 0 && /["']/.test(text[end - 1])) end--;
  const tail = text.slice(Math.max(0, end - MAX_LABEL_LENGTH), end).toLowerCase();
  // A partial word can grow only before a quote or whitespace has closed it.
  const fragments = end === text.length ? LABEL_FRAGMENTS : LABEL_WORDS;
  const fragment = fragments.find((word) => tail.endsWith(word));
  return fragment === undefined ? text.length : end - fragment.length;
}

/** Preserve explicit credential labels until their trailing values can be masked. */
export function credentialSensitiveTailStart(text: string): number {
  return Math.min(
    AUTH_TAIL.exec(text)?.index ?? text.length,
    LABELLED_SECRET_TAIL.exec(text)?.index ?? text.length,
    labelFragmentStart(text)
  );
}

/** Cut raw text before an unfinished lexical token or any complete sensitive span. */
export function credentialSafeCut(text: string, desired: number): number {
  let cut = desired;
  let tailStart = text.length;
  while (tailStart > 0 && !TOKEN_BOUNDARY.test(text[tailStart - 1])) tailStart--;
  cut = Math.min(cut, tailStart, credentialSensitiveTailStart(text));
  return credentialMatchSafeCut(text, cut);
}

/** Back off only a complete sensitive span crossed by the proposed cut. */
export function credentialMatchSafeCut(text: string, desired: number): number {
  let cut = beforeCrossingMatch(text, IMAGE_DATA, desired);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut);
  return cut;
}

/**
 * Cut raw text before any complete or still-arriving sensitive span, but do NOT back off an
 * unfinished ordinary word. A channel drain runs when the lane it empties is about to be
 * followed by another lane, so a withheld word would otherwise be released only at flush -
 * after the answer has already streamed. Splitting a plain word across frames is harmless;
 * splitting a credential is not, and that case is still cut here.
 */
export function credentialPatternSafeCut(text: string, desired: number): number {
  const auth = AUTH_TAIL.exec(text)?.index ?? text.length;
  const labelled = LABELLED_SECRET_TAIL.exec(text)?.index ?? text.length;
  return credentialMatchSafeCut(text, Math.min(desired, auth, labelled));
}

/** A complete catalog match may be emitted atomically when it exceeds the window. */
export function credentialCompleteCut(text: string, desired: number): number {
  let cut = beforeCrossingMatch(text, IMAGE_DATA, desired, true);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut, true);
  return cut;
}
