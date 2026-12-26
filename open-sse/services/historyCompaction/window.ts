/**
 * Selects unpinned 1-based original group indices inside [windowStart, windowEnd].
 * An empty window (null bounds or inverted bounds) omits nothing. Tool pairing is
 * group-internal by construction, so omission never separates a pair.
 */
export function selectOmissions(
  windowStart: number | null,
  windowEnd: number | null,
  isPinned: (groupIndex: number) => boolean
): number[] {
  if (windowStart === null || windowEnd === null || windowStart > windowEnd) return [];
  const omitted: number[] = [];
  for (let index = windowStart; index <= windowEnd; index += 1) {
    if (!isPinned(index)) omitted.push(index);
  }
  return omitted;
}
