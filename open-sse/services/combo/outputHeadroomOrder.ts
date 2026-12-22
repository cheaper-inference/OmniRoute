/**
 * Opt-in combo option `demoteZeroOutputHeadroom` (#23630, #23627).
 *
 * A known output ceiling equal to `max_tokens` passes the hard output filter, but a
 * reasoning model can spend that whole budget before it answers. With the option on, a
 * reasoning request tries the later targets with a larger known ceiling first. With it
 * off (the default) the pool is returned untouched.
 */

import { getResolvedModelCapabilities } from "../modelCapabilities.ts";
import { isRecord } from "./comboData.ts";
import type { CompatFilterOptions } from "./outputLimitPolicy.ts";
import type { ComboLogger, ResolvedComboTarget } from "./types.ts";

/**
 * Read the option from the combo's own config, not from the resolved cascade: it belongs
 * to one combo, and `updateComboDefaultsSchema` refuses it in the global defaults.
 */
export function isZeroOutputHeadroomDemotionEnabled(comboConfig: unknown): boolean {
  return isRecord(comboConfig) && comboConfig.demoteZeroOutputHeadroom === true;
}

const REASONING_OFF_EFFORTS = new Set(["none", "off", "disabled"]);

function isReasoningEffortOn(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const effort = value.trim().toLowerCase();
  return effort !== "" && !REASONING_OFF_EFFORTS.has(effort);
}

/** reasoning_effort, reasoning.effort or an enabled/adaptive thinking block (#23630). */
function requestAsksForReasoning(body: Record<string, unknown>): boolean {
  if (isReasoningEffortOn(body.reasoning_effort)) return true;
  if (isRecord(body.reasoning) && isReasoningEffortOn(body.reasoning.effort)) return true;
  const thinkingType =
    isRecord(body.thinking) && typeof body.thinking.type === "string"
      ? body.thinking.type.trim().toLowerCase()
      : "";
  return thinkingType === "enabled" || thinkingType === "adaptive";
}

type OutputHeadroom = "exhausted" | "larger" | "other";

/**
 * "exhausted": a reasoning-capable target whose known output ceiling is all of
 * max_tokens. "larger": a known ceiling above max_tokens. Anything else (unknown
 * ceiling, or a target that does not reason) is "other" and never moves ahead.
 */
function outputHeadroomOf(
  target: ResolvedComboTarget,
  requestedOutputTokens: number
): OutputHeadroom {
  const { maxOutputTokens, supportsThinking } = getResolvedModelCapabilities({
    provider: target.providerId || target.provider || null,
    model: target.modelStr,
  });
  if (typeof maxOutputTokens !== "number" || maxOutputTokens <= 0) return "other";
  if (maxOutputTokens > requestedOutputTokens) return "larger";
  return supportsThinking === true ? "exhausted" : "other";
}

/**
 * Inside one context subtier, move each target with a known larger ceiling ahead of
 * the first exhausted target it may pass. Every other target keeps its relative order,
 * so missing data never moves a target ahead. Two limits apply:
 * - `fallbackOnlyOnQuotaExhaustion` is a barrier: a protected target keeps its place
 *   and nothing behind it moves ahead of it while it still has quota.
 * - a target not known to fit the context never passes one that is.
 */
function demoteWithinSubtier(
  members: ResolvedComboTarget[],
  requestedOutputTokens: number,
  fitsContext: (target: ResolvedComboTarget) => boolean
): ResolvedComboTarget[] {
  const headroom = new Map(
    members.map((target) => [target, outputHeadroomOf(target, requestedOutputTokens)])
  );
  const ordered: ResolvedComboTarget[] = [];
  let moved = false;
  for (const target of members) {
    let slot = -1;
    if (headroom.get(target) === "larger" && !target.fallbackOnlyOnQuotaExhaustion) {
      const fits = fitsContext(target);
      const floor = ordered.findLastIndex(
        (earlier) => earlier.fallbackOnlyOnQuotaExhaustion || (!fits && fitsContext(earlier))
      );
      slot = ordered.findIndex(
        (earlier, index) => index > floor && headroom.get(earlier) === "exhausted"
      );
    }
    if (slot < 0) ordered.push(target);
    else {
      ordered.splice(slot, 0, target);
      moved = true;
    }
  }
  return moved ? ordered : members;
}

type OutputHeadroomOrderInput = {
  body: Record<string, unknown>;
  requestedOutputTokens: number;
  options: CompatFilterOptions | undefined;
  fitsContext: (target: ResolvedComboTarget) => boolean;
  log: ComboLogger;
  label: string;
};

/** `outputLimitAdvisory` keeps the saved order, so it wins over this option. */
function demotionApplies({
  body,
  requestedOutputTokens,
  options,
}: OutputHeadroomOrderInput): boolean {
  return (
    options?.demoteZeroOutputHeadroom === true &&
    options.outputLimitAdvisory !== true &&
    requestedOutputTokens > 0 &&
    requestAsksForReasoning(body)
  );
}

/**
 * Build the ordering step for one request. The returned function reorders the pool only
 * inside each context subtier, so it never undoes the context tiering (#13870).
 */
export function createOutputHeadroomOrder(input: OutputHeadroomOrderInput) {
  const applies = demotionApplies(input);
  return (
    pool: ResolvedComboTarget[],
    contextSubtiers: ReadonlyArray<readonly ResolvedComboTarget[]>
  ): ResolvedComboTarget[] => {
    if (!applies) return pool;
    let reordered = pool;
    for (const subtier of contextSubtiers) {
      const slots = pool.flatMap((target, index) => (subtier.includes(target) ? [index] : []));
      const members = slots.map((slot) => pool[slot]);
      const demoted = demoteWithinSubtier(members, input.requestedOutputTokens, input.fitsContext);
      if (demoted === members) continue;
      if (reordered === pool) reordered = [...pool];
      slots.forEach((slot, index) => {
        reordered[slot] = demoted[index];
      });
    }
    if (reordered !== pool) {
      const order = reordered.map((target) => target.modelStr).join(", ");
      input.log.info("COMBO", `${input.label}: zero-output-headroom targets demoted to ${order}`);
    }
    return reordered;
  };
}
