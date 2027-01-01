import { detectVolatileSpans } from "./quantumLock.ts";
import {
  placeholderFor,
  TAIL_DELIM,
  type QuantumCategory,
  type QuantumLockConfig,
  type QuantumLockStats,
} from "./quantumPatterns.ts";

/**
 * Fresh zero-stats per call. NOT a shared singleton on purpose: `applyQuantumLock` is a public
 * export and `categories` is mutable, so returning one shared object would let a stats-aggregating
 * caller corrupt the no-op result for every subsequent call in the process.
 */
const emptyStats = (): QuantumLockStats => ({ fragments: 0, categories: {} });

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/** v1 stabilizes string-content system messages only. Array/multimodal ⇒ no-op (follow-up). */
function systemTextOf(msg: Record<string, unknown>): string {
  return typeof msg.content === "string" ? msg.content : "";
}

function stabilizeText(
  text: string,
  cfg: QuantumLockConfig
): { content: string; stats: QuantumLockStats } | null {
  if (!text || text.includes(TAIL_DELIM)) return null; // idempotency / no-op
  const spans = detectVolatileSpans(text, cfg);
  if (spans.length === 0) return null;

  let out = "";
  let cursor = 0;
  const values: string[] = [];
  const categories: Partial<Record<QuantumCategory, number>> = {};
  spans.forEach((span, i) => {
    out += text.slice(cursor, span.start) + placeholderFor(i);
    values.push(text.slice(span.start, span.end));
    categories[span.category] = (categories[span.category] ?? 0) + 1;
    cursor = span.end;
  });
  out += text.slice(cursor);

  const tail = `\n\n${TAIL_DELIM}\n${values.map((v, i) => `${placeholderFor(i)}=${v}`).join("\n")}`;
  return { content: out + tail, stats: { fragments: values.length, categories } };
}

/**
 * Stabilize volatile fragments in the FIRST role:system message: replace each detected span
 * with a positional, value-independent placeholder (⟦Q{i}⟧) and append a delimited value-tail.
 * The rewritten body is sent to the model (lossless — the tail carries every value). Pure:
 * clones the touched message, never mutates input. Fail-open: returns the input body + zero
 * stats on every no-op path. `ctx` is accepted for symmetry with the wrapper; unused here.
 */
export function applyQuantumLock(
  body: Record<string, unknown>,
  cfg: QuantumLockConfig,
  _ctx?: { isCachingProvider: boolean }
): { body: Record<string, unknown>; stats: QuantumLockStats } {
  const messages = body.messages;
  if (Array.isArray(messages)) {
    const idx = messages.findIndex((m) => isRecord(m) && m.role === "system");
    if (idx !== -1) {
      const sys = messages[idx] as Record<string, unknown>;
      const stabilized = stabilizeText(systemTextOf(sys), cfg);
      if (stabilized) {
        const newMessages = messages.slice();
        newMessages[idx] = { ...sys, content: stabilized.content };
        return { body: { ...body, messages: newMessages }, stats: stabilized.stats };
      }
    }
  }

  // Responses API wire bodies carry instructions in `input[]` (not `messages[]`).
  // Stabilize the first system/developer item with string content so QuantumLock
  // works for Responses WebSocket turns without dispatching through the chat adapter.
  const input = body.input;
  if (Array.isArray(input)) {
    const idx = input.findIndex(
      (item) =>
        isRecord(item) &&
        (item.role === "system" || item.role === "developer") &&
        typeof item.content === "string"
    );
    if (idx !== -1) {
      const item = input[idx] as Record<string, unknown>;
      const stabilized = stabilizeText(item.content as string, cfg);
      if (stabilized) {
        const newInput = input.slice();
        newInput[idx] = { ...item, content: stabilized.content };
        return { body: { ...body, input: newInput }, stats: stabilized.stats };
      }
    }
  }

  return { body, stats: emptyStats() };
}
