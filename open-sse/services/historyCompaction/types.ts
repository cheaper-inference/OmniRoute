export const HISTORY_PROTOCOLS = [
  "chat_completions",
  "responses_inline",
  "claude_messages",
  "gemini_generate",
] as const;

export type HistoryProtocol = (typeof HISTORY_PROTOCOLS)[number];

export const HISTORY_MODES = ["off", "shadow", "enforce"] as const;
export type HistoryMode = (typeof HISTORY_MODES)[number];

export const PIN_REASONS = [
  "system",
  "specialFirst",
  "latestUser",
  "lastGroup",
  "configuration_update",
  "additional_tools",
  "latestCompaction",
  "reasoning",
  "referenceSource",
  "reference",
  "opaqueDependency",
  "unknown",
] as const;

export type HistoryPinReason = (typeof PIN_REASONS)[number];
export type PinEntry = [HistoryPinReason, number];

export type HistoryPlanOutcome =
  | "off"
  | "protocol_disabled"
  | "bypass"
  | "shallow"
  | "native_window"
  | "plan"
  | "invalid_input"
  | "structure_limit"
  | "unsupported"
  | "unsatisfiable";

export interface ValidatedHistoryConfig {
  mode: HistoryMode;
  maxGroups: number;
  targetGroups: number;
  protocols: HistoryProtocol[];
}

export interface CounterfactualReject {
  status: number;
  code: string;
}

/**
 * Counterfactual result of evaluating a history-budget candidate without touching
 * outbound traffic, persistent state, or the PII vault. Tri-state prediction
 * fields stay null whenever a complete counterfactual plan was not computed.
 */
export interface HistoryPlanPreview {
  outcome: HistoryPlanOutcome;
  protocol: HistoryProtocol;
  mode: HistoryMode;
  eligible: boolean;
  applied: false;
  wouldCompact: boolean | null;
  wouldUnsatisfiableShadow: boolean | null;
  bypassReason: string | null;
  originalGroups: number | null;
  itemCount: number | null;
  budgetEpoch: number | null;
  predictedOmittedGroups: number | null;
  emittedGroups: number | null;
  windowStart: number | null;
  windowEnd: number | null;
  pinEntries: PinEntry[] | null;
  pinSignature: string | null;
  cacheEpoch: string | null;
  pinnedGroups: number | null;
  pinReasonCounts: Partial<Record<HistoryPinReason, number>> | null;
  wouldReject: CounterfactualReject | null;
}
