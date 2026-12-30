import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const MAX_WALK_UP = 8;

/** Search each anchor and up to eight parents before trying the next anchor. */
export function firstAncestorWith(anchors: string[], relPath: string): string | null {
  for (const anchor of anchors) {
    if (!anchor) continue;
    let dir = resolve(anchor);
    for (let i = 0; i <= MAX_WALK_UP; i++) {
      if (existsSync(join(dir, relPath))) return dir;
      const parent = dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return null;
}

// Standalone bundles can embed build-time module locations. Use the runtime
// working directory and entry script instead.
export function runtimeAnchors(): string[] {
  const anchors = [process.cwd()];
  const argv1 = process.argv[1];
  if (typeof argv1 === "string" && argv1) anchors.push(dirname(argv1));
  return anchors;
}

export function resolveWorkerPath(jsRelative: string, tsRelative: string): string {
  const anchors = runtimeAnchors();

  // The tracked .js file is only a Turbopack build-time placeholder in the source tree.
  // A colocated bundle has its own ESM scope, written by colocate-standalone.mjs.
  const jsRoot = firstAncestorWith(anchors, jsRelative);
  if (
    jsRoot &&
    (!existsSync(join(jsRoot, tsRelative)) ||
      existsSync(join(dirname(join(jsRoot, jsRelative)), "package.json")))
  )
    return join(jsRoot, jsRelative);

  // Dev: the .ts source.
  const tsRoot = firstAncestorWith(anchors, tsRelative);
  if (tsRoot) return join(tsRoot, tsRelative);

  // Nothing found — return a cwd-relative .js path; the spawn will fail-open.
  return join(process.cwd(), jsRelative);
}
