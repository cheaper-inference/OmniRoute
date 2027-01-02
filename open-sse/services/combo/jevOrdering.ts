/**
 * Jev ordering module (#15276).
 *
 * One interface: preference-ordered targets, the latest user text, whether a
 * live session pin already owns the conversation, and an `ask` port. The
 * result is the attempt order plus holds and admitted rows safe to record on
 * the decision trace. Probability floors, the admission cap, fail-open, and
 * the choice-option ceiling stay inside. Callers do not learn them.
 */

import type { ResolvedComboTarget } from "./types.ts";
import {
  buildJevCriteria,
  judgeJev,
  type JevCandidate,
  type JevChoiceAnswer,
  type JevHoldReason,
  type JudgeJevResult,
} from "./jevStrategy.ts";
import { TYPESAFE_MAX_CHOICE_OPTIONS, TYPESAFE_MAX_STATE_CHARS } from "../typesafe/systemOne.ts";

export type JevAskResult =
  { ok: true; answer: JevChoiceAnswer } | { ok: false; reason: "missing_api_key" | "unavailable" };

export type JevAsk = (input: {
  state: string;
  criteria: Record<string, string | null>;
}) => Promise<JevAskResult>;

type JevAnswerResolution = { answer: JevChoiceAnswer | null; missingApiKey: boolean };

function hasAnswer(result: JevAskResult): result is Extract<JevAskResult, { ok: true }> {
  return result.ok;
}

async function requestJevAnswer(
  candidates: readonly JevCandidate[],
  state: string,
  ask: JevAsk
): Promise<JevAnswerResolution> {
  const uniqueIds = new Set(candidates.map((candidate) => candidate.id));
  if (uniqueIds.size !== candidates.length || candidates.length > TYPESAFE_MAX_CHOICE_OPTIONS) {
    return { answer: null, missingApiKey: false };
  }

  const boundedState =
    state.length > TYPESAFE_MAX_STATE_CHARS ? state.slice(0, TYPESAFE_MAX_STATE_CHARS) : state;
  try {
    const result = await ask({ state: boundedState, criteria: buildJevCriteria(candidates) });
    if (hasAnswer(result)) return { answer: result.answer, missingApiKey: false };
    return { answer: null, missingApiKey: result.reason === "missing_api_key" };
  } catch {
    return { answer: null, missingApiKey: false };
  }
}

export type JevHoldRecord = {
  executionKey: string;
  modelStr: string;
  userRank: number;
  reason: JevHoldReason;
  detail?: string;
};

export type JevAdmittedRecord = {
  executionKey: string;
  modelStr: string;
  userRank: number;
  probability: number | null;
  detail: string;
};

export type JevOrderableTarget = {
  executionKey: string;
  modelStr: string;
  label?: string | null;
};

export type JevOrderOutcome<T extends JevOrderableTarget = ResolvedComboTarget> = {
  targets: T[];
  holds: JevHoldRecord[];
  admitted: JevAdmittedRecord[];
  /**
   * True when this request's head is a Jev verdict or fail-open preference
   * head and later stages must not replace it. The pipeline also protects an
   * already-resolved continuation pin before it reaches this pure orderer.
   */
  protectHead: boolean;
  fellOpen: boolean;
  /** `no_user_text`: the request carried nothing to judge, so Jev was not asked. */
  fallbackReason: JudgeJevResult["fallbackReason"] | "no_user_text";
  /** True when the ask port reported a missing TypeSafe key. */
  missingApiKey: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function toUserTextContent(content: unknown): string | null {
  if (typeof content === "string") return content;
  if (!isUnknownArray(content)) return null;
  const text = content
    .filter(
      (part): part is { text: string } =>
        isRecord(part) &&
        (part.type === "text" || part.type === "input_text") &&
        typeof part.text === "string"
    )
    .map((part) => part.text)
    .filter((part) => part.length > 0)
    .join("\n");
  return text.length > 0 ? text : null;
}

/**
 * Latest user text only — never the tool transcript or system prompts.
 * Chat Completions: last `messages` entry with role user.
 * Responses API: last `input` item with role user (not a join of the whole array).
 */
export function extractPromptForJevState(body: Record<string, unknown> | null | undefined): string {
  if (!body || typeof body !== "object") return "";
  const fromMessages = latestUserMessageText(body.messages);
  if (fromMessages !== null) return fromMessages;
  if (typeof body.input === "string") return body.input;
  const fromInput = latestResponsesUserInput(body.input);
  if (fromInput !== null) return fromInput;
  if (typeof body.prompt === "string") return body.prompt;
  return "";
}

function latestUserMessageText(messages: unknown): string | null {
  if (!isUnknownArray(messages)) return null;
  for (const message of [...messages].reverse()) {
    if (!isRecord(message) || message.role !== "user") continue;
    const text = toUserTextContent(message.content);
    if (text !== null) return text;
  }
  return null;
}

function latestResponsesUserInput(input: unknown): string | null {
  if (!isUnknownArray(input)) return null;
  for (const item of [...input].reverse()) {
    if (!isRecord(item) || item.role !== "user") continue;
    if (typeof item.content === "string" || isUnknownArray(item.content)) {
      const text = toUserTextContent(item.content);
      if (text !== null) return text;
    }
    if (typeof item.text === "string" && item.text.length > 0) return item.text;
  }
  return null;
}

function withRetainedDeclaredFallbacks(
  candidates: readonly JevCandidate[],
  judged: JudgeJevResult,
  answer: JevChoiceAnswer | null
): JudgeJevResult {
  if (judged.fellOpen || judged.admitted.length === 0) return judged;
  const winner = judged.admitted[0];
  const rest = [...candidates]
    .filter((candidate) => candidate.id !== winner.id)
    .sort((a, b) => a.userRank - b.userRank)
    .map((candidate) => {
      const prob = answer?.probabilities?.[candidate.id];
      return {
        id: candidate.id,
        userRank: candidate.userRank,
        verdict: "admitted" as const,
        probability: typeof prob === "number" && Number.isFinite(prob) ? prob : 0,
      };
    });
  return {
    admitted: [winner, ...rest],
    held: [],
    fellOpen: false,
    fallbackReason: null,
  };
}

export async function orderJevComboTargets<T extends JevOrderableTarget>(
  targets: readonly T[],
  state: string,
  ports: {
    sessionPinned: boolean;
    ask: JevAsk;
    describeCandidate?: (target: T) => string;
    retainDeclaredFallbacks?: boolean;
  }
): Promise<JevOrderOutcome<T>> {
  if (ports.sessionPinned || targets.length <= 1) {
    return {
      targets: [...targets],
      holds: [],
      admitted: [],
      protectHead: false,
      fellOpen: false,
      fallbackReason: null,
      missingApiKey: false,
    };
  }

  const candidates = targets.map((target, index) => ({
    id: `jev-option-${index + 1}`,
    userRank: index,
    label: ports.describeCandidate?.(target) || target.label || target.modelStr,
  }));
  // The excerpt is empty for a rerank, an image with no text, and a search or a page fetch in a
  // combo that chose Jev only for chat. A choice made on it is a blind paid call, and it can hold
  // the targets the operator listed as fallback.
  if (state.trim().length === 0) {
    const judged = judgeJev(candidates, null);
    return toOutcome(
      targets,
      candidates,
      { ...judged, fallbackReason: "no_user_text" },
      false,
      null
    );
  }
  const { answer, missingApiKey } = await requestJevAnswer(candidates, state, ports.ask);
  const rawJudged = judgeJev(candidates, answer);
  const judged = ports.retainDeclaredFallbacks
    ? withRetainedDeclaredFallbacks(candidates, rawJudged, answer)
    : rawJudged;

  return toOutcome(targets, candidates, judged, missingApiKey, answer?.confidence ?? null);
}

function formatAdmittedDetail(
  userRank: number,
  probability: number | null,
  confidence: number | null,
  fellOpen: boolean,
  fallbackReason: JevOrderOutcome["fallbackReason"],
  missingApiKey: boolean
): string {
  const parts = [`verdict=admitted`, `rank=${userRank}`];
  if (probability !== null && probability !== undefined) parts.push(`p=${probability}`);
  if (confidence !== null && confidence !== undefined && !fellOpen) {
    parts.push(`c=${confidence}`);
  }
  if (fellOpen && fallbackReason) parts.push(`fallback=${fallbackReason}`);
  if (missingApiKey) parts.push("Jev is not configured");
  return parts.join(" ");
}

function formatHoldDetail(
  userRank: number,
  probability: number | null,
  reason: JevHoldReason
): string {
  const parts = [`verdict=held`, `rank=${userRank}`, `reason=${reason}`];
  if (probability !== null && probability !== undefined) parts.push(`p=${probability}`);
  return parts.join(" ");
}

function toOutcome<T extends JevOrderableTarget>(
  targets: readonly T[],
  candidates: readonly JevCandidate[],
  judged: Omit<JudgeJevResult, "fallbackReason"> & Pick<JevOrderOutcome, "fallbackReason">,
  missingApiKey: boolean,
  confidence: number | null
): JevOrderOutcome<T> {
  const byId = new Map(candidates.map((candidate, index) => [candidate.id, targets[index]]));
  const holds: JevHoldRecord[] = [];
  for (const row of judged.held) {
    const target = byId.get(row.id);
    if (!target || !row.reason) continue;
    holds.push({
      executionKey: target.executionKey,
      modelStr: target.modelStr,
      userRank: row.userRank,
      reason: row.reason,
      detail: formatHoldDetail(row.userRank, row.probability, row.reason),
    });
  }
  const admitted: JevAdmittedRecord[] = [];
  for (const row of judged.admitted) {
    const target = byId.get(row.id);
    if (!target) continue;
    admitted.push({
      executionKey: target.executionKey,
      modelStr: target.modelStr,
      userRank: row.userRank,
      probability: row.probability,
      detail: formatAdmittedDetail(
        row.userRank,
        row.probability,
        confidence,
        judged.fellOpen,
        judged.fallbackReason,
        missingApiKey
      ),
    });
  }
  const orderedTargets = judged.admitted
    .map((row) => byId.get(row.id))
    .filter((target): target is T => target !== undefined);
  return {
    targets: orderedTargets,
    holds,
    admitted,
    protectHead: true,
    fellOpen: judged.fellOpen,
    fallbackReason: judged.fallbackReason,
    missingApiKey,
  };
}
