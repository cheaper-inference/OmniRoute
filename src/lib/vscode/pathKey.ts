/** Stands in for the key of a path-token URL. Same text the API-key audit rows use. */
const PATH_KEY_PLACEHOLDER = "[redacted]";

/** Position of the key segment in a `/vscode/<key>/…`, `/vscode/raw/<key>/…` or
 *  `/vscode/combos/<key>/…` path split on "/", or -1. Any prefix may come before `vscode`
 *  (`/v1`, `/api/v1`, none). Empty segments are skipped. */
export function findPathKeySegment(segments: string[]): number {
  const positions = segments.flatMap((segment, index) => (segment.trim() ? [index] : []));
  const vscodeAt = positions.findIndex(
    (index) => segments[index].trim().toLowerCase() === "vscode"
  );
  if (vscodeAt === -1) return -1;

  const next = positions[vscodeAt + 1];
  if (next === undefined) return -1;
  const isGroup = ["raw", "combos"].includes(segments[next].trim().toLowerCase());
  return isGroup ? (positions[vscodeAt + 2] ?? -1) : next;
}

/** The path with the key segment replaced. It goes by position, so it does not matter which prefix
 *  or percent-encoding the client used, nor whether the key is valid. */
export function redactPathKey(pathname: string): string {
  const segments = pathname.split("/");
  const keyAt = findPathKeySegment(segments);
  if (keyAt === -1) return pathname;
  segments[keyAt] = PATH_KEY_PLACEHOLDER;
  return segments.join("/");
}
