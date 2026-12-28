/**
 * Selector switch outcome persistence: parse/merge the per-selector switch
 * trace and record switch attempts on the subscription row. Extracted from
 * `subscriptionService.ts` so the switch trigger can record outcomes
 * without importing the whole service (and vice versa).
 */
import { getDbInstance } from "../db/core";
import { parseLocalCoreEndpoints } from "./coreEndpoint";
import { SELECTOR_TAG_RE, parseSelectorTag } from "./selectorEndpoint";
import { subscriptionErrorCode } from "./subscriptionErrorCode";
import type { SelectorLastSwitchEntry } from "./subscriptionTypes";

export type { SelectorLastSwitchEntry };

/** Narrow one raw trace entry to the stored shape. Never throws. */
function asSelectorLastSwitchEntry(tag: string, entry: unknown): SelectorLastSwitchEntry | null {
  if (!SELECTOR_TAG_RE.test(tag)) return null;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  const e = entry as Record<string, unknown>;
  if (typeof e.at !== "string" || typeof e.result !== "string") return null;
  return {
    at: e.at,
    result: e.result,
    member: typeof e.member === "string" ? e.member : null,
    kind: typeof e.kind === "string" ? e.kind : null,
  };
}

/** Parse the per-selector switch trace column. Invalid JSON or keys
 * outside the selector tag shape are dropped, never thrown. */
export function parseSelectorLastSwitchBySelector(
  value: unknown
): Record<string, SelectorLastSwitchEntry> | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const out: Record<string, SelectorLastSwitchEntry> = {};
    for (const [tag, entry] of Object.entries(parsed as Record<string, unknown>)) {
      const kept = asSelectorLastSwitchEntry(tag, entry);
      if (kept) out[tag] = kept;
    }
    return out;
  } catch {
    return null;
  }
}

/** Tags of the subscription's `localCoreEndpoint` lines (same parser as the
 * switch trigger, so the stored keys stay bounded to the declared lines). */
export function selectorTagsForEndpoint(field: string | null): string[] {
  const tags: string[] = [];
  for (const line of parseLocalCoreEndpoints(field ?? null)) {
    const tag = parseSelectorTag(line);
    if (tag && !tags.includes(tag)) tags.push(tag);
  }
  return tags;
}

/** Merge one selector entry into the stored trace map, keeping only the
 * subscription's current line tags plus the written selector. Never throws. */
function mergeSelectorSwitchEntry(
  stored: Record<string, SelectorLastSwitchEntry> | null,
  tags: Set<string>,
  selector: string,
  entry: SelectorLastSwitchEntry
): string | null {
  try {
    const next: Record<string, SelectorLastSwitchEntry> = {};
    if (stored) {
      for (const [tag, kept] of Object.entries(stored)) {
        if (tags.has(tag)) next[tag] = kept;
      }
    }
    next[selector] = entry;
    return JSON.stringify(next);
  } catch {
    return null;
  }
}

/** Record a switch outcome on the subscription row (columns from the
 * selector-control migration). On failure also sets `error` directly —
 * without touching `status` — so the warning shows before the next sync.
 * The kind (the refusal motive that fired the switch) is recorded on both
 * outcomes: a failed attempt still documents why it was tried. Never throws. */
export async function recordSelectorSwitchOutcome(args: {
  subscriptionId: string;
  selector: string;
  result: string;
  member?: string | null;
  kind?: string | null;
}): Promise<void> {
  try {
    const db = getDbInstance();
    const now = new Date().toISOString();
    // Merge the per-selector entry into the stored map, bounded to the
    // subscription's current line tags: a tag removed from the lines drops
    // out on the next write, so the map never grows past the declared lines.
    let merged: string | null = null;
    try {
      const current = db
        .prepare(
          "SELECT selector_last_switch_by_selector, local_core_endpoint FROM proxy_subscriptions WHERE id = ?"
        )
        .get(args.subscriptionId) as
        { selector_last_switch_by_selector?: unknown; local_core_endpoint?: unknown } | undefined;
      if (current) {
        const stored = parseSelectorLastSwitchBySelector(current.selector_last_switch_by_selector);
        const tags = new Set(
          selectorTagsForEndpoint(
            typeof current.local_core_endpoint === "string" ? current.local_core_endpoint : null
          )
        );
        tags.add(args.selector);
        merged = mergeSelectorSwitchEntry(stored, tags, args.selector, {
          at: now,
          result: args.result,
          member: args.member ?? null,
          kind: args.kind ?? null,
        });
      }
    } catch {
      merged = null;
    }
    db.prepare(
      `UPDATE proxy_subscriptions
          SET selector_last_switch_at = ?, selector_last_switch_result = ?,
              selector_last_switch_member = ?, selector_last_switch_kind = ?,
              selector_last_switch_by_selector = ?, updated_at = ?
        WHERE id = ?`
    ).run(
      now,
      args.result,
      args.member ?? null,
      args.kind ?? null,
      merged,
      now,
      args.subscriptionId
    );
    if (args.result !== "ok" && args.result !== "throttled") {
      db.prepare(
        `UPDATE proxy_subscriptions SET error = ?, updated_at = ? WHERE id = ? AND status = 'ok'`
      ).run(subscriptionErrorCode("SELECTOR_SWITCH_FAILED", args.result), now, args.subscriptionId);
    }
  } catch {
    // best-effort: the switch outcome must never break the request path
  }
}
