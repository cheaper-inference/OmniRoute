import { getActiveVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import { isRefreshHeldByVacuum } from "../chatPredicates.ts";

/**
 * The accounts this request could not use because a VACUUM kept their token from being renewed.
 * A new attempt leaves them out while that VACUUM runs, or it would wait for it once more.
 */
export function createVacuumHolds() {
  const refusals = new Map<string, Response>();
  return {
    note(connectionId: string, result: { response?: Response }): void {
      if (isRefreshHeldByVacuum(result)) refusals.set(connectionId, result.response);
    },
    /** The accounts a new attempt starts without: `others`, and the ones still held. */
    exclusions(others: Iterable<string>): Set<string> {
      if (getActiveVacuum() === null) refusals.clear();
      return new Set([...others, ...refusals.keys()]);
    },
    /** The refusal itself, not a copy: its mark keeps a combo from waiting here again. */
    get response(): Response | null {
      return refusals.values().next().value ?? null;
    },
  };
}
