/**
 * Quote-aware composite-command splitter.
 *
 * Splits a shell command string on top-level `&&`, `||`, or `;` separators
 * (i.e. those NOT inside single quotes, double quotes, backtick subshells,
 * or `$(...)` subshells) and returns the LAST significant segment (trimmed).
 *
 * - No separator found → returns the input unchanged.
 * - Last segment is empty (e.g. trailing `&&`) → falls back to the previous non-empty one.
 * - O(n) char-by-char scan; zero RegExp over the full input (anti-ReDoS).
 */
export function lastCommandSegment(command: string): string {
  if (!command) return command;

  const state = { quote: "", depth: 0 };
  let start = 0;
  let last = "";
  for (let i = 0; i < command.length; i++) {
    const width = scanSeparator(command, i, state);
    if (!width) continue;
    last = command.slice(start, i).trim() || last;
    start = i + width;
    i = start - 1;
  }
  if (start === 0) return command;
  return command.slice(start).trim() || last || command;
}

const QUOTE_CHARS = ["'", '"', "`"];

/** Advance quote and parenthesis state and return the width of a top-level separator. */
function scanSeparator(
  command: string,
  i: number,
  state: { quote: string; depth: number }
): number {
  const ch = command[i];
  if (state.quote) {
    if (ch === state.quote) state.quote = "";
    // Preserve the existing treatment of substitutions inside double quotes.
    else if (state.quote === '"' && ch === "$" && command[i + 1] === "(") state.depth++;
    return 0;
  }
  if (ch === "(") {
    state.depth++;
    return 0;
  }
  if (state.depth > 0) {
    if (ch === ")") state.depth--;
    return 0;
  }
  if (QUOTE_CHARS.includes(ch)) state.quote = ch;
  if (ch === ";") return 1;
  if ((ch === "&" || ch === "|") && command[i + 1] === ch) return 2;
  return 0;
}
