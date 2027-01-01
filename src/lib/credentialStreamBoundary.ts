import {
  CREDENTIAL_PATTERNS,
  CREDENTIAL_LABEL_WORDS,
  LABELLED_SECRET_TAIL,
} from "@omniroute/open-sse/utils/credentialPatterns.ts";
import { exactValueRanges } from "@/shared/utils/credentialExactValues";

export const TOKEN_BOUNDARY = /[\s"'\\{}\[\],]/;
export const IMAGE_DATA = /data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]*/g;
const AUTH_LABEL =
  /(?:authorization|x-api-key|api-key|apikey)["']?\s*[:=]\s*["']?(?:(?:Bearer|Basic|Token)\s+)?/gi;
const AUTH_VALUE_CHAR = /[A-Za-z0-9._~+/=-]/;

/**
 * Where the first auth label whose value reaches the end of the text starts, or the length of
 * the text. The value is found first, from the end of the text.
 */
function authTailStart(text: string): number {
  let valueStart = text.length;
  while (valueStart > 0 && AUTH_VALUE_CHAR.test(text[valueStart - 1])) valueStart--;
  for (const label of text.matchAll(AUTH_LABEL))
    if (label.index! + label[0].length >= valueStart) return label.index!;
  return text.length;
}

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

/**
 * Move a cut that falls inside the operator's exact values to where they start, or end. Values
 * that overlap are one stretch, as where they are masked: a cut inside it would show the rest.
 */
function outsideExactValues(text: string, cut: number, forward = false): number {
  for (const [start, end] of exactValueRanges(text))
    if (start < cut && end > cut) return forward ? end : start;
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
    authTailStart(text),
    LABELLED_SECRET_TAIL.exec(text)?.index ?? text.length,
    labelFragmentStart(text)
  );
}

/** Where the last run of characters without a token boundary starts. */
export function lastTokenStart(text: string): number {
  let start = text.length;
  while (start > 0 && !TOKEN_BOUNDARY.test(text[start - 1])) start--;
  return start;
}

/** Cut raw text before an unfinished lexical token or any complete sensitive span. */
export function credentialSafeCut(text: string, desired: number): number {
  const cut = Math.min(desired, lastTokenStart(text), credentialSensitiveTailStart(text));
  return credentialMatchSafeCut(text, cut);
}

/** Back off only a complete sensitive span crossed by the proposed cut. */
export function credentialMatchSafeCut(text: string, desired: number): number {
  let cut = beforeCrossingMatch(text, IMAGE_DATA, desired);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut);
  return outsideExactValues(text, cut);
}

// The start of the text, a separator, or an escape such as "\n" in a JSON string.
const WORD_START = /(?:^|[^A-Za-z0-9]|\\[bfnrt])$/;
// "s", "a" and "ap" end many words; from three letters on, a label can start inside one.
const MIN_INNER_FRAGMENT = 3;

/** Whether a word starts at `at`: "sk" in "is sk", "Key" in "apiKey", but not "s" in "answers". */
export function startsWord(text: string, at: number): boolean {
  if (WORD_START.test(text.slice(Math.max(0, at - 2), at))) return true;
  return /[a-z]/.test(text[at - 1]) && /[A-Z]/.test(text[at]);
}

function openLabelStart(text: string): number {
  const start = labelFragmentStart(text);
  return text.length - start >= MIN_INNER_FRAGMENT || startsWord(text, start) ? start : text.length;
}

/**
 * Where a label or a sensitive span that touches the end of the text starts, or the length of
 * the text. An ordinary last word is not held back, unlike in `credentialSafeCut`: a channel
 * that is about to be followed by another one has to leave whole, up to what may still be a key.
 */
export function openCredentialStart(text: string): number {
  const last = text.length - 1;
  const span = credentialMatchSafeCut(text, last);
  return Math.min(
    authTailStart(text),
    LABELLED_SECRET_TAIL.exec(text)?.index ?? text.length,
    openLabelStart(text),
    span < last ? span : text.length
  );
}

/** A complete catalog match may be emitted atomically when it exceeds the window. */
export function credentialCompleteCut(text: string, desired: number): number {
  let cut = beforeCrossingMatch(text, IMAGE_DATA, desired, true);
  for (const { regex } of CREDENTIAL_PATTERNS) cut = beforeCrossingMatch(text, regex, cut, true);
  return outsideExactValues(text, cut, true);
}
