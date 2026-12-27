// One ordered list of leaf references. Never archive an index inside another block.
export const PACK_AFTER = 12;
export const PACK_HEADER = "[CCR packed index]\n";
const line = /^\[CCR retrieve hash=([a-f0-9]{24}) chars=(\d+)\] /;

export function packedEntries(content: string) {
  if (!content.startsWith(PACK_HEADER)) return [];
  const entries: { hash: string; chars: number }[] = [];
  for (const item of content.slice(PACK_HEADER.length).split("\n")) {
    const match = line.exec(item);
    if (!match || !Number.isSafeInteger(Number(match[2]))) return [];
    entries.push({ hash: match[1], chars: Number(match[2]) });
  }
  return entries;
}

// Only locally generated markers reach this function. Preserve section labels,
// collapse whitespace and keep previews on one line so text cannot add a tag.
export function indexLine(marker: string) {
  // Packing removes message framing only. Keep every character of the original
  // label and excerpt, including distinguishing details near the end.
  return marker.replace(/[\r\n]+/g, " ");
}
