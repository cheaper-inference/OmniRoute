export interface TokenEstimate {
  tokens: number;
  exhausted: boolean;
}

export function estimateStructureTokens(value: unknown, limit: number): TokenEstimate {
  let tokens = 0;
  let visited = 0;
  const maxNodes = 10_000;
  const stack: Array<{ value: unknown; depth: number }> = [{ value, depth: 0 }];

  // Return a terminal estimate only when a bound stops traversal.
  function pushChildren(value: object, depth: number): TokenEstimate | null {
    const remainingNodes = maxNodes - visited - stack.length;
    if (Array.isArray(value)) {
      if (value.length > remainingNodes) return { tokens, exhausted: true };
      for (let index = value.length - 1; index >= 0; index -= 1) {
        stack.push({ value: value[index], depth: depth + 1 });
      }
      return null;
    }

    let children = 0;
    for (const key in value) {
      if (!Object.hasOwn(value, key)) continue;
      children += 1;
      if (children > remainingNodes) return { tokens, exhausted: true };
      tokens += conservativeStringTokens(key, limit - tokens);
      if (tokens >= limit) return { tokens: limit, exhausted: false };
      stack.push({
        value: (value as Record<string, unknown>)[key],
        depth: depth + 1,
      });
    }
    return null;
  }

  while (stack.length > 0 && tokens < limit && visited < maxNodes) {
    const current = stack.pop();
    if (!current) break;
    visited += 1;
    if (typeof current.value === "string") {
      tokens += conservativeStringTokens(current.value, limit - tokens);
      continue;
    }
    if (!current.value || typeof current.value !== "object") continue;
    if (current.depth >= 12) return { tokens, exhausted: true };

    const terminal = pushChildren(current.value, current.depth);
    if (terminal) return terminal;
  }
  return { tokens, exhausted: stack.length > 0 && tokens < limit };
}

function conservativeStringTokens(value: string, remaining: number): number {
  let tokens = 0;
  for (const character of value) {
    tokens += character.codePointAt(0)! < 0x80 ? 0.25 : 1;
    if (tokens >= remaining) return remaining;
  }
  return tokens;
}
