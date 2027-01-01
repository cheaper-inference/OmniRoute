/** What an error body says in the provider's own voice, for decisions that outlast the request. */

/**
 * An HTML page comes from a proxy, a CDN or a web front end. It is not a verdict on an account.
 * A JSON body is not a page, also when one of its strings holds markup.
 */
export function isHtmlPage(text: string): boolean {
  return /^[^{<]{0,200}<(?:!doctype\s+html|html|head|!--)/i.test(text);
}

// Escaped quotes, single quotes (not apostrophes), backticks, plain double quotes. The two
// branches of each repetition start with different characters, and an escaped quote never starts
// a plain run, so matching stays linear.
const QUOTED_RUNS = [
  /\\"(?:(?!\\")[\s\S])*\\"/g,
  /(?<![\p{L}\p{N}])'(?:[^']|(?<=\p{L})'(?=\p{L}))*'(?![\p{L}\p{N}])/gu,
  /`[^`]*`/g,
  /(?<!\\)"(?:\\[\s\S]|[^"\\])*"/g,
];

/**
 * Drops quoted words that an error repeats, such as `Unknown value: '...'`. A quoted run that
 * is a key or a value of an object, or an item of a JSON list, is the error's own field, and stays.
 */
function withoutQuotations(text: string): string {
  const json = /^\s*(?:\{|\[\s*["{[])/.test(text);
  return QUOTED_RUNS.reduce(
    (rest, run) =>
      rest.replace(run, (quoted: string, offset: number) => {
        const before = rest.slice(Math.max(0, offset - 40), offset).trimEnd();
        const after = rest.slice(offset + quoted.length, offset + quoted.length + 40);
        const own = json && quoted.startsWith('"') ? /^(?::|\s*[,\]])/ : /^:/;
        const field = before.endsWith(",") && own.test(after);
        return field || before === "" || /(?:[{[]|["']\s*:)$/.test(before) ? quoted : " ";
      }),
    text
  );
}

/**
 * A signal that stands outside quotes. The quote check runs only on a match, on capped text. A
 * signal in the part that the cap leaves out counts, because nothing shows that it is a quotation.
 */
export function saysUnquoted(text: string, capped: string, signals: readonly string[]): boolean {
  const matches = signals.filter((signal) => text.includes(signal));
  if (matches.length === 0) return false;
  const unquoted = withoutQuotations(capped);
  return matches.some((signal) => unquoted.includes(signal) || !capped.includes(signal));
}
