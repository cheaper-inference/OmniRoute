import { comboTargetsNotAllowedResponse } from "../comboKeyScope.ts";
import { resolveComboTargets } from "./comboStructure.ts";
import { expandComboWildcards } from "./targetResolution.ts";
import type { HandleComboChatOptions } from "./types.ts";

// Same cross-chunk marker pattern as LOCAL_MODEL_POLICY in ../resolvedModelAccess.ts.
const ALL_TARGETS_REFUSED = Symbol.for("omniroute.combo-targets-refused-by-key");

/** Whether a combo answered 403 only because the caller key may use none of its targets. */
export function isComboRefusedByKey(response: Response): boolean {
  return (response as unknown as Record<symbol, unknown>)[ALL_TARGETS_REFUSED] === true;
}

/**
 * 403 when the caller key's model policy refuses every target of the combo, before any
 * strategy runs: waiting does not help, so the client must not get a retryable status.
 * One permitted target is enough to keep the normal flow, whatever then happens to it.
 */
export async function rejectComboRefusedByKey(
  options: Pick<
    HandleComboChatOptions,
    "combo" | "allCombos" | "isTargetPermitted" | "hasScheduleExclusions"
  >,
  maxDepth: number
): Promise<Response | null> {
  const { combo, allCombos, isTargetPermitted, hasScheduleExclusions } = options;
  // A target outside its schedule is a second reason the combo has nothing to run.
  if (!isTargetPermitted || hasScheduleExclusions) return null;
  const { expandedCombo, expandedAllCombos } = await expandComboWildcards(combo, allCombos);
  // Hidden targets stay in the list: being hidden is not a permission refusal.
  const targets = resolveComboTargets(expandedCombo, expandedAllCombos, maxDepth, new Map());
  if (targets.length === 0) return null;
  for (const modelStr of new Set(targets.map((target) => target.modelStr))) {
    if (await isTargetPermitted(modelStr)) return null;
  }
  const response = comboTargetsNotAllowedResponse(combo.name);
  Object.defineProperty(response, ALL_TARGETS_REFUSED, { value: true });
  return response;
}
