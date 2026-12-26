import { BaseGuardrail, type GuardrailContext, type GuardrailResult } from "./base";
import { isPlainJsonRecord, maskToolArguments, maskToolValue } from "./piiRequestValues";
import { processPII } from "@/shared/utils/inputSanitizer";
import { isPiiBlockedResponse, sanitizePII, sanitizePIIResponse } from "@/lib/piiSanitizer";
import { getPiiRuleConfig } from "@/lib/pii/piiRuleConfig";
import { recordPiiDetections } from "@/lib/pii/piiDetectionStats";

import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

type PiiDetection = {
  count: number;
  type: string;
};

type JsonRecord = Record<string, unknown>;

/** Reversible-vault minter; only set when the request runs under the vault scope. */
type Tokenize = (type: string, value: string) => string | null;

export function isRequestPiiMaskingEnabled() {
  // Request PII redaction is controlled by PII_REDACTION_ENABLED feature flag (DB > env > default).
  // INPUT_SANITIZER_MODE only governs prompt-injection policy (warn/block/log).
  return isFeatureFlagEnabled("PII_REDACTION_ENABLED");
}

function ruleOptions(redact: boolean, tokenize?: Tokenize) {
  // The operator's per-type selection and custom rules only apply while masking
  // is on; with the flag off detection stays exactly the built-in scan.
  if (!redact) return undefined;
  const config = getPiiRuleConfig();
  return tokenize ? { ...config, tokenize } : config;
}

function sanitizeStringValue(text: string, redact: boolean, tokenize?: Tokenize) {
  const result = processPII(text, redact, ruleOptions(redact, tokenize));
  return {
    detections: result.detections,
    modified: result.text !== text,
    text: result.text,
  };
}

function applyToContentValue(
  value: unknown,
  detections: PiiDetection[],
  redact: boolean,
  tokenize?: Tokenize
): { modified: boolean; value: unknown } {
  let modified = false;
  let nextValue = value;
  const pending: Array<{ value: unknown; write: (next: unknown) => void }> = [
    {
      value,
      write: (next) => {
        nextValue = next;
      },
    },
  ];
  const mask = (text: string) => {
    const result = sanitizeStringValue(text, redact, tokenize);
    detections.push(...result.detections);
    modified ||= result.modified;
    return result.text;
  };
  const visit = (record: JsonRecord, key: string) => {
    pending.push({
      value: record[key],
      write: (next) => {
        record[key] = next;
      },
    });
  };
  // JSON request bodies are acyclic, but their nesting can exceed the JS call stack.
  // Queue only semantic content edges; opaque fields such as media and IDs stay shared.
  while (pending.length > 0) {
    const item = pending.pop()!;
    if (typeof item.value === "string") {
      item.write(mask(item.value));
    } else if (Array.isArray(item.value)) {
      const next = item.value.slice();
      item.write(next);
      for (let index = next.length - 1; index >= 0; index--) {
        pending.push({
          value: next[index],
          write: (child) => {
            next[index] = child;
          },
        });
      }
    } else if (isPlainJsonRecord(item.value)) {
      if (isOpaqueReasoningContent(item.value)) continue;
      const record: JsonRecord = { ...item.value };
      item.write(record);
      if ("content" in record) visit(record, "content");
      maskRequestFields(record, mask, visit);
    }
  }
  return { modified, value: modified ? nextValue : value };
}

// Signed thinking and redacted blocks are provider-authentic replay state.
function isOpaqueReasoningContent(record: JsonRecord): boolean {
  return (
    record.type === "redacted_thinking" ||
    record.type === "reasoning.encrypted" ||
    ((record.type === "thinking" ||
      (typeof record.type === "string" && record.type.startsWith("reasoning."))) &&
      Boolean(record.signature))
  );
}

function maskReasoningFields(
  record: JsonRecord,
  mask: (text: string) => string,
  visit: (record: JsonRecord, key: string) => void
): void {
  if (record.role === "assistant") {
    for (const key of ["reasoning_content", "reasoning", "reasoning_text", "thinking", "thought"]) {
      if (typeof record[key] === "string") record[key] = mask(record[key]);
    }
    if (Array.isArray(record.reasoning_details)) visit(record, "reasoning_details");
  }
  if (record.type === "thinking" && typeof record.thinking === "string") {
    record.thinking = mask(record.thinking);
  }
  if (record.type === "reasoning" && "summary" in record) visit(record, "summary");
}

function maskRequestFields(
  record: JsonRecord,
  mask: (text: string) => string,
  visit: (record: JsonRecord, key: string) => void
): void {
  if (typeof record.text === "string") record.text = mask(record.text);
  if (
    (record.type === "refusal" || record.role === "assistant") &&
    typeof record.refusal === "string"
  ) {
    record.refusal = mask(record.refusal);
  }
  maskReasoningFields(record, mask, visit);
  maskResponsesToolFields(record, mask, visit);
  maskChatToolCalls(record, mask);
}

/** Responses and Anthropic tool items: call arguments, tool input and tool output. */
function maskResponsesToolFields(
  record: JsonRecord,
  mask: (text: string) => string,
  visit: (record: JsonRecord, key: string) => void
): void {
  if (record.type === "function_call") {
    record.arguments = maskToolArguments(record.arguments, mask);
  } else if (record.type === "custom_tool_call" || record.type === "tool_use") {
    record.input = maskToolValue(record.input, mask);
  } else if (record.type === "function_call_output" || record.type === "custom_tool_call_output") {
    if (
      record.type === "custom_tool_call_output" &&
      isPlainJsonRecord(record.output) &&
      typeof record.output.output === "string"
    ) {
      // The Responses translator unwraps this field into model-visible tool text.
      record.output = { ...record.output, output: mask(record.output.output) };
    } else {
      // This branch is the one that still needs visiting: the special case above
      // already masked its object and must not be masked twice.
      visit(record, "output");
    }
  }
}

/** Chat Completions tool calls, and the legacy single function_call. */
function maskChatToolCalls(record: JsonRecord, mask: (text: string) => string): void {
  if (Array.isArray(record.tool_calls)) {
    record.tool_calls = record.tool_calls.map((entry) => {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return entry;
      const call: JsonRecord = { ...entry };
      if (call.function && typeof call.function === "object" && !Array.isArray(call.function)) {
        const fn: JsonRecord = { ...call.function };
        fn.arguments = maskToolArguments(fn.arguments, mask);
        call.function = fn;
      }
      return call;
    });
  }
  if (
    record.function_call &&
    typeof record.function_call === "object" &&
    !Array.isArray(record.function_call)
  ) {
    const fn: JsonRecord = { ...record.function_call };
    fn.arguments = maskToolArguments(fn.arguments, mask);
    record.function_call = fn;
  }
}

const REQUEST_TEXT_FIELDS = ["system", "instructions", "messages", "input", "prompt"];

/** How the mask reads one of those fields, or null when it leaves the value as it came. */
function requestFieldReader(key: string, value: unknown): "text" | "content" | null {
  if (typeof value === "string") return key === "messages" ? null : "text";
  if (Array.isArray(value)) return key === "instructions" ? null : "content";
  return key === "input" && isPlainJsonRecord(value) ? "content" : null;
}

function cloneAndMaskRequestPayload(payload: unknown, tokenize?: Tokenize, recordStats = true) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { detections: [] as PiiDetection[], modified: false, payload };
  }

  // The flag is resolved once per payload rather than once per string leaf: a
  // large agentic body carries thousands of leaves, and every resolution walked
  // the DB override chain. The top level is copied shallowly and every branch
  // below rebuilds the containers it touches, so the caller's body is never
  // mutated without paying for a JSON round trip of the whole request up front.
  const redact = isRequestPiiMaskingEnabled();
  // Masking off (the default) changes nothing, so do not scan: a scan only fed a debug count.
  if (!redact) return { detections: [] as PiiDetection[], modified: false, payload };
  const clonedPayload: JsonRecord = { ...(payload as JsonRecord) };
  const detections: PiiDetection[] = [];
  let modified = false;

  const sanitizeText = (text: string) => {
    const result = sanitizeStringValue(text, redact, tokenize);
    detections.push(...result.detections);
    modified ||= result.modified;
    return result.text;
  };
  const sanitizeContent = (value: unknown) => {
    const result = applyToContentValue(value, detections, redact, tokenize);
    modified ||= result.modified;
    return result.value;
  };

  for (const key of REQUEST_TEXT_FIELDS) {
    const value = clonedPayload[key];
    const reader = requestFieldReader(key, value);
    if (reader === "text") clonedPayload[key] = sanitizeText(value as string);
    else if (reader === "content") clonedPayload[key] = sanitizeContent(value);
  }

  if (recordStats) recordPiiDetections("request", detections);

  return {
    detections,
    modified,
    payload: modified ? clonedPayload : payload,
  };
}

/** True when the request may hold text in a shape the mask does not read, like `messages: "hi"`. */
function hasUnreadText(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return typeof payload === "string";
  if (Array.isArray(payload)) return true;
  return REQUEST_TEXT_FIELDS.some((key) => {
    const value = (payload as JsonRecord)[key];
    const mayHoldText = typeof value === "string" || (value !== null && typeof value === "object");
    return mayHoldText && !requestFieldReader(key, value);
  });
}

/**
 * The same mask for the copy a log keeps, or null when the mask is on and cannot read the request.
 * Its findings do not count in the statistics again.
 */
export function maskRequestPiiForLog(payload: unknown): unknown {
  if (isRequestPiiMaskingEnabled() && hasUnreadText(payload)) return null;
  return cloneAndMaskRequestPayload(payload, undefined, false).payload;
}

function maskResponsesOutput(response: JsonRecord) {
  let modified = false;

  if (typeof response.output_text === "string") {
    const result = sanitizePII(response.output_text, false, { recordStats: true });
    if (result.redacted) {
      response.output_text = result.text;
      modified = true;
    }
  }

  if (Array.isArray(response.output)) {
    response.output = response.output.map((item) => {
      if (!item || typeof item !== "object") return item;
      const nextItem = { ...(item as JsonRecord) };
      if (Array.isArray(nextItem.content)) {
        nextItem.content = nextItem.content.map((part) => {
          if (!part || typeof part !== "object") return part;
          const nextPart = { ...(part as JsonRecord) };
          if (typeof nextPart.text === "string") {
            const result = sanitizePII(nextPart.text, false, { recordStats: true });
            if (result.redacted) {
              nextPart.text = result.text;
              modified = true;
            }
          }
          return nextPart;
        });
      }
      return nextItem;
    });
  }

  return modified;
}

/**
 * Mask the request, minting reversible tokens when the request runs under the vault scope
 * (`context.tokenVault`, set by handleChat only). The minter is passed explicitly, so other
 * processPII callers such as the prompt-injection sanitizer never mint. Fail-closed: if the
 * vault path throws, the request is masked again with irreversible placeholders here, because
 * the registry fails open and would forward the original body to the provider.
 */
function maskWithOptionalVault(payload: unknown, context: GuardrailContext | undefined) {
  const minter = context?.tokenVault;
  if (!minter || typeof minter.tokenize !== "function") return cloneAndMaskRequestPayload(payload);
  const tokenize: Tokenize = (type, value) => minter.tokenize(type, value);
  try {
    return cloneAndMaskRequestPayload(payload, tokenize);
  } catch (error) {
    context?.log?.warn?.("GUARDRAIL", "pii-masker vault minting failed; using placeholders", {
      error: error instanceof Error ? error.name : "unknown",
    });
    return cloneAndMaskRequestPayload(payload);
  }
}

export class PIIMaskerGuardrail extends BaseGuardrail {
  constructor(options: { enabled?: boolean; priority?: number } = {}) {
    super("pii-masker", {
      enabled: options.enabled,
      priority: options.priority ?? 10,
    });
  }

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult<unknown>> {
    const result = maskWithOptionalVault(payload, context);
    if (!result.modified) {
      return {
        block: false,
        meta: result.detections.length > 0 ? { detections: result.detections.length } : null,
      };
    }

    return {
      block: false,
      meta: { detections: result.detections.length, redacted: true },
      modifiedPayload: result.payload,
    };
  }

  async postCall(response: unknown, _context: GuardrailContext): Promise<GuardrailResult<unknown>> {
    try {
      return this.maskResponse(response);
    } catch (error) {
      // The registry lets a response through when a guardrail throws.
      if (!isPiiBlockedResponse(error)) throw error;
      return { block: true, message: "Response blocked by the personal data filter" };
    }
  }

  private maskResponse(response: unknown): GuardrailResult<unknown> {
    if (!response || typeof response !== "object" || Array.isArray(response)) {
      return { block: false };
    }
    // Sanitization off (the default) is a no-op below; skip the clone and two stringifies.
    if (!isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION")) return { block: false };

    const clonedResponse = JSON.parse(JSON.stringify(response)) as JsonRecord;
    const before = JSON.stringify(clonedResponse);
    const sanitized = sanitizePIIResponse(clonedResponse) as JsonRecord;
    const modifiedResponsesShape = maskResponsesOutput(sanitized);
    const after = JSON.stringify(sanitized);
    const modified = before !== after || modifiedResponsesShape;

    if (!modified) return { block: false };

    return {
      block: false,
      meta: { redacted: true },
      modifiedResponse: sanitized,
    };
  }
}
