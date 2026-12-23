/**
 * Single monotonic pass over reference edges: source and target pins are distinct
 * sets and duplicates collapse. No iterative fixed-point walk.
 */
export function computeReferenceClosurePins<T>(edges: readonly (readonly [T, T])[]): {
  sourcePins: Set<T>;
  targetPins: Set<T>;
} {
  const sourcePins = new Set<T>();
  const targetPins = new Set<T>();
  for (const [source, target] of edges) {
    sourcePins.add(source);
    targetPins.add(target);
  }
  return { sourcePins, targetPins };
}
