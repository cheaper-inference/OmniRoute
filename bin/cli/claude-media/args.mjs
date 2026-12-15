/** Parse only a typed /omni-media invocation. No filesystem access or shell expansion.
 * @param {string} args
 * @returns {{paths:string[],question:string}}
 */
export function parseOmniMediaArgs(args) {
  const invalid = () => new Error("native_media_invalid");
  if (
    typeof args !== "string" ||
    args.length > 32768 ||
    args.includes("\0") ||
    args.includes("[[omni-media:") ||
    /<\/?command-|!\s*`|```\s*!|\$\{CLAUDE_/i.test(args)
  )
    throw invalid();

  const paths = [];
  let i = 0;
  while (i < args.length) {
    while (i < args.length && /\s/.test(args[i])) i++;
    if (args.startsWith("--", i) && /\s/.test(args[i + 2])) {
      const question = args.slice(i + (args.startsWith("\r\n", i + 2) ? 4 : 3));
      if (!question.trim() || paths.length === 0) throw invalid();
      return { paths, question };
    }
    if (paths.length === 2) throw invalid();
    const quote = /['"]/.test(args[i]) ? args[i++] : "";
    let path = "";
    while (i < args.length) {
      const c = args[i++];
      if (quote) {
        if (c === quote) {
          if (args[i] === quote) {
            path += args[i++];
            continue;
          }
          if (i < args.length && !/\s/.test(args[i])) throw invalid();
          break;
        }
      } else {
        if (/\s/.test(c)) break;
        if (/['"]/.test(c)) throw invalid();
        if (c === "\\" && args[i] === " ") {
          path += args[i++];
          continue;
        }
      }
      path += c;
    }
    if (!path || path.length > 4096 || /[\r\n]/.test(path)) throw invalid();
    paths.push(path);
  }
  throw invalid();
}
