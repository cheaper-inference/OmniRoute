/**
 * HyperAgent (hyperagent.com) model catalog.
 *
 * Wire IDs were validated live against PATCH /api/threads/{id} (2026-07-21):
 *   Main modelId: fable-latest | opus-latest | sonnet-latest | claude-fable-5 |
 *                 claude-opus-4-8 | claude-sonnet-5
 *   Subagent (defaultSubagentModel): short family names only — fable | opus | sonnet | haiku
 *
 * Pricing keys like bare "fable" are NOT valid chat modelIds (API returns model_unknown).
 * Model is applied on the THREAD via PATCH, not in the /chat body.
 *
 * OpenAI models (#22417), from a thread captured by a user on 2026-12-14: GPT-6 Luna ran as
 * modelId "openai/gpt-6-luna" on runtimeId "pi-durable" with defaultSubagentModel null. The
 * server's modelSeriesTargets mapped luna-latest / sol-latest / terra-latest / astra-latest
 * (and openai-frontier) to the openai/* ids below.
 */

export interface HyperAgentModel {
  /** Wire modelId for PATCH /api/threads/{id}. */
  id: string;
  /** Pretty picker / /v1/models name. */
  name: string;
  /** Short subagent override (defaultSubagentModel); null for models that run without one. */
  subagent: "fable" | "opus" | "sonnet" | "haiku" | null;
  /** Agent runtime: claude-agents-sdk for Claude, pi-durable for OpenAI. */
  runtimeId?: string;
  /** Context window for OmniRoute getTokenLimit / compression (Claude-family → 1M). */
  contextLength?: number;
}

/** Default context for Fable / Opus / Sonnet on HyperAgent (1M tokens). */
export const HYPERAGENT_DEFAULT_CONTEXT_LENGTH = 1_000_000;

/** Valid selectable models (live-validated). */
export const HYPERAGENT_FALLBACK_MODELS: HyperAgentModel[] = [
  {
    id: "fable-latest",
    name: "Fable 5",
    subagent: "fable",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  {
    id: "claude-fable-5",
    name: "Claude Fable 5",
    subagent: "fable",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  {
    id: "opus-latest",
    name: "Claude Opus Latest",
    subagent: "opus",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  {
    id: "claude-opus-4-8",
    name: "Claude Opus 4.8",
    subagent: "opus",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  {
    id: "sonnet-latest",
    name: "Claude Sonnet Latest",
    subagent: "sonnet",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  {
    id: "claude-sonnet-5",
    name: "Claude Sonnet 5",
    subagent: "sonnet",
    runtimeId: "claude-agents-sdk",
    contextLength: HYPERAGENT_DEFAULT_CONTEXT_LENGTH,
  },
  // OpenAI (#22417). Kept after the Claude entries: resolveHyperAgentModel searches in order,
  // so every input that resolved to a Claude model before still does. No contextLength:
  // HyperAgent does not publish one, so the registry default applies.
  { id: "openai/gpt-6.3-astra", name: "GPT-6.3 Astra", subagent: null, runtimeId: "pi-durable" },
  { id: "openai/gpt-6.2-sol", name: "GPT-6.2 Sol", subagent: null, runtimeId: "pi-durable" },
  { id: "openai/gpt-6.1-terra", name: "GPT-6.1 Terra", subagent: null, runtimeId: "pi-durable" },
  { id: "openai/gpt-6-luna", name: "GPT-6 Luna", subagent: null, runtimeId: "pi-durable" },
];

export function stripHyperAgentModelPrefix(model: string): string {
  let m = (model || "").trim();
  if (m.startsWith("hyperagent/")) m = m.slice("hyperagent/".length);
  else if (m.startsWith("ha/")) m = m.slice(3);
  else if (m.startsWith("hyper/")) m = m.slice("hyper/".length);
  return m;
}

/** Alias / pretty-name / legacy pricing-key → catalog wire id. */
const ALIASES: Record<string, string> = {
  // Fable
  fable: "fable-latest",
  "fable-5": "fable-latest",
  fable5: "fable-latest",
  "claude-fable-5": "claude-fable-5",
  "claude-fable": "fable-latest",
  "fable-latest": "fable-latest",
  // Opus
  opus: "opus-latest",
  "opus-latest": "opus-latest",
  "opus-4-8": "claude-opus-4-8",
  "opus-4.8": "claude-opus-4-8",
  "claude-opus-4-8": "claude-opus-4-8",
  "claude-opus-4.8": "claude-opus-4-8",
  "claude-opus-latest": "opus-latest",
  // Sonnet
  sonnet: "sonnet-latest",
  "sonnet-latest": "sonnet-latest",
  "sonnet-5": "claude-sonnet-5",
  "claude-sonnet-5": "claude-sonnet-5",
  "claude-sonnet-latest": "sonnet-latest",
  // Haiku subagent only — map main requests to sonnet-latest as closest chat model
  haiku: "sonnet-latest",
  "haiku-4": "sonnet-latest",
  "claude-haiku-4": "sonnet-latest",
  // OpenAI series names (HyperAgent modelSeriesTargets) and unprefixed ids
  "luna-latest": "openai/gpt-6-luna",
  "sol-latest": "openai/gpt-6.2-sol",
  "terra-latest": "openai/gpt-6.1-terra",
  "astra-latest": "openai/gpt-6.3-astra",
  "openai-frontier": "openai/gpt-6.3-astra",
  "gpt-6-luna": "openai/gpt-6-luna",
  "gpt-6.2-sol": "openai/gpt-6.2-sol",
  "gpt-6.1-terra": "openai/gpt-6.1-terra",
  "gpt-6.3-astra": "openai/gpt-6.3-astra",
};

export function resolveHyperAgentModel(model: unknown): HyperAgentModel | null {
  const raw = typeof model === "string" ? stripHyperAgentModelPrefix(model) : "";
  if (!raw) return null;
  const lower = raw.toLowerCase().trim();
  const compact = lower.replace(/[\s_]+/g, "-");
  const catalog = HYPERAGENT_FALLBACK_MODELS;

  // Exact wire id
  const byId = catalog.find((m) => m.id.toLowerCase() === lower || m.id.toLowerCase() === compact);
  if (byId) return byId;

  // Pretty name
  const byName = catalog.find((m) => m.name.toLowerCase() === lower);
  if (byName) return byName;

  // Alias table
  const aliasId = ALIASES[compact] || ALIASES[lower];
  if (aliasId) {
    const hit = catalog.find((m) => m.id === aliasId);
    if (hit) return hit;
  }

  // Partial contains
  return (
    catalog.find((m) => compact.includes(m.id.toLowerCase())) ||
    catalog.find((m) => m.name.toLowerCase().includes(compact.replace(/-/g, " "))) ||
    null
  );
}

/** Client-facing / OpenAI response model id (wire id). */
export function clientFacingHyperAgentModelId(model: unknown): string {
  const resolved = resolveHyperAgentModel(model);
  if (resolved) return resolved.id;
  const stripped = typeof model === "string" ? stripHyperAgentModelPrefix(model) : "";
  return stripped || "opus-latest";
}

/**
 * Wire modelId for PATCH /api/threads/{id}.
 * Never returns bare "fable" (invalid) — maps to fable-latest.
 */
export function wireHyperAgentModelId(model: unknown): string {
  return clientFacingHyperAgentModelId(model);
}

/**
 * Short subagent family for defaultSubagentModel.
 * Live API accepts only: fable | opus | sonnet | haiku (not *-latest).
 * User request: subagent matches the selected model family.
 * Catalog models without a subagent (OpenAI) return null, sent as-is in the PATCH body.
 */
export function wireHyperAgentSubagentModelId(model: unknown): string | null {
  const resolved = resolveHyperAgentModel(model);
  if (resolved) return resolved.subagent;

  const wire = wireHyperAgentModelId(model).toLowerCase();
  if (wire.includes("fable")) return "fable";
  if (wire.includes("sonnet")) return "sonnet";
  if (wire.includes("haiku")) return "haiku";
  if (wire.includes("opus")) return "opus";
  return "opus";
}

export function wireHyperAgentRuntimeId(model: unknown): string {
  const resolved = resolveHyperAgentModel(model);
  return resolved?.runtimeId || "claude-agents-sdk";
}
