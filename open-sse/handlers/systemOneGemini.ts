/**
 * Google Gemini Decisions API wire adapter for POST /v1/systemone.
 *
 * Translates OmniRoute's System One `{ state, questions }` request/response
 * contract to and from Google's Generative Language Decisions endpoint:
 *
 *   POST https://generativelanguage.googleapis.com/v1beta/decisions
 *   Header: x-goog-api-key: <stored gemini connection apiKey>
 *   Body:   { model: "gemini-decision-1" | "gemini-decision-2", input, questions }
 *
 * Question types (`noul`, `choice`, `score`) map 1:1 to Google's typed
 * questions; `output_tokens` is always 0 and input token usage is priced at
 * $0.10 / 1M tokens.
 */

import {
  GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION,
  GEMINI_DECISIONS_URL,
} from "../config/systemOneRegistry.ts";

export const GEMINI_DECISIONS_TIMEOUT_MS = 30_000;
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 255;
const MAX_QUESTIONS = 1_000;

type CheckResult<T> = { ok: true; value: T } | { ok: false; message: string };

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function nonEmpty(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

const GEMINI_FILE_RESOURCE_URI = /^files\/[A-Za-z0-9_-]+$/;

function isAllowedFileUri(uri: string): boolean {
  if (uri.startsWith("files/")) return GEMINI_FILE_RESOURCE_URI.test(uri);
  try {
    const parsed = new URL(uri);
    return parsed.protocol === "https:" && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function normalizeGeminiPart(raw: unknown, label: string): CheckResult<Record<string, unknown>> {
  const item = asRecord(raw);
  if (!item) return { ok: false, message: `${label} must be an object` };

  const inline = asRecord(item.inline_data ?? item.inlineData);
  if (inline) {
    const mime = nonEmpty(inline.mime_type ?? inline.mimeType);
    const data = nonEmpty(inline.data);
    if (!mime || !data)
      return { ok: false, message: `${label} requires non-empty mime_type and data` };
    return { ok: true, value: { inline_data: { mime_type: mime, data } } };
  }

  const file = asRecord(item.file_data ?? item.fileData);
  if (file) {
    const fileUri = nonEmpty(file.file_uri ?? file.fileUri);
    const mime = nonEmpty(file.mime_type ?? file.mimeType);
    if (!fileUri || !isAllowedFileUri(fileUri)) {
      return { ok: false, message: `${label} requires a valid https:// or files/ URI` };
    }
    return {
      ok: true,
      value: { file_data: { ...(mime ? { mime_type: mime } : {}), file_uri: fileUri } },
    };
  }

  const text = nonEmpty(item.text);
  if (text) return { ok: true, value: { text } };
  return { ok: false, message: `${label} must provide text, inline_data, or file_data` };
}

function buildGeminiInput(state: unknown): CheckResult<unknown> {
  if (typeof state === "string") return { ok: true, value: state };
  const record = asRecord(state);
  if (!record) return { ok: false, message: "state must be a string or object" };

  if (Array.isArray(record.parts)) {
    const extraKeys = Object.keys(record).filter((key) => key !== "parts");
    if (extraKeys.length > 0) {
      return {
        ok: false,
        message: `state with parts cannot include extra top-level keys (${extraKeys.join(", ")})`,
      };
    }
    if (record.parts.length === 0) {
      return { ok: false, message: "state.parts must contain at least one part" };
    }
    const parts: Record<string, unknown>[] = [];
    for (let i = 0; i < record.parts.length; i++) {
      const normalized = normalizeGeminiPart(record.parts[i], `state.parts[${i}]`);
      if (normalized.ok === false) return normalized;
      parts.push(normalized.value);
    }
    return { ok: true, value: { parts } };
  }

  return { ok: true, value: JSON.stringify(record) };
}

function normalizeChoiceCriteria(
  name: string,
  question: Record<string, unknown>
): CheckResult<Record<string, string>> {
  const criteria: Record<string, string> = {};
  const rawCriteria = asRecord(question.criteria);
  if (rawCriteria) {
    for (const [k, v] of Object.entries(rawCriteria)) {
      const key = k.trim();
      if (!key) {
        return { ok: false, message: `questions.${name}.criteria keys must be non-empty strings` };
      }
      if (v === null || v === undefined) {
        criteria[key] = "";
      } else if (typeof v === "string") {
        criteria[key] = v;
      } else if ((typeof v === "number" && Number.isFinite(v)) || typeof v === "boolean") {
        criteria[key] = String(v);
      } else {
        return {
          ok: false,
          message: `questions.${name}.criteria.${key} must be a string or scalar value`,
        };
      }
    }
  } else if (Array.isArray(question.choices)) {
    for (let i = 0; i < question.choices.length; i++) {
      const key = nonEmpty(question.choices[i]);
      if (!key) {
        return {
          ok: false,
          message: `questions.${name}.choices[${i}] must be a non-empty string`,
        };
      }
      criteria[key] = key;
    }
  }
  const count = Object.keys(criteria).length;
  if (count < MIN_OPTIONS || count > MAX_OPTIONS) {
    return {
      ok: false,
      message: `questions.${name} (choice) requires ${MIN_OPTIONS}–${MAX_OPTIONS} criteria options`,
    };
  }
  return { ok: true, value: criteria };
}

function translateQuestion(
  name: string,
  rawQuestion: unknown
): CheckResult<Record<string, unknown>> {
  const question = asRecord(rawQuestion);
  if (!question) return { ok: false, message: `questions.${name} must be an object` };

  const type = question.type;
  if (type !== "noul" && type !== "choice" && type !== "score") {
    return { ok: false, message: `questions.${name}.type must be "noul", "choice", or "score"` };
  }
  const instructions = nonEmpty(question.instructions) ?? nonEmpty(question.question);
  if (!instructions) {
    return { ok: false, message: `questions.${name} requires non-empty instructions` };
  }

  if (type === "noul") {
    const rawCriteria = asRecord(question.criteria);
    return {
      ok: true,
      value: { type: "noul", instructions, ...(rawCriteria ? { criteria: rawCriteria } : {}) },
    };
  }
  if (type === "choice") {
    const normalized = normalizeChoiceCriteria(name, question);
    if (normalized.ok === false) return normalized;
    return { ok: true, value: { type: "choice", instructions, criteria: normalized.value } };
  }
  if (!Array.isArray(question.criteria)) {
    return {
      ok: false,
      message: `questions.${name} (score) requires ${MIN_OPTIONS}–${MAX_OPTIONS} rubric criteria levels`,
    };
  }
  const levels: string[] = [];
  for (let i = 0; i < question.criteria.length; i++) {
    const level = nonEmpty(question.criteria[i]);
    if (!level) {
      return {
        ok: false,
        message: `questions.${name}.criteria[${i}] (score) must be a non-empty string`,
      };
    }
    levels.push(level);
  }
  if (levels.length < MIN_OPTIONS || levels.length > MAX_OPTIONS) {
    return {
      ok: false,
      message: `questions.${name} (score) requires ${MIN_OPTIONS}–${MAX_OPTIONS} rubric criteria levels`,
    };
  }
  return { ok: true, value: { type: "score", instructions, criteria: levels } };
}

/** Translate a validated `/v1/systemone` body into a Google `v1beta/decisions` request. */
export function buildGeminiDecisionRequest(
  upstreamModel: string,
  body: { state?: unknown; questions?: unknown } & Record<string, unknown>
): { url: string; body: Record<string, unknown> } | { status: number; message: string } {
  const builtInput = buildGeminiInput(body.state);
  if (builtInput.ok === false) return { status: 400, message: builtInput.message };

  const rawQuestions = asRecord(body.questions);
  const entries = rawQuestions ? Object.entries(rawQuestions) : [];
  if (entries.length === 0 || entries.length > MAX_QUESTIONS) {
    return {
      status: 400,
      message: `Gemini Decisions supports 1–${MAX_QUESTIONS} questions per request`,
    };
  }

  const questions: Record<string, Record<string, unknown>> = {};
  for (const [name, rawQuestion] of entries) {
    const translated = translateQuestion(name, rawQuestion);
    if (translated.ok === false) return { status: 400, message: translated.message };
    questions[name] = translated.value;
  }

  return {
    url: GEMINI_DECISIONS_URL,
    body: { model: upstreamModel, input: builtInput.value, questions },
  };
}

function unitNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1
    ? value
    : null;
}

function pickRecord<T>(raw: unknown, keep: (v: unknown) => v is T): Record<string, T> | undefined {
  const record = asRecord(raw);
  if (!record) return undefined;
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(record)) {
    if (keep(v)) out[k] = v;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

const isNonNegNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;
const isString = (v: unknown): v is string => typeof v === "string";

function normalizeGeminiAnswer(raw: unknown): Record<string, unknown> | null {
  const answer = asRecord(raw);
  if (!answer) return null;
  const confidence = unitNumber(answer.confidence);
  const extraConfidence = confidence !== null ? { confidence } : {};

  if (answer.type === "noul") {
    const prob = unitNumber(answer.noul ?? answer.probability);
    return prob !== null ? { type: "noul", noul: prob, ...extraConfidence } : null;
  }
  if (answer.type === "choice") {
    const choice = nonEmpty(answer.choice);
    if (!choice) return null;
    const probabilities = pickRecord(answer.probabilities, isNonNegNumber);
    return {
      type: "choice",
      choice,
      ...(probabilities ? { probabilities } : {}),
      ...extraConfidence,
    };
  }
  if (answer.type === "score") {
    if (typeof answer.score !== "number" || !Number.isFinite(answer.score)) return null;
    const probabilities = pickRecord(answer.probabilities, isNonNegNumber);
    const legend = pickRecord(answer.legend, isString);
    return {
      type: "score",
      score: answer.score,
      ...(legend ? { legend } : {}),
      ...(probabilities ? { probabilities } : {}),
      ...extraConfidence,
    };
  }
  return null;
}

function extractInputTokens(payload: Record<string, unknown>): number {
  const usage = asRecord(payload.usage);
  const meta = asRecord(payload.usageMetadata ?? payload.usage_metadata);
  const raw =
    usage?.total_input_tokens ??
    usage?.totalInputTokens ??
    usage?.input_tokens ??
    meta?.inputTokenCount;
  return typeof raw === "number" && Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
}

/**
 * Normalize a Google `v1beta/decisions` response into OmniRoute's `/v1/systemone`
 * `{ model, answers, usage }` contract. Returns null if the response carries no
 * valid answers map.
 */
export function normalizeGeminiDecisionResponse(
  payload: unknown,
  upstreamModel: string
): {
  model: string;
  answers: Record<string, unknown>;
  usage: { input_tokens: number; output_tokens: number; cost: number };
} | null {
  const root = asRecord(payload);
  const rawAnswers = asRecord(root?.answers);
  if (!root || !rawAnswers) return null;

  const answers: Record<string, unknown> = {};
  for (const [id, rawAnswer] of Object.entries(rawAnswers)) {
    const normalized = normalizeGeminiAnswer(rawAnswer);
    if (!normalized) return null;
    answers[id] = normalized;
  }

  const inputTokens = extractInputTokens(root);
  const cost =
    Math.round(((inputTokens * GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION) / 1_000_000) * 1e12) /
    1e12;

  return {
    model: upstreamModel,
    answers,
    usage: { input_tokens: inputTokens, output_tokens: 0, cost },
  };
}
