type MaskString = (value: string) => string;

export function isPlainJsonRecord(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/** Mask structured tool values, leaving JSON property names and non-string values alone. */
export function maskToolValue(value: unknown, mask: MaskString): unknown {
  let result = value;
  const pending: Array<() => void> = [];
  const visit = (entry: unknown, write: (next: unknown) => void): void => {
    if (typeof entry === "string") {
      write(mask(entry));
      return;
    }
    if (!entry || typeof entry !== "object") {
      write(entry);
      return;
    }
    if (!Array.isArray(entry) && !isPlainJsonRecord(entry)) {
      write(entry);
      return;
    }
    const entries = Object.entries(entry);
    const next = Array.isArray(entry) ? entry.slice() : Object.fromEntries(entries);
    let modified = false;
    pending.push(() => write(modified ? next : entry));
    for (let index = entries.length - 1; index >= 0; index--) {
      const [key, child] = entries[index];
      pending.push(() =>
        visit(child, (masked) => {
          modified ||= masked !== child;
          Object.defineProperty(next, key, {
            value: masked,
            enumerable: true,
            configurable: true,
            writable: true,
          });
        })
      );
    }
  };
  // Post-order work items preserve copy-on-write identity without recursive JS frames.
  visit(value, (next) => {
    result = next;
  });
  while (pending.length > 0) pending.pop()!();
  return result;
}

/**
 * Arguments are JSON stored inside a string. Transform decoded string values, not keys or
 * JSON syntax. Splicing only changed string tokens preserves whitespace, number precision
 * and even numbers outside JavaScript's finite range. Malformed historical fragments stay
 * text: the existing translator, not the privacy guardrail, owns admission and repair.
 */
export function maskToolArguments(value: unknown, mask: MaskString): unknown {
  if (typeof value !== "string") return maskToolValue(value, mask);
  try {
    JSON.parse(value);
  } catch {
    return mask(value);
  }
  return value.replace(/"(?:[^"\\]|\\.)*"/g, (token, offset: number) => {
    let next = offset + token.length;
    while (
      value[next] === " " ||
      value[next] === "\t" ||
      value[next] === "\r" ||
      value[next] === "\n"
    )
      next++;
    if (value[next] === ":") return token;
    const decoded: unknown = JSON.parse(token);
    if (typeof decoded !== "string") return token;
    const masked = mask(decoded);
    return masked === decoded ? token : JSON.stringify(masked);
  });
}
