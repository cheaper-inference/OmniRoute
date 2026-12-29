import { CREDENTIAL_PATTERNS } from "@omniroute/open-sse/utils/credentialPatterns.ts";
import { IMAGE_DATA } from "./credentialStreamBoundary";
import { EXACT_VALUE_PLACEHOLDER, exactValueRanges } from "@/shared/utils/credentialExactValues";

/**
 * A stretch of a text that the credential catalog masks. `mask` is where the masked part starts:
 * it differs from `start` when the pattern keeps a label in front of the value.
 */
export type CredentialSpan = { start: number; mask: number; end: number; label: string };

/**
 * What is known of the values held as one text: the spans found so far, apart from each other,
 * and where the values that can still open a credential start.
 */
export type HeldValues = { spans: CredentialSpan[]; starts: number[] };

/** The fixed prefixes of the catalog, and how far back a value that opens with one is read. */
export type ValuePrefixes = { prefixes: string[]; window: number };

// The values read again when a new one arrives: the latest ones, whatever they hold, and as many
// earlier ones that open with a fixed prefix.
const RECENT_VALUES = 4;
const PREFIXED_VALUES = 8;

// As long as the text it stands for. No pattern reads into it, as with `[REDACTED:…]`.
const blank = (length: number): string => "[" + ":".repeat(length - 2) + "]";

/**
 * Where the catalog masks `text`. The patterns run in catalog order, each on what the earlier
 * ones left, as in `redactCredentials`, so masking these spans gives the same text. Image data
 * URLs are left out.
 */
export function credentialSpans(text: string): CredentialSpan[] {
  const spans: CredentialSpan[] = [];
  let rest = text.replace(IMAGE_DATA, (url) => blank(url.length));
  // The operator's exact values come first, as in `redactCredentials`.
  for (const [start, end] of exactValueRanges(text)) {
    spans.push({ start, mask: start, end, label: EXACT_VALUE_PLACEHOLDER });
    rest = rest.slice(0, start) + blank(end - start) + rest.slice(end);
  }
  for (const { regex, replacement } of CREDENTIAL_PATTERNS) {
    const keepsLabel = replacement.startsWith("$1");
    rest = rest.replace(regex, (match: string, ...args: unknown[]) => {
      const start = Number(args[args.length - 2]);
      const kept = keepsLabel ? String(args[0]) : "";
      spans.push({
        start,
        mask: start + kept.length,
        end: start + match.length,
        label: keepsLabel ? replacement.slice(2) : replacement,
      });
      return kept + blank(match.length - kept.length);
    });
  }
  return spans;
}

/**
 * Where values joined as `text` are masked: what the catalog finds in the joined text, the spans
 * `own` that each value has by itself, and what the catalog finds next to those once they are
 * out of the way.
 */
export function joinedSpans(text: string, own: CredentialSpan[]): CredentialSpan[] {
  if (!own.length) return credentialSpans(text);
  let rest = "";
  let read = 0;
  for (const { mask, end } of mergeSpans(own)) {
    rest += text.slice(read, mask) + blank(end - mask);
    read = end;
  }
  return [...credentialSpans(text), ...own, ...credentialSpans(rest + text.slice(read))];
}

/**
 * Add the value `text` to the ones held as `held`. What the catalog finds in it alone stays
 * masked, and so does what it finds from the start of an earlier value to the end of this one:
 * neither depends on what comes before or after.
 */
export function addValue(
  { spans, starts }: HeldValues,
  held: string,
  text: string,
  { prefixes, window }: ValuePrefixes
): HeldValues {
  if (!text) return { spans, starts };
  const joined = held + text;
  const opens = (start: number): boolean =>
    held.length - start <= window &&
    prefixes.some(
      (prefix) =>
        joined.startsWith(prefix, start) ||
        prefix.startsWith(joined.slice(start, start + prefix.length))
    );
  const read = [
    ...starts.slice(0, -RECENT_VALUES).filter(opens).slice(-PREFIXED_VALUES),
    ...starts.slice(-RECENT_VALUES),
  ];
  const found = [...read, held.length].flatMap((start) =>
    shiftSpans(credentialSpans(joined.slice(start)), start)
  );
  return { spans: mergeSpans([...spans, ...found]), starts: [...read, held.length] };
}

/** What stays known once the first `length` characters have left. */
export function dropHead({ spans, starts }: HeldValues, length: number): HeldValues {
  return {
    spans: shiftSpans(
      spans.filter(({ end }) => end > length),
      -length
    ),
    starts: starts.filter((start) => start >= length).map((start) => start - length),
  };
}

function shiftSpans(spans: CredentialSpan[], by: number): CredentialSpan[] {
  return spans.map(({ start, mask, end, label }) => ({
    start: start + by,
    mask: mask + by,
    end: end + by,
    label,
  }));
}

/** Put spans in order, with the ones that cross as one under the first label. */
function mergeSpans(spans: CredentialSpan[]): CredentialSpan[] {
  const merged: CredentialSpan[] = [];
  for (const span of [...spans].sort((a, b) => a.mask - b.mask || b.end - a.end)) {
    const last = merged[merged.length - 1];
    if (last && span.mask < last.end) {
      last.start = Math.min(last.start, span.start);
      last.end = Math.max(last.end, span.end);
    } else merged.push({ ...span });
  }
  return merged;
}

/** Mask every span of `text`. Spans that cross are masked as one, under the first label. */
export function maskSpans(text: string, spans: CredentialSpan[]): string {
  let masked = "";
  let shown = 0;
  for (const { mask, end, label } of mergeSpans(spans)) {
    masked += text.slice(shown, mask) + label;
    shown = end;
  }
  return masked + text.slice(shown);
}

/** Move a cut that falls inside a span, its label included, back to where the span starts. */
export function cutOutsideSpans(spans: CredentialSpan[], desired: number): number {
  let cut = desired;
  for (const { start, end } of [...spans].sort((a, b) => b.start - a.start))
    if (start < cut && end > cut) cut = start;
  return cut;
}
