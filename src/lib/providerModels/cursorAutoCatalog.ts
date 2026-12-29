/**
 * Ensure Cursor catalog listings always expose OmniRoute's public auto-router
 * ids (`auto` + Cost/Balance/Intelligence variants). Live AvailableModels /
 * cursor-agent often return wire id `default` only.
 */

import { GROK_47_EFFORTS } from "@omniroute/open-sse/config/providers/registry/cursor/grok47.ts";
import { isCursorGrok47MaxEffortDropped } from "@omniroute/open-sse/utils/cursorAgentProtobuf/grok47MaxEffort.ts";

export type CursorAutoCatalogEntry = {
  id: string;
  name: string;
  owned_by?: string;
};

export const CURSOR_AUTO_ROUTER_VARIANT_IDS = [
  "auto-cost",
  "auto-balance",
  "auto-intelligence",
] as const;

const CURSOR_AUTO_ROUTER_VARIANT_NAMES: Record<
  (typeof CURSOR_AUTO_ROUTER_VARIANT_IDS)[number],
  string
> = {
  "auto-cost": "Auto (cost)",
  "auto-balance": "Auto (balance)",
  "auto-intelligence": "Auto (intelligence)",
};

const CURSOR_ONE_MILLION_CONTEXT = 1_000_000;
// Verified with grok-4.7 through AgentService/Run: each tier returned HTTP 200. Cursor's docs list
// only GROK_47_EFFORTS, so "max" is dropped only under CURSOR_GROK_47_DROP_MAX_EFFORT (#17386).
const GROK_47_FALLBACK_EFFORT_TIERS = [...GROK_47_EFFORTS, "max"] as const;
const CURSOR_CONTEXT_EFFORT = "(?:low|medium|high|xhigh|max)";
const CURSOR_ONE_MILLION_MODEL_PATTERNS = [
  new RegExp(`^claude-fable-5-1-thinking-${CURSOR_CONTEXT_EFFORT}$`),
  new RegExp(`^claude-opus-5-(?:thinking-)?${CURSOR_CONTEXT_EFFORT}(?:-fast)?$`),
  new RegExp(`^claude-opus-4-8-(?:thinking-)?${CURSOR_CONTEXT_EFFORT}(?:-fast)?$`),
  new RegExp(`^claude-sonnet-5-(?:thinking-)?${CURSOR_CONTEXT_EFFORT}$`),
  new RegExp(`^claude-4\\.6-sonnet-${CURSOR_CONTEXT_EFFORT}(?:-thinking)?$`),
  new RegExp(`^gpt-5\\.6-(?:sol|terra|luna)-(?:none|${CURSOR_CONTEXT_EFFORT})$`),
] as const;

const CURSOR_CONTEXT_FAMILY_NAMES = [
  "Claude Fable 5.1",
  "Claude Opus 5",
  "Claude Opus 4.8",
  "Claude Sonnet 5",
  "Claude Sonnet 4.6",
  "GPT-5.6 Sol",
  "GPT-5.6 Terra",
  "GPT-5.6 Luna",
] as const;

function supportsCursorOneMillionContext(id: string): boolean {
  return CURSOR_ONE_MILLION_MODEL_PATTERNS.some((pattern) => pattern.test(id));
}

function oneMillionDisplayName(name: string): string {
  const family = CURSOR_CONTEXT_FAMILY_NAMES.find((candidate) => name.startsWith(candidate));
  return family ? `${family} 1M${name.slice(family.length)}` : `${name} 1M`;
}

/** Expose selectable names only when Grok 4.7 itself is available upstream. */
export function ensureCursorGrokEffortAliases<
  T extends CursorAutoCatalogEntry & { supportedThinkingEfforts?: string[] },
>(models: T[]): T[] {
  const base = models.find((model) => model.id === "grok-4.7");
  if (!base) return models;
  const tiers: readonly string[] = isCursorGrok47MaxEffortDropped()
    ? GROK_47_EFFORTS
    : GROK_47_FALLBACK_EFFORT_TIERS;
  const allowed =
    base.supportedThinkingEfforts === undefined
      ? tiers
      : tiers.filter((tier) => base.supportedThinkingEfforts?.includes(tier));
  const existing = new Set(models.map((model) => model.id));
  const out: T[] = [];
  for (const model of models) {
    out.push(model);
    if (model.id !== base.id) continue;
    for (const tier of allowed) {
      const id = `${base.id}-${tier}`;
      if (existing.has(id)) continue;
      existing.add(id);
      out.push({ ...base, id, name: `${base.name} ${tier.toUpperCase()}` });
    }
  }
  return out;
}

/** Add missing effort variants when the connected account offers the base model. */
function addDeepSeekEffortAliases<T extends CursorAutoCatalogEntry>(
  out: T[],
  byId: Map<string, T>
) {
  const deepSeek = byId.get("deepseek-v41-flash-1017");
  if (!deepSeek) return;
  // Like the Grok 4.7 aliases: when the base lists its efforts, announce only those.
  const supported = (deepSeek as Record<string, unknown>).supportedThinkingEfforts;
  for (const effort of ["medium", "max"] as const) {
    if (Array.isArray(supported) && !supported.includes(effort)) continue;
    const id = deepSeek.id + "-" + effort;
    if (byId.has(id)) continue;
    out.push({ ...deepSeek, id, name: deepSeek.name + " (" + effort + ")" });
  }
}

/** Cursor auto-router: catalog id `auto`, wire id `default`. Always keep `auto` visible. */
export function ensureCursorAutoCatalogEntry<T extends CursorAutoCatalogEntry>(models: T[]): T[] {
  const byId = new Map(models.map((m) => [m.id, m]));
  const out: T[] = [];

  for (const model of models) {
    const oneMillionId = `${model.id}-1m`;
    if (supportsCursorOneMillionContext(model.id) && !byId.has(oneMillionId)) {
      const oneMillionEntry = {
        ...model,
        id: oneMillionId,
        name: oneMillionDisplayName(model.name),
        contextLength: CURSOR_ONE_MILLION_CONTEXT,
      } as T;
      out.push(oneMillionEntry);
      byId.set(oneMillionId, oneMillionEntry);
    }
    out.push(model);
  }

  addDeepSeekEffortAliases(out, byId);

  if (!byId.has("auto")) {
    const defaultEntry = byId.get("default");
    const autoEntry = {
      id: "auto",
      name:
        typeof defaultEntry?.name === "string" && defaultEntry.name.trim()
          ? defaultEntry.name
          : "Auto (current, default)",
      owned_by: "cursor",
    } as T;
    out.unshift(autoEntry);
    byId.set("auto", autoEntry);
  }

  for (const id of CURSOR_AUTO_ROUTER_VARIANT_IDS) {
    if (byId.has(id)) continue;
    const entry = {
      id,
      name: CURSOR_AUTO_ROUTER_VARIANT_NAMES[id],
      owned_by: "cursor",
    } as T;
    out.push(entry);
    byId.set(id, entry);
  }

  return out;
}
