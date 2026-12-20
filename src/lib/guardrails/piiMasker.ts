import { BaseGuardrail, type GuardrailContext, type GuardrailResult } from "./base";
import { processPII } from "@/shared/utils/inputSanitizer";
import { sanitizePII, sanitizePIIResponse } from "@/lib/piiSanitizer";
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

type MaskText = (text: string) => string;

function isJsonRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** Mask the string values of a structured tool value; keys and other values stay as they are. */
function maskToolValue(value: unknown, mask: MaskText): unknown {
  if (typeof value === "string") return mask(value);
  if (!value || typeof value !== "object") return value;
  let changed = false;
  const entries = Object.entries(value as JsonRecord).map(([key, entry]) => {
    const masked = maskToolValue(entry, mask);
    changed ||= masked !== entry;
    return [key, masked] as const;
  });
  if (!changed) return value;
  if (Array.isArray(value)) return entries.map(([, entry]) => entry);
  const next: JsonRecord = {};
  // defineProperty, so a "__proto__" key stays a plain key of the copy.
  for (const [key, entry] of entries) {
    Object.defineProperty(next, key, {
      value: entry,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }
  return next;
}

const JSON_STRING_TOKEN = /"(?:[^"\\]|\\.)*"/g;

/**
 * Tool-call arguments are JSON inside a string. Only its string values are masked, and each one
 * is spliced back in place, so keys, numbers and whitespace stay byte for byte. Arguments that
 * are not valid JSON are masked as plain text.
 */
function maskToolArguments(value: unknown, mask: MaskText): unknown {
  if (typeof value !== "string") return maskToolValue(value, mask);
  try {
    JSON.parse(value);
  } catch {
    return mask(value);
  }
  return value.replace(JSON_STRING_TOKEN, (token: string, offset: number) => {
    let next = offset + token.length;
    while (
      value[next] === " " ||
      value[next] === "\t" ||
      value[next] === "\n" ||
      value[next] === "\r"
    ) {
      next++;
    }
    if (value[next] === ":") return token;
    const decoded = JSON.parse(token) as string;
    const masked = mask(decoded);
    return masked === decoded ? token : JSON.stringify(masked);
  });
}

/**
 * Tool calls and tool outputs carry user data outside `content`: the Responses API input items
 * (function_call arguments, function_call_output output and their custom_tool_call forms) and
 * the Chat Completions assistant tool_calls, with the legacy function_call.
 */
function maskToolFields(
  record: JsonRecord,
  mask: MaskText,
  maskContent: (value: unknown) => unknown
) {
  if (record.type === "function_call") {
    record.arguments = maskToolArguments(record.arguments, mask);
  } else if (record.type === "custom_tool_call" && typeof record.input === "string") {
    record.input = mask(record.input);
  } else if (
    (record.type === "function_call_output" || record.type === "custom_tool_call_output") &&
    "output" in record
  ) {
    record.output =
      typeof record.output === "string" ? mask(record.output) : maskContent(record.output);
  }
  if (Array.isArray(record.tool_calls)) {
    record.tool_calls = record.tool_calls.map((call) => {
      if (!isJsonRecord(call) || !isJsonRecord(call.function)) return call;
      const args = maskToolArguments(call.function.arguments, mask);
      if (args === call.function.arguments) return call;
      return { ...call, function: { ...call.function, arguments: args } };
    });
  }
  if (isJsonRecord(record.function_call)) {
    const args = maskToolArguments(record.function_call.arguments, mask);
    if (args !== record.function_call.arguments) {
      record.function_call = { ...record.function_call, arguments: args };
    }
  }
}

function applyToContentValue(
  value: unknown,
  detections: PiiDetection[],
  redact: boolean,
  tokenize?: Tokenize
): { modified: boolean; value: unknown } {
  if (typeof value === "string") {
    const result = sanitizeStringValue(value, redact, tokenize);
    detections.push(...result.detections);
    return {
      modified: result.modified,
      value: result.text,
    };
  }

  if (Array.isArray(value)) {
    let modified = false;
    const nextValue = value.map((entry) => {
      if (typeof entry === "string") {
        const result = sanitizeStringValue(entry, redact, tokenize);
        detections.push(...result.detections);
        modified ||= result.modified;
        return result.text;
      }

      if (entry && typeof entry === "object") {
        const record = { ...(entry as JsonRecord) };
        if (typeof record.text === "string") {
          const result = sanitizeStringValue(record.text, redact, tokenize);
          detections.push(...result.detections);
          modified ||= result.modified;
          record.text = result.text;
        }
        // An Anthropic tool_use block carries the call's arguments as an object in `input`.
        if (record.type === "tool_use" && "input" in record) {
          record.input = maskToolValue(record.input, (text) => {
            const result = sanitizeStringValue(text, redact, tokenize);
            detections.push(...result.detections);
            modified ||= result.modified;
            return result.text;
          });
        }
        // Recurse rather than only masking a string `content`. A tool_result
        // block carries its payload as an array of parts, which is what every
        // agentic client sends back, and the string-only test walked straight
        // past it: the outer text block was redacted while the tool output next
        // to it reached the provider intact. This is the same call
        // sanitizeMessageLikeList already makes one level up, so the two agree
        // on how deep masking goes. The payload was parsed from the request
        // body, so it is acyclic and the recursion is bounded by its nesting.
        if ("content" in record) {
          const result = applyToContentValue(record.content, detections, redact, tokenize);
          modified ||= result.modified;
          record.content = result.value;
        }
        return record;
      }

      return entry;
    });
    return { modified, value: nextValue };
  }

  return { modified: false, value };
}

function cloneAndMaskRequestPayload(payload: unknown, tokenize?: Tokenize) {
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

  const maskText = (text: string) => {
    const result = sanitizeStringValue(text, redact, tokenize);
    detections.push(...result.detections);
    modified ||= result.modified;
    return result.text;
  };
  const maskContent = (value: unknown) => {
    const result = applyToContentValue(value, detections, redact, tokenize);
    modified ||= result.modified;
    return result.value;
  };

  const sanitizeMessageLikeList = (list: unknown) => {
    if (!Array.isArray(list)) return list;
    return list.map((entry) => {
      // Responses API can pass plain strings in input[]
      if (typeof entry === "string") return maskText(entry);
      if (!entry || typeof entry !== "object") return entry;
      const record = { ...(entry as JsonRecord) };
      if ("content" in record) record.content = maskContent(record.content);
      if (typeof record.text === "string") record.text = maskText(record.text);
      maskToolFields(record, maskText, maskContent);
      return record;
    });
  };

  // The Responses API carries the system prompt in `instructions`.
  if (typeof clonedPayload.instructions === "string") {
    clonedPayload.instructions = maskText(clonedPayload.instructions);
  }
  for (const key of ["system", "messages", "input", "prompt"]) {
    const value = clonedPayload[key];
    if (Array.isArray(value)) clonedPayload[key] = sanitizeMessageLikeList(value);
    else if (typeof value === "string" && key !== "messages") clonedPayload[key] = maskText(value);
  }

  if (redact) recordPiiDetections("request", detections);

  return {
    detections,
    modified,
    payload: modified ? clonedPayload : payload,
  };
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
