/** What an error body says in the provider's own voice, for decisions that outlast the request. */

/**
 * An HTML page comes from a proxy, a CDN or a web front end. It is not a verdict on an account.
 * A JSON body is not a page, also when one of its strings holds markup.
 */
export function isHtmlPage(text: string): boolean {
  return /^[^{<]{0,200}<(?:!doctype\s+html|html|head|!--)/i.test(text);
}

// Escaped quotes, single quotes (not apostrophes), backticks, plain double quotes. The two
// branches of each repetition start with different characters, so matching stays linear.
const QUOTED_RUNS = [
  /\\"(?:(?!\\")[\s\S])*\\"/g,
  /(?<![\p{L}\p{N}])'(?:[^']|(?<=\p{L})'(?=\p{L}))*'(?![\p{L}\p{N}])/gu,
  /`[^`]*`/g,
  /"(?:\\[\s\S]|[^"\\])*"/g,
];

/**
 * Drops quoted words that an error repeats, such as `Unknown value: '...'`. A quoted run that
 * is a key or a value of an object is the error's own field, and stays.
 */
function withoutQuotations(text: string): string {
  return QUOTED_RUNS.reduce(
    (rest, run) =>
      rest.replace(run, (quoted: string, offset: number) => {
        const before = rest.slice(Math.max(0, offset - 40), offset).trimEnd();
        const key = before.endsWith(",") && rest[offset + quoted.length] === ":";
        return key || before === "" || /(?:[{[]|["']\s*:)$/.test(before) ? quoted : " ";
      }),
    text
  );
}

/** A signal that stands outside quotes. The quote check runs only on a match, on capped text. */
export function saysUnquoted(text: string, capped: string, signals: readonly string[]): boolean {
  const found = (part: string) => signals.some((signal) => part.includes(signal));
  return found(text) && found(withoutQuotations(capped));
}
