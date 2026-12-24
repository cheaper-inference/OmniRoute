// The characters `.` does not match.
const LINE_BREAK = /[\n\r\u2028\u2029]/;

function lineHasInOrder(line: string, parts: readonly RegExp[]): boolean {
  let rest = line;
  for (const part of parts) {
    const found = part.exec(rest);
    if (!found) return false;
    rest = rest.slice(found.index + found[0].length);
  }
  return true;
}

/**
 * Matches what `/first.*second.*last/` matches, in linear time: each part is searched once, after
 * the previous one. The first match of a part is enough, because a later match only leaves less
 * text for the parts that follow.
 *
 * Every part but the last is a plain word. Only the first may begin with `\b`.
 */
export function inOrder(...parts: RegExp[]): Pick<RegExp, "test"> {
  // String(): callers pass error texts that can be missing, and RegExp.test converts them too.
  return {
    test: (text) =>
      String(text)
        .split(LINE_BREAK)
        .some((line) => lineHasInOrder(line, parts)),
  };
}
