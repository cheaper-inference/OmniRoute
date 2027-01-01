import { isSafeDefault } from "./engineCatalog.ts";
import type { DerivedPlan } from "./deriveDefaultPlan.ts";
import type { CompressionPipelineStep } from "./types.ts";

/**
 * HouMinXi's plan for the default path: dedup and non-tool whitespace folding stay on.
 * Unique tool text stays verbatim. Summaries, relevance filters, style rewrites and
 * tool-result truncation run only when the request opts in.
 */
const LOSSY_SINGLE_MODES = new Set([
  "standard",
  "aggressive",
  "ultra",
  "rtk",
  "relevance",
  "omniglyph",
  "codex-responses",
]);

/**
 * Lite folds whitespace, but its tool-result step cuts every earlier tool result to a few
 * thousand characters. On a long agent session that silently removed ~42% of the context
 * (1,009,611 -> 580,575 tokens on one live request) without any opt-in. Without an opt-in
 * lite runs whitespace/dedup cleanup only and leaves tool messages verbatim; an explicit
 * step config wins over settings.lite.
 */
const LOSSLESS_LITE_STEP = {
  engine: "lite",
  config: { compressToolResults: false, preserveToolWhitespace: true },
} as const;

export const SAFE_DEFAULT_PIPELINE = [{ engine: "session-dedup" }, LOSSLESS_LITE_STEP] as const;

type PlanStep = DerivedPlan["stackedPipeline"][number];

function isSafeEngine(id: string): boolean {
  try {
    return isSafeDefault(id);
  } catch {
    return false;
  }
}

function withoutToolResultTruncation(step: PlanStep): PlanStep {
  if (step.engine !== "lite") return step;
  return {
    ...step,
    config: { ...(step.config ?? {}), compressToolResults: false, preserveToolWhitespace: true },
  };
}

/**
 * Explicit safety overrides win over the operator default. When lossy compression is not
 * allowed by default, a request can opt in with `allow-lossy` or by selecting an engine
 * or named profile.
 */
export function allowsLossyCompression(
  header: string | null,
  allowLossyByDefault = false,
  requestSelectedPlan = false
): boolean {
  const directive = header?.trim().toLowerCase();
  if (directive === "off" || directive === "default" || directive === "safe") return false;
  return allowLossyByDefault || directive === "allow-lossy" || Boolean(directive && requestSelectedPlan);
}

/** Use the safe pipeline when the request asks for it or the operator has not opted in. */
export function applyLossyRequestPolicy(
  plan: DerivedPlan,
  header: string | null,
  configuredPipeline?: readonly CompressionPipelineStep[],
  allowLossyByDefault?: boolean
): DerivedPlan {
  if (allowsLossyCompression(header, allowLossyByDefault, plan.source === "request-header")) {
    return plan;
  }
  return downgradeUnrequestedLossy(plan, configuredPipeline);
}

export function downgradeUnrequestedLossy(
  plan: DerivedPlan,
  configuredPipeline?: readonly CompressionPipelineStep[]
): DerivedPlan {
  if (plan.mode === "off") return plan;

  if (plan.mode === "stacked") {
    const kept = plan.stackedPipeline.filter((step) => isSafeEngine(step.engine));
    const allKept = kept.length === plan.stackedPipeline.length;
    if (allKept && !kept.some((step) => step.engine === "lite")) return plan;
    return {
      ...plan,
      mode: "stacked",
      stackedPipeline:
        kept.length > 0 ? kept.map(withoutToolResultTruncation) : [...SAFE_DEFAULT_PIPELINE],
    };
  }

  // A scoped step overrides global Lite settings without changing the stored config.
  if (plan.mode === "lite") {
    return {
      ...plan,
      mode: "stacked",
      stackedPipeline: [LOSSLESS_LITE_STEP],
      reportedMode: "lite",
    };
  }

  if (LOSSY_SINGLE_MODES.has(plan.mode)) {
    const kept = (configuredPipeline ?? []).filter((step) => isSafeEngine(step.engine));
    return {
      ...plan,
      mode: "stacked",
      stackedPipeline: kept.length > 0 ? kept : [...SAFE_DEFAULT_PIPELINE],
    };
  }

  return plan;
}
