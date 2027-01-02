/** Locate an object's closing brace without counting braces inside JSON strings. */
export function findBalancedJsonEnd(text: string, startIndex: number): number {
  if (startIndex < 0 || startIndex >= text.length || text[startIndex] !== "{") return -1;

  let depth = 0;

  for (let index = startIndex; index < text.length; index += 1) {
    const char = text[index];

    if (char === '"') {
      index = findStringEnd(text, index);
      if (index === -1) return -1;
      continue;
    }

    if (char === "{") {
      depth += 1;
      continue;
    }

    if (char === "}") {
      depth -= 1;
      if (depth === 0) return index;
    }
  }

  return -1;
}

function findStringEnd(text: string, openingQuote: number): number {
  for (let index = openingQuote + 1; index < text.length; index += 1) {
    if (text[index] === '"') return index;
    if (text[index] === "\\") index += 1;
  }
  return -1;
}
