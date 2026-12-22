import { CREDENTIAL_PATTERNS } from "@omniroute/open-sse/utils/credentialPatterns.ts";
import { IMAGE_DATA } from "./credentialStreamBoundary";

/**
 * A stretch of a text that the credential catalog masks. `mask` is where the masked part starts:
 * it differs from `start` when the pattern keeps a label in front of the value.
 */
export type CredentialSpan = { start: number; mask: number; end: number; label: string };

// As long as the text it stands for. No pattern reads into it, as with `[REDACTED:…]`.
const blank = (length: number): string =>
  length < 2 ? ":".repeat(length) : "[" + ":".repeat(length - 2) + "]";

/**
 * Where the catalog masks `text`. The patterns run in catalog order, each on what the earlier
 * ones left, as in `redactCredentials`, so masking these spans gives the same text. Image data
 * URLs are left out.
 */
export function credentialSpans(text: string): CredentialSpan[] {
  const spans: CredentialSpan[] = [];
  let rest = text.replace(IMAGE_DATA, (url) => blank(url.length));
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
  for (const { mask, end } of inOrder(own)) {
    if (end <= read) continue;
    const from = Math.max(mask, read);
    rest += text.slice(read, from) + blank(end - from);
    read = end;
  }
  return [...credentialSpans(text), ...own, ...credentialSpans(rest + text.slice(read))];
}

export function shiftSpans(spans: CredentialSpan[], by: number): CredentialSpan[] {
  return spans.map(({ start, mask, end, label }) => ({
    start: start + by,
    mask: mask + by,
    end: end + by,
    label,
  }));
}

const inOrder = (spans: CredentialSpan[]): CredentialSpan[] =>
  [...spans].sort((a, b) => a.mask - b.mask || b.end - a.end);

/** Mask every span of `text`. Spans that cross are masked as one, under the first label. */
export function maskSpans(text: string, spans: CredentialSpan[]): string {
  let masked = "";
  let shown = 0;
  for (const { mask, end, label } of inOrder(spans)) {
    if (mask >= shown) masked += text.slice(shown, mask) + label;
    shown = Math.max(shown, end);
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
