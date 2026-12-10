import { OPENROUTER_EU_DECISION_MODEL } from "../../../config/systemOneRegistry.ts";
import type { OpenAiDecisionsRequest } from "./openaiDecisions.ts";

const MAX_PREDICATES = 64;
const MAX_REQUEST_BYTES = 64 * 1024;

type NoulQuestion = { type: "noul"; instructions: string };
type PredicateAnswer = { type: "predicate"; name?: string; probability: number };

export interface OpenRouterEuPredicatePlan {
  body: {
    model: typeof OPENROUTER_EU_DECISION_MODEL;
    state: string;
    questions: Record<string, NoulQuestion>;
    provider: { zdr: true };
  };
  names: (string | undefined)[];
}

function hasUnsupportedInput(request: OpenAiDecisionsRequest): boolean {
  return (
    typeof request.input !== "string" ||
    request.questions.length > MAX_PREDICATES ||
    request.prompt_cache_key !== undefined ||
    request.prompt_cache_options != null ||
    request.safety_identifier != null
  );
}

/** Translate the text predicate subset. Never reinterpret native-only options. */
export function buildOpenRouterEuPredicatePlan(
  request: OpenAiDecisionsRequest
): OpenRouterEuPredicatePlan | null {
  if (hasUnsupportedInput(request) || typeof request.input !== "string") return null;
  const questions: Record<string, NoulQuestion> = {};
  const names: OpenRouterEuPredicatePlan["names"] = [];
  for (const [index, question] of request.questions.entries()) {
    if (question.type !== "predicate" || typeof question.instructions !== "string") return null;
    questions["q_" + index] = { type: "noul", instructions: question.instructions };
    names.push(question.name);
  }
  const body: OpenRouterEuPredicatePlan["body"] = {
    model: OPENROUTER_EU_DECISION_MODEL,
    state: request.input,
    questions,
    provider: { zdr: true },
  };
  if (new TextEncoder().encode(JSON.stringify(body)).length > MAX_REQUEST_BYTES) return null;
  return { body, names };
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function yesProbability(value: unknown): number | undefined {
  const answer = record(value);
  if (answer?.type !== "noul") return undefined;
  const p = answer.noul;
  return typeof p === "number" && Number.isFinite(p) && p >= 0 && p <= 1 ? p : undefined;
}

/** One independent positive probability per original question, never a choice confidence. */
export function projectOpenRouterEuPredicateAnswers(
  result: unknown,
  plan: OpenRouterEuPredicatePlan
): PredicateAnswer[] | null {
  const answers = record(record(result)?.answers);
  if (!answers) return null;
  const projected: PredicateAnswer[] = [];
  for (const [index, name] of plan.names.entries()) {
    const probability = yesProbability(answers["q_" + index]);
    if (probability === undefined) return null;
    projected.push({ type: "predicate", ...(name === undefined ? {} : { name }), probability });
  }
  return projected;
}
