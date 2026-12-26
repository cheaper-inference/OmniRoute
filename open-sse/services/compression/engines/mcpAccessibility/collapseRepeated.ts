import { MCP_ACCESSIBILITY_DEFAULTS } from "./constants.ts";

const SIBLING_PATTERN = /^(\s*)-\s*([a-zA-Z]+)\b/;

/**
 * Extract every `[ref=eNN]` anchor from a blob, preserving order, de-duplicated. These refs are how
 * an agent clicks elements, so they MUST survive collapse. Uses the shared `preserveRefPattern`.
 */
export function extractRefs(text: string): string[] {
  const seen = new Set<string>();
  const refs: string[] = [];
  // Fresh regex per call: the shared pattern carries the global flag (stateful lastIndex).
  const pattern = new RegExp(
    MCP_ACCESSIBILITY_DEFAULTS.preserveRefPattern.source,
    MCP_ACCESSIBILITY_DEFAULTS.preserveRefPattern.flags
  );
  for (const m of text.matchAll(pattern)) {
    if (!seen.has(m[0])) {
      seen.add(m[0]);
      refs.push(m[0]);
    }
  }
  return refs;
}

export function findNthSiblingEnd(
  lines: string[],
  start: number,
  indent: string,
  role: string,
  n: number
): number {
  let count = 0;
  for (let k = start; k < lines.length; k++) {
    const mm = lines[k].match(SIBLING_PATTERN);
    if (mm && mm[1] === indent && mm[2] === role) {
      count++;
      if (count > n) return k;
    }
  }
  return lines.length;
}

export function findLastNSiblingStart(
  lines: string[],
  end: number,
  indent: string,
  role: string,
  n: number
): number {
  const positions: number[] = [];
  for (let k = 0; k < end; k++) {
    const mm = lines[k].match(SIBLING_PATTERN);
    if (mm && mm[1] === indent && mm[2] === role) positions.push(k);
  }
  return positions.length >= n ? positions[positions.length - n] : end;
}

function siblingRunEnd(lines: string[], start: number, indent: string, role: string): number {
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    const sibling = line.match(SIBLING_PATTERN);
    if (sibling && sibling[1] === indent && sibling[2] === role) continue;
    if (line.startsWith(`${indent} `) || line.startsWith(`${indent}\t`)) continue;
    // Noise removal can leave blank lines between siblings.
    if (line.trim() !== "") return i;
  }
  return lines.length;
}

export function collapseRepeated(
  text: string,
  threshold: number,
  keepHead: number,
  keepTail: number
): string {
  const lines = text.split("\n");
  const out: string[] = [];
  function appendLines(start: number, end: number): void {
    for (let k = start; k < end; k++) out.push(lines[k]);
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const m = line.match(SIBLING_PATTERN);
    if (!m) {
      out.push(line);
      i++;
      continue;
    }
    const indent = m[1];
    const role = m[2];
    const j = siblingRunEnd(lines, i, indent, role);
    const groupLen = j - i;
    if (groupLen >= threshold) {
      const headEnd = findNthSiblingEnd(lines, i, indent, role, keepHead);
      const tailStart = findLastNSiblingStart(lines, j, indent, role, keepTail);
      appendLines(i, headEnd);
      out.push(
        `${indent}... [${groupLen - keepHead - keepTail} similar "${role}" items omitted by OmniRoute MCP filter]`
      );
      // BUG A invariant: the omitted middle siblings carry [ref=eNN] anchors the agent needs to
      // click. Extract every ref from the dropped lines and keep them alongside the notice so
      // extractRefs(input) ⊆ extractRefs(output) always holds.
      const omittedRefs = extractRefs(lines.slice(headEnd, tailStart).join("\n"));
      if (omittedRefs.length > 0) {
        out.push(
          `${indent}  [refs of omitted "${role}" items (clickable): ${omittedRefs.join(" ")}]`
        );
      }
      appendLines(tailStart, j);
    } else {
      appendLines(i, j);
    }
    i = j;
  }
  return out.join("\n");
}
