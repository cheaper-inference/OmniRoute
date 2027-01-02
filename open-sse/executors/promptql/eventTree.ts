/**
 * PromptQL executor — AgentMessage event-tree text extraction.
 *
 * thread_events rows carry a deeply-nested `event_data` blob; the assistant's
 * final reply lives at a `final_response.message` leaf (or, on older builds,
 * embedded as `<final_response>…</final_response>` XML inside `response_text`).
 */

import { findTagBlocks } from "../../utils/tagBlocks.ts";

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isEventRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function walkStrings(
  node: unknown,
  out: Array<{ path: string; text: string }> = [],
  path = ""
): Array<{ path: string; text: string }> {
  if (node == null) return out;
  if (typeof node === "string") {
    if (node.length >= 1 && !/^[0-9a-f-]{36}$/i.test(node) && !/^\d{4}-\d{2}-\d{2}T/.test(node)) {
      out.push({ path, text: node });
    }
    return out;
  }
  if (isUnknownArray(node)) {
    node.forEach((v, i) => walkStrings(v, out, `${path}[${i}]`));
    return out;
  }
  if (isEventRecord(node)) {
    for (const [k, v] of Object.entries(node)) {
      walkStrings(v, out, path ? `${path}.${k}` : k);
    }
  }
  return out;
}

export function extractFinalResponseMessage(eventData: unknown): string | null {
  const hits = walkStrings(eventData).filter((t) => /final_response\.message$/i.test(t.path));
  const last = hits.at(-1);
  if (last) return last.text;
  // response_text XML fallback
  const raw = walkStrings(eventData).find((t) => /response_text$/i.test(t.path));
  if (raw) {
    const [block] = findTagBlocks(raw.text, /<final_response>/gi, /<\/final_response>/gi);
    if (block) return block.inner.trim();
  }
  return null;
}

export function isFinalAgentEvent(eventData: unknown): boolean {
  const s = JSON.stringify(eventData || {});
  if (s.includes("final_response_sent")) return true;
  return Boolean(extractFinalResponseMessage(eventData));
}

export function eventKind(eventData: unknown): string {
  if (!eventData || typeof eventData !== "object") return "unknown";
  return Object.keys(eventData)[0] || "unknown";
}
