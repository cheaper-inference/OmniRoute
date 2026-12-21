// Playground reasoning-control helpers (#6241).
//
// The `/v1/models` catalog additively exposes per-model reasoning capability flags on each
// entry's `capabilities` object (see src/lib/modelMetadataRegistry.ts::enrichCatalogModelEntry):
//   - `supportsThinking` (boolean) — whether the model exposes a thinking/reasoning mode.
//   - `effort_tiers` (string[])     — the canonical effort vocabulary to offer, present only
//                                     when the model supports thinking.
// These pure helpers turn that capability object into (a) a spec describing which controls the
// Playground should render + the effort options, and (b) the reasoning request fields to fold
// onto the chat request body — gated so `effort`/`thinking` are emitted ONLY when the selected
// model supports thinking and the chosen values are valid. Exported + unit-tested directly.

import { CANONICAL_EFFORT_VALUES } from "@/shared/reasoning/effortStandardization";

/** Subset of a `/v1/models` entry's `capabilities` object the Playground reasoning UI reads. */
export interface ModelReasoningCapabilities {
  supportsThinking?: boolean | null;
  effort_tiers?: unknown;
  supportsPersistent?: boolean | null;
  persistentUnavailableReason?: string | null;
  persistentTransport?: "openai-responses" | "codex-app-server" | null;
}

/** What the Playground should render for the current model's reasoning support. */
export interface ReasoningControlSpec {
  /** Render the effort selector + thinking toggle only when true. */
  show: boolean;
  /** Canonical effort tiers to offer in the selector (empty when `show` is false). */
  effortOptions: string[];
  /** Expose opt-in Persistent (24h) mode toggle only when backed by verified support. */
  supportsPersistent?: boolean;
  /** Concise explanation shown when Persistent mode cannot be offered. */
  persistentUnavailableReason?: string | null;
  /** Verified Persistent transport for eligible models. */
  persistentTransport?: "openai-responses" | "codex-app-server" | null;
}

/** The subset of playground params the reasoning request-field builder consumes. */
export interface ReasoningParams {
  effort?: string;
  thinking?: boolean;
  persistent?: boolean;
}

const HIDDEN_SPEC: ReasoningControlSpec = {
  show: false,
  effortOptions: [],
};

function readPersistentCapabilities(caps: ModelReasoningCapabilities): {
  supportsPersistent: boolean;
  persistentUnavailableReason: string | null;
  persistentTransport: "openai-responses" | "codex-app-server" | null;
} {
  const reason = caps.persistentUnavailableReason;
  const transport = caps.persistentTransport;
  return {
    supportsPersistent: caps.supportsPersistent === true,
    persistentUnavailableReason: typeof reason === "string" && reason.trim() ? reason.trim() : null,
    persistentTransport:
      transport === "openai-responses" || transport === "codex-app-server" ? transport : null,
  };
}

/**
 * Resolve which reasoning controls to render for a model's capability object.
 * - Hidden (`show: false`) when the model does not support thinking (or caps is missing).
 * - Otherwise `show: true` with the model's `effort_tiers`, falling back to the canonical
 *   effort vocabulary when the model omits or empties the tier list.
 */
export function resolveReasoningControls(
  caps: ModelReasoningCapabilities | null | undefined
): ReasoningControlSpec {
  if (!caps) return HIDDEN_SPEC;
  const { supportsPersistent, persistentUnavailableReason, persistentTransport } =
    readPersistentCapabilities(caps);
  const persistentExtras = {
    ...(supportsPersistent ? { supportsPersistent: true } : {}),
    ...(persistentUnavailableReason ? { persistentUnavailableReason } : {}),
    ...(persistentTransport ? { persistentTransport } : {}),
  };

  if (caps.supportsThinking !== true && !supportsPersistent) {
    return Object.keys(persistentExtras).length === 0
      ? HIDDEN_SPEC
      : { ...HIDDEN_SPEC, ...persistentExtras };
  }
  const tiers = Array.isArray(caps.effort_tiers)
    ? caps.effort_tiers.filter((t): t is string => typeof t === "string" && t.length > 0)
    : [];
  return {
    show: caps.supportsThinking === true || supportsPersistent,
    effortOptions: tiers.length > 0 ? tiers : [...CANONICAL_EFFORT_VALUES],
    ...persistentExtras,
  };
}

export interface PersistentPlaygroundRequestFields {
  persistent_mode?: true;
  background?: true;
  reasoning?: {
    experimental: {
      persistent: {
        deadline: "24h";
      };
    };
  };
  tools?: Array<{ type: "clock" }>;
}

function buildPersistentRequestFields(
  spec: ReasoningControlSpec
): PersistentPlaygroundRequestFields {
  if (spec.persistentTransport === "codex-app-server") {
    return { persistent_mode: true, background: true };
  }
  return {
    persistent_mode: true,
    background: true,
    reasoning: { experimental: { persistent: { deadline: "24h" } } },
    tools: [{ type: "clock" }],
  };
}

/**
 * Build the reasoning fields to fold onto the chat request body from the current params + the
 * resolved control spec. Emits nothing when the model does not support thinking; includes
 * `effort` only when it is set AND part of the offered tiers (and not overridden by Persistent mode);
 * includes `thinking` only when the toggle is on.
 */
export function buildReasoningRequestFields(
  params: ReasoningParams,
  spec: ReasoningControlSpec
): { effort?: string; thinking?: boolean } & PersistentPlaygroundRequestFields {
  if (!spec.show) return {};
  if (params.persistent && spec.supportsPersistent) {
    return buildPersistentRequestFields(spec);
  }
  const out: { effort?: string; thinking?: boolean } = {};
  if (params.effort && spec.effortOptions.includes(params.effort)) {
    out.effort = params.effort;
  }
  if (params.thinking) {
    out.thinking = true;
  }
  return out;
}

/** Check whether a Responses status indicates an ongoing asynchronous Persistent task. */
export function isPersistentActiveStatus(status: unknown): boolean {
  return status === "queued" || status === "in_progress";
}

function collectOutputItemTexts(item: unknown, parts: string[]): void {
  if (!item || typeof item !== "object") return;
  const content = (item as Record<string, unknown>).content;
  if (!Array.isArray(content)) return;
  for (const part of content) {
    if (!part || typeof part !== "object") continue;
    const text = (part as Record<string, unknown>).text;
    if (typeof text === "string" && text) parts.push(text);
  }
}

/** Extract assistant output text from an OpenAI Responses API JSON payload. */
export function extractPersistentOutputText(responseJson: unknown): string {
  if (!responseJson || typeof responseJson !== "object") return "";
  const rec = responseJson as Record<string, unknown>;
  if (typeof rec.output_text === "string" && rec.output_text) return rec.output_text;
  if (!Array.isArray(rec.output)) return "";
  const parts: string[] = [];
  for (const item of rec.output) {
    collectOutputItemTexts(item, parts);
  }
  return parts.join("\n");
}
