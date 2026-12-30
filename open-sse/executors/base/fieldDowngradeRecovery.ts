// Reactive 400/422 field-downgrade (and auto-learn) retry, extracted verbatim in
// behavior from BaseExecutor.execute() (base.ts) to keep that file under its
// frozen size cap. On an upstream 400 that names an offending request field,
// the field is deleted from the live body and the SAME url is retried once per
// field (a field named on `messages[*]` is dropped from a rebuilt messages
// array instead); "Unsupported parameter" errors are optionally persisted to
// the provider's param blocklist (#6625).
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";
import {
  getParamFilterConfig,
  addParamToBlocklist,
  isAutoLearnGloballyEnabled,
} from "@/lib/db/paramFilters";
import { hasOpenRouterRoutingConstraint } from "../../config/openRouterRouting.ts";
import { HTTP_STATUS } from "../../config/constants.ts";
import { isK31RejectionFinal } from "../../utils/kimiK31.ts";
import {
  findOffendingField,
  detectRejectedMessageFields,
  detectRejectedTopLevelFields,
  detectUnsupportedParam,
  isCacheControlRejection,
  isSchemaObjectRefusal,
  isUnsupportedThinkingError,
  REASONING_REQUEST_FIELDS,
  stripCacheControl,
} from "../../config/providerFieldStrips.ts";
import {
  applyStrictToolsRecovery,
  isStrictToolsRemoved,
  withoutStrictTools,
} from "./strictToolsRecovery.ts";
import { MOVED_SCHEMA_FIELD, moveJsonSchemaToPrompt } from "../../utils/jsonSchemaPrompt.ts";

type FieldDowngradeLog = {
  debug?: (tag: string, message: string) => void;
  info?: (tag: string, message: string) => void;
  warn?: (tag: string, message: string) => void;
} | null;

export interface FieldDowngradeParams {
  response: Response;
  url: string;
  provider: string;
  model: string | undefined;
  /** Live request body; the offending field is deleted from it in place. */
  body: unknown;
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
  /** Serializes (and, for Claude Code protocol, signs) the body before retrying. */
  serializeBody: (body: unknown) => string | Promise<string>;
  /** Fields already stripped in this execute() call (mutated). */
  strippedFields: Set<string>;
  /** Fields that must never be stripped or auto-learned (e.g. a per-key forced Codex service_tier). */
  protectedFields?: readonly string[];
  log?: FieldDowngradeLog;
}

/** The upstream URL without its query string, which can carry credentials. */
export function urlForLog(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.origin + parsed.pathname;
  } catch {
    return "(url)";
  }
}

function isProtectedField(params: FieldDowngradeParams, field: string): boolean {
  if (params.protectedFields?.includes(field)) return true;
  if (params.provider !== "openrouter" || field !== "provider") return false;
  return hasOpenRouterRoutingConstraint((params.body as { provider?: unknown }).provider);
}

const isAutoLearnOn = (provider: string): boolean =>
  isAutoLearnGloballyEnabled() || getParamFilterConfig(provider)?.autoLearn === true;

/** Auto-learn "Unsupported parameter" errors; null when no retry was issued. */
async function applyAutoLearnRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, provider, model, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } =
    params;
  let response: Response | null = null;
  const autoLearned = detectUnsupportedParam(errText);
  if (
    autoLearned &&
    !isProtectedField(params, autoLearned) &&
    !strippedFields.has(autoLearned) &&
    record[autoLearned] !== undefined
  ) {
    try {
      if (isAutoLearnOn(provider)) {
        strippedFields.add(autoLearned);
        addParamToBlocklist(provider, autoLearned, model);
        delete record[autoLearned];
        const retryBody = await serializeBody(body);
        log?.info?.(
          "AUTO_LEARN",
          `Auto-learned "${autoLearned}" for provider ${provider} (model: ${model}) from 400 on ${urlForLog(url)} — retrying`
        );
        response = await fetchFn(url, { ...fetchOptions, body: retryBody });
      }
    } catch (learnError) {
      log?.warn?.(
        "AUTO_LEARN",
        `Failed to persist auto-learned param "${autoLearned}" for ${provider}: ${String(learnError)}`
      );
    }
  }
  return response;
}

/**
 * Some upstreams (Ollama for Instruct-only models such as Qwen3-Coder) reject thinking by
 * naming the MODEL, not the field. Drop every top-level reasoning field the body carries
 * and retry once; null when no such field is present (e.g. Gemini's nested
 * generationConfig.thinkingConfig), so the caller falls through to auto-learn.
 */
async function applyThinkingUnsupportedRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, model, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  const thinkingFields = REASONING_REQUEST_FIELDS.filter(
    (field) => !strippedFields.has(field) && record[field] !== undefined
  );
  if (thinkingFields.length === 0 || !isUnsupportedThinkingError(errText)) return null;
  for (const field of thinkingFields) {
    strippedFields.add(field);
    delete record[field];
  }
  const retryBody = await serializeBody(body);
  log?.info?.(
    "THINKING_UNSUPPORTED",
    `Upstream 400: ${model} has no thinking mode on ${urlForLog(url)} — retrying without ${thinkingFields.join(", ")}`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

/**
 * The 400 names a field that lives on individual `messages[*]` entries (Groq
 * "'messages.N' : property 'X' is unsupported", pydantic extra_forbidden). Rebuild
 * `messages` without those fields — the caller's message objects stay untouched,
 * since combo fallback reuses them — and retry once; null when nothing applies.
 */
async function applyMessageFieldRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  const structuredOnly = params.response.status === HTTP_STATUS.UNPROCESSABLE_ENTITY;
  const messages = record.messages;
  if (!Array.isArray(messages)) return null;
  const hasField = (field: string) =>
    messages.some((m) => m && typeof m === "object" && Object.hasOwn(m, field));
  const fields = detectRejectedMessageFields(errText, { structuredOnly }).filter(
    (field) =>
      !params.protectedFields?.includes(field) &&
      !strippedFields.has(`messages.*.${field}`) &&
      hasField(field)
  );
  if (fields.length === 0) return null;
  record.messages = messages.map((m) => {
    if (!m || typeof m !== "object" || !fields.some((f) => Object.hasOwn(m, f))) return m;
    const copy = { ...(m as Record<string, unknown>) };
    for (const field of fields) delete copy[field];
    return copy;
  });
  for (const field of fields) strippedFields.add(`messages.*.${field}`);
  const retryBody = await serializeBody(body);
  log?.warn?.(
    "FIELD_400",
    `Upstream 400 rejected messages[*].${fields.join(", messages[*].")} on ${urlForLog(url)} — retrying without it`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

/**
 * Re-strip every field an earlier 400 in this execute() already rejected from a freshly
 * built body (re-run of the same URL, fallback URL). Idempotent; messages are rebuilt, not
 * mutated, because combo fallback reuses the caller's message objects.
 */
export function reapplyStrippedFields(body: unknown, strippedFields: Set<string>): void {
  const strictRemoved = isStrictToolsRemoved(strippedFields);
  if ((strippedFields.size === 0 && !strictRemoved) || !body || typeof body !== "object") return;
  const record = body as Record<string, unknown>;
  // Before the deletes below: a later refusal can remove response_format itself.
  if (strippedFields.has(MOVED_SCHEMA_FIELD)) moveJsonSchemaToPrompt(record);
  const msgFields = [...strippedFields].filter((f) => f.startsWith("messages.*."));
  for (const f of strippedFields) if (!f.startsWith("messages.*.")) delete record[f];
  if (strippedFields.has("cache_control")) stripCacheControl(record, false);
  else if (strippedFields.has("cache_control.ttl")) stripCacheControl(record, true);
  if (strictRemoved) record.tools = withoutStrictTools(record.tools) ?? record.tools;
  if (msgFields.length > 0 && Array.isArray(record.messages)) {
    record.messages = record.messages.map((m) => {
      if (!m || typeof m !== "object") return m;
      const copy = { ...(m as Record<string, unknown>) };
      for (const f of msgFields) delete copy[f.slice("messages.*.".length)];
      return copy;
    });
  }
}

// First-party Anthropic documents cache_control: a refusal there is a placement bug to surface.
const CACHE_CONTROL_FIRST_PARTY = new Set(["claude", "anthropic"]);

/**
 * An Anthropic-format gateway refuses `cache_control` or its `ttl`/`scope`: resend once without
 * the refused part. A refusal that names `ttl`/`scope` keeps the breakpoints; if the resend is
 * refused again, the next round removes them. Nothing is remembered for later requests.
 */
async function applyCacheControlRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, provider, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  if (CACHE_CONTROL_FIRST_PARTY.has(provider) || !isCacheControlRejection(errText)) return null;
  const ttlOnly =
    !strippedFields.has("cache_control.ttl") &&
    /\b(?:ttl|scope)\b/i.test(errText) &&
    stripCacheControl(record, true);
  if (!ttlOnly && (strippedFields.has("cache_control") || !stripCacheControl(record, false))) {
    return null;
  }
  const part = ttlOnly ? "cache_control.ttl" : "cache_control";
  strippedFields.add(part);
  const retryBody = await serializeBody(body);
  // Without markers the upstream caches nothing, so this is not debug-only.
  log?.warn?.(
    "FIELD_400",
    `Upstream 400 rejected ${part} on ${urlForLog(url)} — retrying without it`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

/**
 * The upstream wants a string where `response_format.json_schema` holds an object: move the schema
 * into the prompt and retry once, so that the request still asks for JSON.
 */
async function applySchemaPromptRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  if (!isSchemaObjectRefusal(errText) || !moveJsonSchemaToPrompt(record)) return null;
  strippedFields.add(MOVED_SCHEMA_FIELD);
  const retryBody = await serializeBody(body);
  log?.warn?.(
    "FIELD_400",
    `Upstream refused the object form of ${MOVED_SCHEMA_FIELD} on ${urlForLog(url)} — retrying with the schema in the prompt`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

/**
 * pydantic/FastAPI validation errors (Mistral's 422) name rejected top-level fields in
 * `detail[].loc = ["body", field]`. Drop them and retry once; null when nothing applies.
 */
async function applyTopLevelFieldRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  const { url, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  const schemaRetry = await applySchemaPromptRecovery(params, record, errText);
  if (schemaRetry) return schemaRetry;
  // Same protection as the offending-field and auto-learn paths: a per-key protected
  // field or an OpenRouter routing constraint is never stripped.
  const fields = detectRejectedTopLevelFields(errText).filter(
    (field) =>
      !isProtectedField(params, field) && !strippedFields.has(field) && record[field] !== undefined
  );
  if (fields.length === 0) return null;
  for (const field of fields) {
    strippedFields.add(field);
    delete record[field];
  }
  const retryBody = await serializeBody(body);
  // Dropping a top-level field changes what the upstream receives, so it is not debug-only.
  log?.warn?.(
    "FIELD_400",
    `Upstream validation error rejected ${fields.join(", ")} on ${urlForLog(url)} — retrying without it`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

function isFieldRejectionStatus(status: number): boolean {
  return status === HTTP_STATUS.BAD_REQUEST || status === HTTP_STATUS.UNPROCESSABLE_ENTITY;
}

// A strict upstream reports its violations in stages (one rejected field per response), so a
// retry's own 400/422 may name the next field. Every field is stripped at most once, which
// bounds the chain; this cap bounds the added round trips.
const MAX_FIELD_RECOVERY_ROUNDS = 4;

/** Returns the response to use going forward (the retry's when one was issued). */
export async function applyFieldDowngradeRecovery(params: FieldDowngradeParams): Promise<Response> {
  let current = params;
  for (let round = 0; round < MAX_FIELD_RECOVERY_ROUNDS; round++) {
    const next = await applyFieldDowngradeRecoveryOnce(current);
    if (next === current.response || !isFieldRejectionStatus(next.status)) return next;
    current = { ...current, response: next };
  }
  return current.response;
}

/**
 * A 400 that names one known-offending top-level field: drop it and retry once; null otherwise.
 * Only the plain-text refusal rule names `reasoning`. With auto-learn on, that rule runs after
 * auto-learn (`afterAutoLearn`), so that the parameter can be learned first.
 */
async function applyOffendingFieldRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string,
  afterAutoLearn = false
): Promise<Response | null> {
  const { url, body, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  const offending = findOffendingField(errText);
  if (
    !offending ||
    (offending === "reasoning" && !afterAutoLearn && isAutoLearnOn(params.provider)) ||
    isProtectedField(params, offending) ||
    strippedFields.has(offending) ||
    record[offending] === undefined
  ) {
    return null;
  }
  strippedFields.add(offending);
  delete record[offending];
  const retryBody = await serializeBody(body);
  // Dropping a field changes what the upstream receives, so it is not debug-only.
  log?.warn?.(
    "FIELD_400",
    `Upstream 400 rejected ${offending} on ${urlForLog(url)} — retrying without it`
  );
  return fetchFn(url, { ...fetchOptions, body: retryBody });
}

/** The last step: auto-learn, then the `reasoning` text rule that waited for it. */
async function applyLastRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string
): Promise<Response | null> {
  return (
    (await applyAutoLearnRecovery(params, record, errText)) ??
    (await applyOffendingFieldRecovery(params, record, errText, true))
  );
}

async function applyFieldDowngradeRecoveryOnce(params: FieldDowngradeParams): Promise<Response> {
  const { response } = params;
  const body = params.body;
  if (!isFieldRejectionStatus(response.status) || !body || typeof body !== "object") {
    return response;
  }
  const record = body as Record<string, unknown>;
  if (isK31RejectionFinal(params.model, record)) return response;

  const errText = await readResponseTextWithinCap(response.clone()).catch(() => "");
  // A 422 is a structured schema validation error: only act on the fields its `loc` paths
  // name. The substring/prose heuristics below can match user content echoed in `input`.
  if (response.status === HTTP_STATUS.UNPROCESSABLE_ENTITY) {
    return (
      (await applyMessageFieldRecovery(params, record, errText)) ??
      (await applyTopLevelFieldRecovery(params, record, errText)) ??
      response
    );
  }
  const offendingRetry = await applyOffendingFieldRecovery(params, record, errText);
  if (offendingRetry) return offendingRetry;
  const cacheControlRetry = await applyCacheControlRecovery(params, record, errText);
  if (cacheControlRetry) return cacheControlRetry;
  const messageFieldRetry = await applyMessageFieldRecovery(params, record, errText);
  if (messageFieldRetry) return messageFieldRetry;
  const topLevelRetry = await applyTopLevelFieldRecovery(params, record, errText);
  if (topLevelRetry) return topLevelRetry;
  const thinkingRetry = await applyThinkingUnsupportedRecovery(params, record, errText);
  if (thinkingRetry) return thinkingRetry;
  const strictToolsRetry = await applyStrictToolsRecovery(
    params,
    record,
    errText,
    urlForLog(params.url)
  );
  if (strictToolsRetry) return strictToolsRetry;
  return (await applyLastRecovery(params, record, errText)) ?? response;
}
