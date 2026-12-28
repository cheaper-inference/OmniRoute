import { BaseGuardrail, type GuardrailContext, type GuardrailResult } from "./base";
import { isPlainJsonRecord, maskToolArguments, maskToolValue } from "./piiRequestValues";
import { compileHardwareRules, type HardwareMask, type HardwareRules } from "./hardwarePrivacy";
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

export function reversibleVaultPiiTokenize(
  vault:
    | { tokenize(type: string, value: string): string | null; readonly piiReversible?: boolean }
    | null
    | undefined
): Tokenize | undefined {
  if (!vault || typeof vault.tokenize !== "function" || vault.piiReversible === false) {
    return undefined;
  }
  return (type, value) => vault.tokenize(type, value);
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

type PendingContentItem = { value: unknown; write: (next: unknown) => void };

function pushArrayItems(pending: PendingContentItem[], items: unknown[], reverse: boolean) {
  for (let i = items.length - 1; i >= 0; i--) {
    const index = reverse ? items.length - 1 - i : i;
    pending.push({
      value: items[index],
      write: (child) => {
        items[index] = child;
      },
    });
  }
}

function pushRecordItem(
  item: PendingContentItem,
  value: JsonRecord,
  visit: (record: JsonRecord, key: string) => void,
  mask: (text: string) => string
) {
  const record: JsonRecord = { ...value };
  item.write(record);
  if ("content" in record) visit(record, "content");
  maskRequestFields(record, mask, visit);
}

function applyToContentValue(
  value: unknown,
  transform: (text: string) => string,
  newestFirst: boolean
): { modified: boolean; value: unknown } {
  let modified = false;
  let nextValue = value;
  const pending: PendingContentItem[] = [
    {
      value,
      write: (next) => {
        nextValue = next;
      },
    },
  ];
  const mask = (text: string) => {
    const result = transform(text);
    modified ||= result !== text;
    return result;
  };
  const visit = (record: Record<string, unknown>, key: string) => {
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
      // Only the outer history array is chronological. Preserve block order within a turn.
      pushArrayItems(pending, next, newestFirst && item.value === value);
    } else if (isPlainJsonRecord(item.value) && !isOpaqueReasoningContent(item.value)) {
      pushRecordItem(item, item.value, visit, mask);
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

function shouldSanitizeContentValue(value: unknown, key: string, hardware: boolean) {
  return (
    (Array.isArray(value) && (hardware || key !== "instructions")) ||
    (key === "input" && isPlainJsonRecord(value))
  );
}

function maskPayloadFields(
  clonedPayload: JsonRecord,
  sanitizeText: (text: string) => string,
  sanitizeContent: (value: unknown) => unknown,
  hardware: boolean
) {
  const fields = hardware
    ? ["messages", "input", "prompt", "system", "instructions", "developer"]
    : ["system", "instructions", "messages", "input", "prompt"];
  for (const key of fields) {
    const value = clonedPayload[key];
    if (typeof value === "string" && key !== "messages") {
      clonedPayload[key] = sanitizeText(value);
    } else if (shouldSanitizeContentValue(value, key, hardware)) {
      clonedPayload[key] = sanitizeContent(value);
    }
  }
}

type SchemaSlot = { value: unknown; write: (next: unknown) => void };

function pushSchemaChildren(pending: SchemaSlot[], record: JsonRecord) {
  for (const key of Object.keys(record)) {
    const child = record[key];
    if (child !== null && typeof child === "object") {
      pending.push({
        value: child,
        write: (next) => {
          record[key] = next;
        },
      });
    }
  }
}

function maskSchemaStringProp(
  record: JsonRecord,
  key: string,
  sanitizeText: (text: string) => string
) {
  if (typeof record[key] !== "string") return false;
  const original = record[key] as string;
  const next = sanitizeText(original);
  if (next === original) return false;
  record[key] = next;
  return true;
}

function maskSchemaStringArray(value: unknown, sanitizeText: (text: string) => string) {
  if (!Array.isArray(value)) return { value, changed: false };
  let changed = false;
  const next = value.map((item) => {
    if (typeof item !== "string") return item;
    const masked = sanitizeText(item);
    if (masked !== item) changed = true;
    return masked;
  });
  return { value: changed ? next : value, changed };
}

function visitSchemaNode(
  item: SchemaSlot,
  pending: SchemaSlot[],
  sanitizeText: (text: string) => string
) {
  if (Array.isArray(item.value)) {
    const next = item.value.slice();
    item.write(next);
    pushArrayItems(pending, next, false);
    return false;
  }
  if (!isPlainJsonRecord(item.value)) return false;
  const record: JsonRecord = { ...item.value };
  item.write(record);
  let changed = maskSchemaStringProp(record, "description", sanitizeText);
  changed = maskSchemaStringProp(record, "title", sanitizeText) || changed;
  for (const listKey of ["enum", "examples"]) {
    const r = maskSchemaStringArray(record[listKey], sanitizeText);
    if (r.changed) {
      record[listKey] = r.value;
      changed = true;
    }
  }
  pushSchemaChildren(pending, record);
  return changed;
}

function maskSchemaDescriptions(value: unknown, sanitizeText: (text: string) => string) {
  let modified = false;
  let resultValue = value;
  const pending: SchemaSlot[] = [
    {
      value,
      write: (next) => {
        resultValue = next;
      },
    },
  ];
  while (pending.length > 0) {
    const item = pending.pop()!;
    if (visitSchemaNode(item, pending, sanitizeText)) modified = true;
  }
  return { value: modified ? resultValue : value, modified };
}

function maskSchemaField(def: JsonRecord, key: string, sanitizeText: (text: string) => string) {
  if (!(key in def)) return { present: false, value: undefined, changed: false };
  const r = maskSchemaDescriptions(def[key], sanitizeText);
  return { present: true, value: r.value, changed: r.modified };
}

function maskSingleTool(tool: unknown, sanitizeText: (text: string) => string): unknown {
  if (!isPlainJsonRecord(tool)) return tool;
  const nested = isPlainJsonRecord(tool.function);
  const def = (nested ? tool.function : tool) as JsonRecord;
  const patch: JsonRecord = {};
  if (typeof def.description === "string") {
    const nextDesc = sanitizeText(def.description);
    if (nextDesc !== def.description) patch.description = nextDesc;
  }
  for (const key of ["parameters", "input_schema"]) {
    const field = maskSchemaField(def, key, sanitizeText);
    if (field.present && field.changed) patch[key] = field.value;
  }
  if (Object.keys(patch).length === 0) return tool;
  const nextDef = { ...def, ...patch };
  return nested ? { ...tool, function: nextDef } : nextDef;
}

function maskToolDefinitions(clonedPayload: JsonRecord, sanitizeText: (text: string) => string) {
  for (const key of ["tools", "functions"]) {
    const tools = clonedPayload[key];
    if (!Array.isArray(tools)) continue;
    clonedPayload[key] = tools.map((tool) => maskSingleTool(tool, sanitizeText));
  }
}

export function cloneAndMaskRequestPayload(
  payload: unknown,
  tokenize?: Tokenize,
  hardware?: HardwareMask,
  wireOnly = false
) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { detections: [] as PiiDetection[], modified: false, payload };
  }
  const redact = isRequestPiiMaskingEnabled();
  // Masking off (the default) changes nothing, so do not scan: a scan only fed a debug count.
  if (!redact && !hardware) return { detections: [] as PiiDetection[], modified: false, payload };
  const clonedPayload: JsonRecord = { ...(payload as JsonRecord) };
  const detections: PiiDetection[] = [];
  let modified = false;

  const pii = (text: string) => {
    if (!redact) return text;
    const result = sanitizeStringValue(text, redact, tokenize);
    detections.push(...result.detections);
    return result.text;
  };
  const sanitizeText = (text: string) => {
    const next = hardware ? hardware(text, pii) : pii(text);
    modified ||= next !== text;
    return next;
  };
  const sanitizeContent = (value: unknown) => {
    const result = applyToContentValue(value, sanitizeText, Boolean(hardware));
    modified ||= result.modified;
    return result.value;
  };

  maskPayloadFields(clonedPayload, sanitizeText, sanitizeContent, Boolean(hardware));
  if (hardware) maskToolDefinitions(clonedPayload, sanitizeText);
  if (redact && !wireOnly) recordPiiDetections("request", detections);

  return {
    detections,
    modified,
    payload: modified ? clonedPayload : payload,
  };
}

function maskResponsesOutput(response: JsonRecord) {
  let modified = false;

  if (typeof response.output_text === "string") {
    const result = sanitizePII(response.output_text, { recordStats: true });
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
            const result = sanitizePII(nextPart.text, { recordStats: true });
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
  private readonly hardware?: ReturnType<typeof compileHardwareRules>;
  private readonly hardwarePreCall?: ReturnType<typeof compileHardwareRules>;

  constructor(options: { enabled?: boolean; priority?: number; hardware?: HardwareRules } = {}) {
    super("pii-masker", {
      enabled: options.enabled,
      priority: options.priority ?? 10,
    });
    if (options.hardware) {
      const budgetByVault = new WeakMap<object, { remaining: number }>();
      this.hardware = compileHardwareRules(options.hardware, { budgetByVault });
      this.hardwarePreCall = compileHardwareRules(options.hardware, {
        mode: "preCall",
        budgetByVault,
      });
    }
  }

  forHardwareRequest(context: GuardrailContext): HardwareMask {
    if (!this.hardware) throw new Error("Missing hardware policy");
    return this.hardware(context);
  }

  // Pre-dispatch pass replaces unsealable hit segments with request-scoped markers
  // (never raw text); target-aware restore happens in scope.protect for tier 0.
  forHardwarePreCall(context: GuardrailContext): HardwareMask {
    if (!this.hardwarePreCall) throw new Error("Missing hardware policy");
    return this.hardwarePreCall(context);
  }

  get requiresHardwareMasking(): boolean {
    return Boolean(this.hardware);
  }

  override getFailureMode(): "open" | "closed" {
    return this.hardware ? "closed" : "open";
  }

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult<unknown>> {
    const vault = context?.tokenVault;
    const result = this.hardware
      ? cloneAndMaskRequestPayload(
          payload,
          reversibleVaultPiiTokenize(vault),
          this.forHardwarePreCall(context)
        )
      : maskWithOptionalVault(payload, context);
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
