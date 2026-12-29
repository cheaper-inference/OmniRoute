// Combo context-limit resolution. Extracted from contextManager.ts (which is
// under a frozen file-size ratchet) so the precedence rules below have a single
// home; contextManager re-exports it for existing importers.
import { GENERIC_CONTEXT_FALLBACK_LIMIT, resolveTokenLimit } from "./tokenLimit.ts";

export type ComboContextLimitSource =
  "combo-explicit" | "combo-explicit-capped" | "target" | "combo-min" | "fallback";

/**
 * Resolve the context limit to use for a COMBO request.
 *
 * Precedence:
 * 1. `comboContextLength` — an operator-set `context_length` on the combo
 *    record (Agent Features → Context length). It is an explicit declaration of
 *    the window this combo runs at, so it outranks every inferred value
 *    (provider defaults, name heuristics, sibling minimums). The combo editor
 *    persisted this field and `/v1/models` advertised it, but nothing consulted
 *    it at request time — so a combo whose members carry no per-model window
 *    fell through to the provider's generic `defaultContextLength` (openrouter
 *    128000, command-code 200000) and rejected large requests the operator had
 *    explicitly sized for.
 *    It is capped at `targetContextWindow`, the executing model's own catalog or
 *    `model_context_overrides` window, when that window is known and smaller: a
 *    combo cannot give a request more room than the model that serves it. The
 *    input gate already stopped at that window; without the cap the output room
 *    was still sized against the combo's larger value, so `max_tokens` was not
 *    trimmed and input plus `max_tokens` could exceed the model's window.
 * 2. The executing target's own specific window. chatCore always executes with
 *    the CONCRETE target's provider/model (handleSingleModel resolves the target
 *    before delegating), so that window is authoritative. An unconditional
 *    min(...allTargets) compressed a 1M-target request at the smallest sibling's
 *    window, destructively purging history ("agent keeps forgetting things").
 * 3. min(...comboTargetLimits) — a defensive fallback for when the current
 *    provider/model resolves no specific limit at all.
 *
 * A non-finite or non-positive `comboContextLength` is ignored, so steps 2-3
 * keep their pre-existing behavior exactly.
 *
 * `placeholder: true` means the returned window is not evidence about the executing model, so the
 * caller must not enforce or compact against it: either the target's own window is a passthrough
 * provider's unsourced default (`resolveTokenLimit().placeholder`, step 2, reported as the target's
 * own limit rather than a sibling's `combo-min`), or the target is unresolved and the sibling
 * `combo-min` (step 3) is the generic 128000 catch-all default. In both cases a sibling's window is
 * no evidence about this model's real window (#24310).
 */
export function resolveComboContextLimit(options: {
  provider: string;
  model: string | null;
  comboTargetLimits: number[];
  comboContextLength?: number | null;
  /** The executing model's own window (catalog or context override); null when unknown. */
  targetContextWindow?: number | null;
}): { limit: number; source: ComboContextLimitSource; placeholder?: boolean } {
  const explicit = options.comboContextLength;
  if (typeof explicit === "number" && Number.isFinite(explicit) && explicit > 0) {
    const modelWindow = options.targetContextWindow;
    if (
      typeof modelWindow === "number" &&
      Number.isFinite(modelWindow) &&
      modelWindow > 0 &&
      modelWindow < explicit
    ) {
      return { limit: modelWindow, source: "combo-explicit-capped" };
    }
    return { limit: explicit, source: "combo-explicit" };
  }
  const own = resolveTokenLimit(options.provider, options.model ?? null);
  if (own.specific) {
    return { limit: own.limit, source: "target" };
  }
  if (own.placeholder) {
    return { limit: own.limit, source: "target", placeholder: true };
  }
  const knownTargets = (options.comboTargetLimits || []).filter(
    (value) => Number.isFinite(value) && value > 0
  );
  if (knownTargets.length > 0) {
    const comboMin = Math.min(...knownTargets);
    return comboMin === GENERIC_CONTEXT_FALLBACK_LIMIT
      ? { limit: comboMin, source: "combo-min", placeholder: true }
      : { limit: comboMin, source: "combo-min" };
  }
  return { limit: own.limit, source: "fallback" };
}
