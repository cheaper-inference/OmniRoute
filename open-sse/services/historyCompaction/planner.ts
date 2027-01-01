import { HistoryConfigError, validateHistoryConfig } from "./config.ts";
import { pinSignatureOf, formatCacheEpoch } from "./canonicalizer.ts";
import { deepScanGroups } from "./deepScan.ts";
import { isRecord } from "./guards.ts";
import { computeGroupPinReasons, countPins, windowPinEntries } from "./pins.ts";
import { buildShallowGroups, type ShallowGroup } from "./shallow.ts";
import {
  type CounterfactualReject,
  type HistoryMode,
  type HistoryPlanOutcome,
  type HistoryPlanPreview,
  type HistoryProtocol,
  type ValidatedHistoryConfig,
} from "./types.ts";
import { selectOmissions } from "./window.ts";

const HISTORY_FIELD: Record<HistoryProtocol, string> = {
  chat_completions: "messages",
  responses_inline: "input",
  claude_messages: "messages",
  gemini_generate: "contents",
};

function basePreview(
  protocol: HistoryProtocol,
  mode: HistoryMode,
  outcome: HistoryPlanOutcome
): HistoryPlanPreview {
  return {
    outcome,
    protocol,
    mode,
    eligible: false,
    applied: false,
    wouldCompact: null,
    wouldUnsatisfiableShadow: null,
    bypassReason: null,
    originalGroups: null,
    itemCount: null,
    budgetEpoch: null,
    predictedOmittedGroups: null,
    emittedGroups: null,
    windowStart: null,
    windowEnd: null,
    pinEntries: null,
    pinSignature: null,
    cacheEpoch: null,
    pinnedGroups: null,
    pinReasonCounts: null,
    wouldReject: null,
  };
}

function withRejection(
  base: HistoryPlanPreview,
  outcome: HistoryPlanOutcome,
  reject: CounterfactualReject
): HistoryPlanPreview {
  return {
    ...base,
    outcome,
    wouldReject: reject,
    eligible: false,
    wouldCompact: null,
    wouldUnsatisfiableShadow: null,
    predictedOmittedGroups: null,
    emittedGroups: null,
  };
}

function detectBypass(body: Record<string, unknown>, protocol: HistoryProtocol): string | null {
  if (body.previous_response_id !== undefined && body.previous_response_id !== null) {
    return "previous_response_id";
  }
  if (protocol === "responses_inline" && Array.isArray(body.input)) {
    const trigger = body.input.some((item) => isRecord(item) && item.type === "compaction_trigger");
    if (trigger) return "compaction_trigger";
  }
  return null;
}

function firstWindowIndex(groups: readonly ShallowGroup[]): number {
  for (const group of groups) {
    if (!group.isSystem && !group.isSpecialFirst) return group.index;
  }
  return groups.length + 1;
}

function nativeWindowPreview(
  protocol: HistoryProtocol,
  cfg: ValidatedHistoryConfig,
  originalGroups: number,
  itemCount: number
): HistoryPlanPreview {
  const spacing = cfg.maxGroups - cfg.targetGroups;
  const epoch = Math.max(0, Math.floor((originalGroups - cfg.targetGroups) / spacing));
  return {
    ...basePreview(protocol, cfg.mode, "native_window"),
    originalGroups,
    itemCount,
    budgetEpoch: epoch,
    predictedOmittedGroups: 0,
    emittedGroups: originalGroups,
    wouldCompact: false,
    wouldUnsatisfiableShadow: false,
  };
}

function deepFailurePreview(
  protocol: HistoryProtocol,
  cfg: ValidatedHistoryConfig,
  originalGroups: number,
  itemCount: number,
  failure: { kind: string; status: number; code: string }
): HistoryPlanPreview {
  const base = {
    ...basePreview(protocol, cfg.mode, "invalid_input"),
    originalGroups,
    itemCount,
  };
  if (failure.kind === "unsatisfiable") {
    return {
      ...base,
      outcome: "unsatisfiable",
      wouldReject: { status: failure.status, code: failure.code },
      wouldUnsatisfiableShadow: true,
    };
  }
  const outcome: HistoryPlanOutcome =
    failure.kind === "structure_limit"
      ? "structure_limit"
      : failure.kind === "unsupported"
        ? "unsupported"
        : "invalid_input";
  return withRejection(base, outcome, { status: failure.status, code: failure.code });
}

function computeRegularPlan(
  protocol: HistoryProtocol,
  cfg: ValidatedHistoryConfig,
  groups: ShallowGroup[],
  itemCount: number,
  referenceEdges: Parameters<typeof computeGroupPinReasons>[1]
): HistoryPlanPreview {
  const n = groups.length;
  const pinMap = computeGroupPinReasons(groups, referenceEdges);
  const counts = countPins(pinMap);
  const spacing = cfg.maxGroups - cfg.targetGroups;
  const epoch = Math.max(0, Math.floor((n - cfg.targetGroups) / spacing));
  const width = epoch * spacing;
  const epochStart = cfg.targetGroups + epoch * spacing;
  const startBase = firstWindowIndex(groups);
  const theoreticalEnd = Math.min(epochStart, startBase + width - 1);
  const nonEmpty = epoch > 0 && startBase <= theoreticalEnd;
  const windowStart = nonEmpty ? startBase : null;
  const windowEnd = nonEmpty ? theoreticalEnd : null;

  const pinEntries = windowPinEntries(pinMap, windowStart, windowEnd);
  const pinSignature = pinSignatureOf(pinEntries);
  const cacheEpoch = formatCacheEpoch(epoch, windowStart, windowEnd, pinSignature);
  const candidates = selectOmissions(
    windowStart,
    windowEnd,
    (index) => (pinMap.get(index)?.size ?? 0) > 0
  );
  const omittedCount = candidates.length;
  const emitted = n - omittedCount;
  const overBudget = emitted > cfg.maxGroups;

  return {
    ...basePreview(protocol, cfg.mode, overBudget ? "unsatisfiable" : "plan"),
    eligible: !overBudget,
    originalGroups: n,
    itemCount,
    budgetEpoch: epoch,
    predictedOmittedGroups: omittedCount,
    emittedGroups: emitted,
    windowStart,
    windowEnd,
    pinEntries,
    pinSignature,
    cacheEpoch,
    pinnedGroups: counts.pinnedGroups,
    pinReasonCounts: counts.pinReasonCounts,
    wouldCompact: omittedCount > 0,
    wouldUnsatisfiableShadow: overBudget,
    wouldReject: overBudget ? { status: 413, code: "history_budget_unsatisfiable" } : null,
  };
}

/**
 * Pure counterfactual group-budget planner. Never mutates input, never touches
 * storage or the PII vault, and never returns prompt text in its output.
 */
export function planHistoryCompaction(input: {
  protocol: HistoryProtocol;
  body: Record<string, unknown>;
  config: unknown;
}): HistoryPlanPreview {
  const { protocol, body, config } = input;
  const parsed = validateHistoryConfig(config);
  if (parsed.ok === false) throw new HistoryConfigError(parsed.message);
  const cfg = parsed.config;

  if (cfg.mode === "off") return basePreview(protocol, cfg.mode, "off");
  if (!cfg.protocols.includes(protocol)) {
    return basePreview(protocol, cfg.mode, "protocol_disabled");
  }

  const bypassReason = detectBypass(body, protocol);
  if (bypassReason !== null) {
    return { ...basePreview(protocol, cfg.mode, "bypass"), bypassReason };
  }

  const rawHistory = body[HISTORY_FIELD[protocol]];
  if (!Array.isArray(rawHistory)) {
    return withRejection(basePreview(protocol, cfg.mode, "invalid_input"), "invalid_input", {
      status: 422,
      code: "history_compaction_invalid_input",
    });
  }

  const { groups, shallowErrors } = buildShallowGroups(rawHistory, protocol);
  const n = groups.length;
  const itemCount = rawHistory.length;
  if (shallowErrors.length > 0) {
    return withRejection(
      { ...basePreview(protocol, cfg.mode, "invalid_input"), originalGroups: n, itemCount },
      "invalid_input",
      { status: 422, code: "history_compaction_invalid_input" }
    );
  }
  if (n <= cfg.maxGroups) {
    return { ...basePreview(protocol, cfg.mode, "shallow"), originalGroups: n, itemCount };
  }

  const scan = deepScanGroups({
    items: rawHistory,
    groups,
    shallowErrors,
    protocol,
    body,
  });
  if (scan.ok === false) return deepFailurePreview(protocol, cfg, n, itemCount, scan);

  if (protocol === "responses_inline" && groups.some((group) => group.hasNativeCompaction)) {
    return nativeWindowPreview(protocol, cfg, n, itemCount);
  }

  return computeRegularPlan(protocol, cfg, groups, itemCount, scan.referenceEdges);
}
