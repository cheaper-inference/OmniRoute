/**
 * Lexical path primitives shared by workspace hints and the tool-argument policy.
 *
 * Nothing here stats, realpaths or resolves a symlink: these are shape decisions on strings, never
 * proof that a client can reach a file.
 */

export function isAbsolutePathLike(value: string): boolean {
  return /^\//.test(value) || /^[A-Za-z]:[\\/]/.test(value) || /^\\\\[^\\]/.test(value);
}

/** One leading backslash is a Windows root, not a relative segment. */
export function isRootedBackslashPath(value: string): boolean {
  return /^\\[^\\]/.test(value);
}

export function segmentsOf(value: string): string[] {
  return normalizeLexicalPath(value).split("/").filter(Boolean);
}

/**
 * Lexical normalization for comparison: unified separators, collapsed segments, and Windows
 * trailing dots/spaces dropped per component (8.3 and Win32 both ignore them). An enclosing `..`
 * that would leave a relative path is kept as a segment so callers still see the traversal.
 */
function lexicalRoot(value: string): { prefix: string; rest: string } {
  const drive = /^([A-Za-z]:)(?:\/|$)/.exec(value);
  if (drive) return { prefix: `${drive[1].toLowerCase()}/`, rest: value.slice(drive[1].length) };
  if (value.startsWith("//")) return { prefix: "//", rest: value.slice(2) };
  if (value.startsWith("/")) return { prefix: "/", rest: value.slice(1) };
  return { prefix: "", rest: value };
}

export function normalizeLexicalPath(value: string): string {
  const unified = value.replace(/\\/g, "/");
  const { prefix, rest } = lexicalRoot(unified);
  const out: string[] = [];
  for (const raw of rest.split("/")) {
    // Win32 trims trailing spaces before deciding what a component is, then strips trailing dots
    // from a name. `.. ` is therefore a parent segment, and `.ssh.` is `.ssh`.
    const trimmedSpace = raw.replace(/ +$/, "");
    const dotsOnly = trimmedSpace.replace(/ /g, "");
    // `.. `, `. .` and `..` all resolve to the same segment; anything else just loses name dots.
    const segment = /^\.{1,2}$/.test(dotsOnly) ? dotsOnly : trimmedSpace.replace(/\.+$/, "");
    if (!segment || segment === ".") continue;
    if (segment === "..") {
      if (out.length > 0 && out[out.length - 1] !== "..") out.pop();
      else if (!prefix) out.push("..");
      continue;
    }
    out.push(segment);
  }
  return prefix + out.join("/");
}

/** True when `target` resolves inside `root`; comparing components, never string prefixes. */
export function isWithinRoot(target: string, root: string): boolean {
  const isUnc = (value: string) => /^[\\/]{2}[^\\/]/.test(value);
  const windowsRoot =
    /^[A-Za-z]:[\\/]/.test(root) ||
    isUnc(root) ||
    (isRootedBackslashPath(target) && /^\/[A-Za-z]:\//.test(root));
  const comparisonSegments = (value: string) => {
    const segments = segmentsOf(value);
    return windowsRoot ? segments.map((segment) => segment.toLowerCase()) : segments;
  };
  let outer = comparisonSegments(root);
  let inner = comparisonSegments(target);
  const driveOf = (segments: string[]) =>
    segments.length > 0 && /^[a-z]:$/.test(segments[0]) ? segments[0] : null;
  const outerDrive = driveOf(outer);
  const innerDrive = driveOf(inner);
  // A target that names a drive must name the same one. A drive-less target inherits the root's
  // drive, which is what a rooted-backslash argument means on that client. Anything else -- a UNC
  // share root against a local drive path, or two different drives -- is a different place.
  if (innerDrive && innerDrive !== outerDrive) return false;
  // A UNC share and a non-UNC path are different namespaces even when their segments spell the same.
  if (isUnc(target) !== isUnc(root)) return false;
  if (outerDrive) outer = outer.slice(1);
  if (innerDrive) inner = inner.slice(1);
  if (outer.length > inner.length) return false;
  return outer.every((segment, index) => segment === inner[index]);
}
