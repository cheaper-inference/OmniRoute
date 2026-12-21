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
 * Multimodal `input` uses Google Decisions typed content blocks (`text`, `image`,
 * `audio`, `video`, `document`) with `mime_type` plus inline `data` or `uri`.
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
type MediaBlockType = "image" | "audio" | "video" | "document";

const MEDIA_BLOCK_TYPES: ReadonlySet<string> = new Set<MediaBlockType>([
  "image",
  "audio",
  "video",
  "document",
]);

function setOwn<T>(target: Record<string, T>, key: string, value: T): void {
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}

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

function mimeToDecisionBlockType(mimeType: string): MediaBlockType | null {
  const normalized = mimeType.toLowerCase().split(";")[0]?.trim() ?? "";
  if (normalized.startsWith("image/")) return "image";
  if (normalized.startsWith("audio/")) return "audio";
  if (normalized.startsWith("video/")) return "video";
  if (normalized === "application/pdf") return "document";
  return null;
}

function normalizeTypedContentBlock(
  item: Record<string, unknown>,
  label: string
): CheckResult<Record<string, unknown>> {
  const blockType = item.type;
  if (blockType === "text") {
    const text = nonEmpty(item.text);
    return text
      ? { ok: true, value: { type: "text", text } }
      : { ok: false, message: `${label} (text) requires non-empty text` };
  }
  if (typeof blockType !== "string" || !MEDIA_BLOCK_TYPES.has(blockType)) {
    return {
      ok: false,
      message: `${label}.type must be "text", "image", "audio", "video", or "document"`,
    };
  }
  const mime = nonEmpty(item.mime_type ?? item.mimeType);
  if (!mime) return { ok: false, message: `${label} (${blockType}) requires non-empty mime_type` };
  const data = nonEmpty(item.data);
  const uri = nonEmpty(item.uri);
  if (Boolean(data) === Boolean(uri)) {
    return {
      ok: false,
      message: `${label} (${blockType}) requires exactly one of data or uri`,
    };
  }
  if (uri) {
    if (!isAllowedFileUri(uri)) {
      return { ok: false, message: `${label} requires a valid https:// or files/ URI` };
    }
    return { ok: true, value: { type: blockType, mime_type: mime, uri } };
  }
  return { ok: true, value: { type: blockType, mime_type: mime, data: data! } };
}

function normalizeInlinePart(
  inline: Record<string, unknown>,
  label: string
): CheckResult<Record<string, unknown>> {
  const mime = nonEmpty(inline.mime_type ?? inline.mimeType);
  const data = nonEmpty(inline.data);
  if (!mime || !data) {
    return { ok: false, message: `${label} requires non-empty mime_type and data` };
  }
  const blockType = mimeToDecisionBlockType(mime);
  if (!blockType) {
    return {
      ok: false,
      message: `${label} has unsupported mime_type (${mime}) for Gemini Decisions`,
    };
  }
  return { ok: true, value: { type: blockType, mime_type: mime, data } };
}

function normalizeFilePart(
  file: Record<string, unknown>,
  label: string
): CheckResult<Record<string, unknown>> {
  const fileUri = nonEmpty(file.file_uri ?? file.fileUri);
  const mime = nonEmpty(file.mime_type ?? file.mimeType);
  if (!fileUri || !isAllowedFileUri(fileUri)) {
    return { ok: false, message: `${label} requires a valid https:// or files/ URI` };
  }
  if (!mime) {
    return { ok: false, message: `${label} requires non-empty mime_type for Gemini Decisions` };
  }
  const blockType = mimeToDecisionBlockType(mime);
  if (!blockType) {
    return {
      ok: false,
      message: `${label} has unsupported mime_type (${mime}) for Gemini Decisions`,
    };
  }
  return { ok: true, value: { type: blockType, mime_type: mime, uri: fileUri } };
}

function normalizeGeminiPart(raw: unknown, label: string): CheckResult<Record<string, unknown>> {
  const item = asRecord(raw);
  if (!item) return { ok: false, message: `${label} must be an object` };
  if (typeof item.type === "string") return normalizeTypedContentBlock(item, label);

  const inline = asRecord(item.inline_data ?? item.inlineData);
  if (inline) return normalizeInlinePart(inline, label);

  const file = asRecord(item.file_data ?? item.fileData);
  if (file) return normalizeFilePart(file, label);

  const text = nonEmpty(item.text);
  if (text) return { ok: true, value: { type: "text", text } };
  return { ok: false, message: `${label} must provide text, inline_data, or file_data` };
}

function normalizeContentBlockArray(
  rawBlocks: unknown[],
  labelPrefix: string,
  normalizer: (raw: unknown, label: string) => CheckResult<Record<string, unknown>>
): CheckResult<Record<string, unknown>[]> {
  if (rawBlocks.length === 0) {
    return { ok: false, message: `${labelPrefix} must contain at least one item` };
  }
  const blocks: Record<string, unknown>[] = [];
  for (let i = 0; i < rawBlocks.length; i++) {
    const normalized = normalizer(rawBlocks[i], `${labelPrefix}[${i}]`);
    if (normalized.ok === false) return normalized;
    blocks.push(normalized.value);
  }
  return { ok: true, value: blocks };
}

function buildGeminiInput(state: unknown): CheckResult<unknown> {
  if (typeof state === "string") return { ok: true, value: state };
  if (Array.isArray(state)) {
    return normalizeContentBlockArray(state, "state", (raw, label) => {
      const item = asRecord(raw);
      return item
        ? normalizeTypedContentBlock(item, label)
        : { ok: false, message: `${label} must be an object` };
    });
  }
  const record = asRecord(state);
  if (!record) return { ok: false, message: "state must be a string, array, or object" };

  if (Array.isArray(record.parts)) {
    const extraKeys = Object.keys(record).filter((key) => key !== "parts");
    if (extraKeys.length > 0) {
      return {
        ok: false,
        message: `state with parts cannot include extra top-level keys (${extraKeys.join(", ")})`,
      };
    }
    return normalizeContentBlockArray(record.parts, "state.parts", normalizeGeminiPart);
  }

  return { ok: true, value: JSON.stringify(record) };
}

function formatCriteriaScalar(name: string, key: string, value: unknown): CheckResult<string> {
  if (value === null || value === undefined) return { ok: true, value: "" };
  if (typeof value === "string") return { ok: true, value };
  if ((typeof value === "number" && Number.isFinite(value)) || typeof value === "boolean") {
    return { ok: true, value: String(value) };
  }
  return {
    ok: false,
    message: `questions.${name}.criteria.${key} must be a string or scalar value`,
  };
}

function normalizeChoiceCriteriaRecord(
  name: string,
  rawCriteria: Record<string, unknown>
): CheckResult<Record<string, string>> {
  const criteria: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawCriteria)) {
    const key = k.trim();
    if (!key) {
      return { ok: false, message: `questions.${name}.criteria keys must be non-empty strings` };
    }
    const formatted = formatCriteriaScalar(name, key, v);
    if (formatted.ok === false) return formatted;
    setOwn(criteria, key, formatted.value);
  }
  return { ok: true, value: criteria };
}

function normalizeChoicesArray(
  name: string,
  rawChoices: unknown[]
): CheckResult<Record<string, string>> {
  const criteria: Record<string, string> = {};
  for (let i = 0; i < rawChoices.length; i++) {
    const key = nonEmpty(rawChoices[i]);
    if (!key) {
      return { ok: false, message: `questions.${name}.choices[${i}] must be a non-empty string` };
    }
    setOwn(criteria, key, key);
  }
  return { ok: true, value: criteria };
}

function normalizeChoiceCriteria(
  name: string,
  question: Record<string, unknown>
): CheckResult<Record<string, string>> {
  const rawCriteria = asRecord(question.criteria);
  let normalized: CheckResult<Record<string, string>>;
  if (rawCriteria) {
    normalized = normalizeChoiceCriteriaRecord(name, rawCriteria);
  } else if (Array.isArray(question.choices)) {
    normalized = normalizeChoicesArray(name, question.choices);
  } else {
    normalized = { ok: true, value: {} };
  }
  if (normalized.ok === false) return normalized;

  const count = Object.keys(normalized.value).length;
  if (count < MIN_OPTIONS || count > MAX_OPTIONS) {
    return {
      ok: false,
      message: `questions.${name} (choice) requires ${MIN_OPTIONS}–${MAX_OPTIONS} criteria options`,
    };
  }
  return normalized;
}

function normalizeScoreCriteria(name: string, rawCriteria: unknown): CheckResult<string[]> {
  if (!Array.isArray(rawCriteria)) {
    return {
      ok: false,
      message: `questions.${name} (score) requires ${MIN_OPTIONS}–${MAX_OPTIONS} rubric criteria levels`,
    };
  }
  const levels: string[] = [];
  for (let i = 0; i < rawCriteria.length; i++) {
    const level = nonEmpty(rawCriteria[i]);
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
  return { ok: true, value: levels };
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
    if (question.criteria !== undefined && !rawCriteria) {
      return { ok: false, message: `questions.${name}.criteria must be an object` };
    }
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
  const levels = normalizeScoreCriteria(name, question.criteria);
  if (levels.ok === false) return levels;
  return { ok: true, value: { type: "score", instructions, criteria: levels.value } };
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
    setOwn(questions, name, translated.value);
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
    if (keep(v)) setOwn(out, k, v);
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

const isNonNegNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;
const isString = (v: unknown): v is string => typeof v === "string";

function normalizeChoiceAnswer(
  answer: Record<string, unknown>,
  extraConfidence: Record<string, number>
): Record<string, unknown> | null {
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

function normalizeScoreAnswer(
  answer: Record<string, unknown>,
  extraConfidence: Record<string, number>
): Record<string, unknown> | null {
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

function normalizeGeminiAnswer(raw: unknown): Record<string, unknown> | null {
  const answer = asRecord(raw);
  if (!answer) return null;
  const confidence = unitNumber(answer.confidence);
  const extraConfidence = confidence !== null ? { confidence } : {};

  if (answer.type === "noul") {
    const prob = unitNumber(answer.noul ?? answer.probability);
    return prob !== null ? { type: "noul", noul: prob, ...extraConfidence } : null;
  }
  if (answer.type === "choice") return normalizeChoiceAnswer(answer, extraConfidence);
  if (answer.type === "score") return normalizeScoreAnswer(answer, extraConfidence);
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

/** Extract a safety/policy block reason when Google blocks the decision request. */
export function extractGeminiBlockReason(payload: unknown): string | null {
  const root = asRecord(payload);
  const feedback = asRecord(root?.prompt_feedback ?? root?.promptFeedback);
  return nonEmpty(feedback?.block_reason ?? feedback?.blockReason);
}

/**
 * Normalize a Google `v1beta/decisions` response into OmniRoute's `/v1/systemone`
 * `{ model, answers, usage }` contract. Returns null if the response carries an
 * empty, malformed, or incomplete answers map.
 */
export function normalizeGeminiDecisionResponse(
  payload: unknown,
  upstreamModel: string,
  expectedQuestionKeys?: readonly string[]
): {
  model: string;
  answers: Record<string, unknown>;
  usage: { input_tokens: number; output_tokens: number; cost: number };
} | null {
  const root = asRecord(payload);
  const rawAnswers = asRecord(root?.answers);
  if (!root || !rawAnswers) return null;

  const entries = Object.entries(rawAnswers);
  if (entries.length === 0) return null;

  const answers: Record<string, unknown> = {};
  for (const [id, rawAnswer] of entries) {
    const normalized = normalizeGeminiAnswer(rawAnswer);
    if (!normalized) return null;
    setOwn(answers, id, normalized);
  }
  if (expectedQuestionKeys?.some((key) => !Object.hasOwn(answers, key))) return null;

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
