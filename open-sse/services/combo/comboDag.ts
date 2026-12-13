import { normalizeModelEntry } from "./targetSorters.ts";
import type { ComboLike } from "./types.ts";

function depthError(name: string, maxDepth: number): Error {
  return new Error(`Max combo nesting depth (${maxDepth}) exceeded at "${name}"`);
}

/** Cache only completed paths within one graph. Each root can have its own depth limit. */
export function indexComboDag(combos: ComboLike[], ancestors: ReadonlySet<string>) {
  const byName = new Map<string, ComboLike>();
  for (const combo of combos) {
    if (!byName.has(combo.name)) byName.set(combo.name, combo);
  }
  const active = new Set(ancestors);
  const longestPaths = new Map<string, string[]>();

  function visit(name: string, depth: number, maxDepth: number): string[] {
    if (depth > maxDepth) throw depthError(name, maxDepth);
    if (active.has(name)) throw new Error(`Circular combo reference detected: ${name}`);

    const cached = longestPaths.get(name);
    if (cached) {
      // A deeper entry point can put a previously valid suffix over the limit.
      const overflow = cached[maxDepth - depth + 1];
      if (overflow !== undefined) throw depthError(overflow, maxDepth);
      return cached;
    }

    active.add(name);
    let longest: string[] = [];
    try {
      for (const entry of byName.get(name)?.models ?? []) {
        const target = normalizeModelEntry(entry).model;
        if (!byName.has(target)) continue;
        const path = visit(target, depth + 1, maxDepth);
        if (path.length > longest.length) longest = path;
      }
    } finally {
      active.delete(name);
    }

    // The nesting limit bounds this copy, even for a graph with many parallel edges.
    const path = [name, ...longest];
    longestPaths.set(name, path);
    return path;
  }

  return (name: string, maxDepth: number, depth = 0): void => {
    visit(name, depth, maxDepth);
  };
}
