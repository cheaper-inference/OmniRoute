import { inlineImageDataUrlMarker } from "../logPayloads";
import { redactCredentials } from "./credentialMasker";

/**
 * Credential redaction for a body that is about to be persisted in a log row.
 *
 * Logs outlive the request that produced them and are read by paths that never saw the
 * original body, so a credential inside one has to be masked before the row is written.
 * The shared signature catalogue is the same one error text and guardrails use, so a shape
 * added there is covered here too.
 *
 * The walk is bounded on purpose: a log payload is arbitrary client input, and redaction
 * must not turn into an unbounded traversal. Past the depth or node budget the value is
 * dropped rather than persisted unread, because omitting a body is cheaper than leaking one.
 */

const MAX_DEPTH = 32;
const MAX_NODES = 20_000;

function redactString(value: string): string {
  return redactCredentials(inlineImageDataUrlMarker(value) ?? value).text;
}

function walk(value: unknown, depth: number, budget: { nodes: number }): unknown {
  if (budget.nodes <= 0) return null;
  budget.nodes -= 1;
  // Strings count. A long list of short strings is still client input, and
  // leaving them free would walk the whole list past the node budget.
  if (typeof value === "string") return redactString(value);
  if (value === null || typeof value !== "object") return value;
  if (depth >= MAX_DEPTH) return null;
  if (Array.isArray(value)) {
    const out: unknown[] = [];
    for (const entry of value) {
      if (budget.nodes <= 0) break;
      out.push(walk(entry, depth + 1, budget));
    }
    return out;
  }
  const out: Record<string, unknown> = {};
  const record = value as Record<string, unknown>;
  for (const key in record) {
    if (budget.nodes <= 0) break;
    if (!Object.hasOwn(record, key)) continue;
    // Preserve each own JSON entry as a data property, independent of inherited setters.
    Object.defineProperty(out, redactString(key), {
      value: walk(record[key], depth + 1, budget),
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return out;
}

/** Mask every string in a log payload, including object keys, without mutating the input. */
export function redactCredentialsForLog<T>(body: T): T {
  if (body === null || body === undefined) return body;
  return walk(body, 0, { nodes: MAX_NODES }) as T;
}
