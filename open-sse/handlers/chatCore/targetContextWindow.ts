import { getModelContextLimit } from "@/lib/modelCapabilities.ts";
import {
  getComboTargetTokenLimit,
  resolveComboContextLimit,
  type TokenLimitResolution,
} from "../../services/contextManager.ts";
import { getCombosCached } from "./comboContextCache.ts";

type TargetWindow = { limit: number; enforced: boolean };

/** Resolve once per request. Rollover may consult this early, but adaptive
 * compression must never inherit a combo limit or its enforcement flag. */
export function createTargetWindowResolver({
  provider,
  effectiveModel,
  comboName,
  ownTokenLimit,
  dotHooshContextWindow,
  log,
}: {
  provider: string;
  effectiveModel: string | null;
  comboName?: string | null;
  ownTokenLimit: TokenLimitResolution;
  dotHooshContextWindow: number | null;
  log?: {
    info?: (tag: string, message: string) => void;
    warn?: (tag: string, message: string) => void;
  } | null;
}) {
  const own = { limit: ownTokenLimit.limit, enforced: ownTokenLimit.specific };
  let cached: Promise<TargetWindow> | undefined;

  async function resolve(): Promise<TargetWindow> {
    if (!comboName) return own;
    log?.info?.("CONTEXT", `Attempting to resolve combo limits for comboName=${comboName}`);
    try {
      const { getComboByName } = await import("@/lib/db/combos");
      const { resolveComboTargets } = await import("../../services/combo.ts");
      let comboConfig = await getComboByName(comboName);
      if (!comboConfig && comboName.startsWith("combo/")) {
        comboConfig = await getComboByName(comboName.substring(6));
      }
      let comboTargetLimits: number[] = [];
      if (comboConfig) {
        const allCombosData = await getCombosCached();
        const targets = resolveComboTargets(
          comboConfig as unknown as { name: string; models: unknown[] },
          allCombosData as unknown as { name: string; models: unknown[] }[]
        );
        // Fall back to ResolvedComboTarget.provider when modelStr lacks a
        // provider/ prefix — parseModel alone returns provider:null (#8716).
        comboTargetLimits = targets
          .map((t: { modelStr?: string; provider?: string }) =>
            getComboTargetTokenLimit({ modelStr: t.modelStr, provider: t.provider })
          )
          .filter(
            (limit): limit is number =>
              typeof limit === "number" && Number.isFinite(limit) && limit > 0
          );
      }
      // chatCore executes per concrete target (handleSingleModel resolves
      // provider/effectiveModel before delegating). Compress against THIS
      // target's window; min(...allTargets) is only a defensive fallback —
      // the old unconditional min compressed a 1M-target request at the
      // smallest sibling's window ("agent keeps forgetting things").
      // An explicit `context_length` on the combo record (Agent Features →
      // Context length) is an operator declaration and outranks the inferred
      // per-target window — see resolveComboContextLimit().
      const comboContextLength = declaredLength(comboConfig);
      const resolved = resolveComboContextLimit({
        provider,
        model: effectiveModel,
        comboTargetLimits,
        comboContextLength,
        // The model's own window: the DotHoosh catalog (as ownTokenLimit above), else its
        // catalog or model_context_overrides entry. Provider defaults never cap the combo value.
        targetContextWindow:
          dotHooshContextWindow ?? getModelContextLimit({ provider, model: effectiveModel }),
      });
      log?.info?.(
        "CONTEXT",
        "Combo context limit: " + resolved.limit + " (source=" + resolved.source + ")"
      );
      return {
        limit: resolved.limit,
        enforced: !resolved.placeholder && resolved.source !== "fallback",
      };
    } catch (err) {
      log?.warn?.("CONTEXT", "Failed to resolve combo limits for compression: " + err);
      return own;
    }
  }
  return () => (cached ??= resolve());
}
function declaredLength(comboConfig: unknown) {
  const rawComboContextLength = (comboConfig as { context_length?: unknown } | null)
    ?.context_length;
  const comboContextLength =
    typeof rawComboContextLength === "number" &&
    Number.isFinite(rawComboContextLength) &&
    rawComboContextLength > 0
      ? rawComboContextLength
      : null;
  return comboContextLength;
}
