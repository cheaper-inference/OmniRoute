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
