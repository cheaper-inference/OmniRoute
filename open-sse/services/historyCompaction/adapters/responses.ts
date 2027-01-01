import { isNonEmptyString, isRecord } from "../guards.ts";
import {
  baseFacts,
  classifyBlocksContent,
  invalidFactsWithBoundary,
  hasUnknownKeys,
  hasValidOwnId,
  type ItemFacts,
} from "./types.ts";

type TypedItemHandler = (item: Record<string, unknown>) => ItemFacts;

const MESSAGE_ROLES = new Set(["system", "developer", "user", "assistant"]);
const TEXT_PART_TYPES = new Set(["input_text", "output_text", "text"]);
const OUTPUT_TEXT_KEYS = new Set(["type", "text", "annotations", "logprobs"]);
const INPUT_TEXT_KEYS = new Set(["type", "text", "prompt_cache_breakpoint"]);
const PLAIN_TEXT_KEYS = new Set(["type", "text"]);
const RESPONSES_TEXT_KEYS_BY_TYPE: Readonly<Record<string, ReadonlySet<string>>> = {
  input_text: INPUT_TEXT_KEYS,
  output_text: OUTPUT_TEXT_KEYS,
  text: PLAIN_TEXT_KEYS,
};
const SUMMARY_TYPES = new Set(["summary_text"]);
const REASONING_TEXT_TYPES = new Set(["reasoning_text"]);
const MESSAGE_KEYS = new Set(["type", "role", "content", "id", "status", "phase"]);
const REASONING_KEYS = new Set(["type", "id", "summary", "content", "encrypted_content", "status"]);
const ITEM_REF_KEYS = new Set(["type", "id"]);
const NATIVE_KEYS = new Set(["type", "id", "encrypted_content"]);
const CONFIG_UPDATE_KEYS = new Set(["type", "id", "reasoning", "text"]);
const ADDITIONAL_TOOLS_KEYS = new Set(["type", "id", "tools"]);
const CALL_KEYS = new Set(["type", "id", "call_id", "name", "arguments", "status", "namespace"]);
const OUTPUT_KEYS = new Set(["type", "id", "call_id", "output", "status", "namespace"]);

function withOwnId(facts: ItemFacts, item: Record<string, unknown>): ItemFacts {
  if (isNonEmptyString(item.id)) facts.ownItemIds = [item.id];
  return facts;
}

function inspectMessage(item: Record<string, unknown>): ItemFacts {
  if (typeof item.role !== "string" || !hasValidOwnId(item)) return baseFacts(false);
  const scan = classifyBlocksContent(
    item.content,
    TEXT_PART_TYPES,
    OUTPUT_TEXT_KEYS,
    RESPONSES_TEXT_KEYS_BY_TYPE
  );
  if (scan.localError) return baseFacts(false);

  const facts = baseFacts();
  facts.isSystem = item.role === "system" || item.role === "developer";
  facts.isAssistant = item.role === "assistant";
  facts.isRealUser = item.role === "user";
  facts.hasUserRole = item.role === "user";
  facts.hasUnknownKind =
    !MESSAGE_ROLES.has(item.role) || scan.unknownKind || hasUnknownKeys(item, MESSAGE_KEYS);
  return withOwnId(facts, item);
}

function inspectFunctionCall(item: Record<string, unknown>): ItemFacts {
  if (!isNonEmptyString(item.call_id) || typeof item.name !== "string" || !hasValidOwnId(item)) {
    return baseFacts(false);
  }
  if (item.arguments !== undefined && typeof item.arguments !== "string") return baseFacts(false);
  const facts = baseFacts();
  facts.boundary = "call";
  facts.ops = [{ kind: "call", id: item.call_id, name: item.name }];
  if (hasUnknownKeys(item, CALL_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
}

function inspectFunctionCallOutput(item: Record<string, unknown>): ItemFacts {
  if (!isNonEmptyString(item.call_id) || !hasValidOwnId(item)) return baseFacts(false);
  const scan = classifyBlocksContent(
    item.output,
    TEXT_PART_TYPES,
    OUTPUT_TEXT_KEYS,
    RESPONSES_TEXT_KEYS_BY_TYPE
  );
  if (scan.localError) return baseFacts(false);

  const facts = baseFacts();
  facts.boundary = "result";
  facts.ops = [{ kind: "result", id: item.call_id }];
  if (scan.unknownKind || hasUnknownKeys(item, OUTPUT_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
}

function inspectItemReference(item: Record<string, unknown>): ItemFacts {
  if (!isNonEmptyString(item.id)) return baseFacts(false);
  const facts = baseFacts();
  facts.isItemReference = true;
  facts.itemReferenceId = item.id;
  if (hasUnknownKeys(item, ITEM_REF_KEYS)) facts.hasUnknownKind = true;
  return facts;
}

function inspectReasoningArray(
  value: unknown,
  types: ReadonlySet<string>,
  facts: ItemFacts
): boolean {
  if (value === undefined) return true;
  if (!Array.isArray(value)) return false;
  const scan = classifyBlocksContent(value, types, PLAIN_TEXT_KEYS);
  if (scan.localError) return false;
  if (scan.unknownKind) facts.hasUnknownKind = true;
  return true;
}

function inspectReasoning(item: Record<string, unknown>): ItemFacts {
  if (!hasValidOwnId(item)) return baseFacts(false);
  if (
    item.encrypted_content !== undefined &&
    item.encrypted_content !== null &&
    typeof item.encrypted_content !== "string"
  ) {
    return baseFacts(false);
  }
  const facts = baseFacts();
  facts.boundary = "reasoning";
  if (!inspectReasoningArray(item.summary, SUMMARY_TYPES, facts)) return baseFacts(false);
  if (!inspectReasoningArray(item.content, REASONING_TEXT_TYPES, facts)) return baseFacts(false);
  if (hasUnknownKeys(item, REASONING_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
}

const nativeCompactionFacts: TypedItemHandler = (item) => {
  if (item.encrypted_content !== undefined && typeof item.encrypted_content !== "string") {
    return baseFacts(false);
  }
  const facts = baseFacts();
  facts.hasNativeCompaction = true;
  if (!hasValidOwnId(item)) return baseFacts(false);
  if (hasUnknownKeys(item, NATIVE_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
};

const configUpdateFacts: TypedItemHandler = (item) => {
  if (!hasValidOwnId(item)) return baseFacts(false);
  const facts = baseFacts();
  facts.isConfigUpdate = true;
  if (hasUnknownKeys(item, CONFIG_UPDATE_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
};

const additionalToolsFacts: TypedItemHandler = (item) => {
  if (!hasValidOwnId(item)) return baseFacts(false);
  const facts = baseFacts();
  facts.isAdditionalTools = true;
  if (hasUnknownKeys(item, ADDITIONAL_TOOLS_KEYS)) facts.hasUnknownKind = true;
  return withOwnId(facts, item);
};

const compactionTriggerFacts: TypedItemHandler = (item) => {
  if (!hasValidOwnId(item)) return baseFacts(false);
  const facts = baseFacts();
  facts.isCompactionTrigger = true;
  return facts;
};

const HANDLERS = new Map<string, TypedItemHandler>([
  ["message", inspectMessage],
  ["function_call", inspectFunctionCall],
  ["function_call_output", inspectFunctionCallOutput],
  ["item_reference", inspectItemReference],
  ["reasoning", inspectReasoning],
  ["compaction", nativeCompactionFacts],
  ["compaction_summary", nativeCompactionFacts],
  ["context_compaction", nativeCompactionFacts],
  ["configuration_update", configUpdateFacts],
  ["additional_tools", additionalToolsFacts],
  ["compaction_trigger", compactionTriggerFacts],
]);

function unknownTypedItem(item: Record<string, unknown>): ItemFacts {
  if (!hasValidOwnId(item)) return baseFacts(false);
  const facts = baseFacts();
  facts.hasUnknownKind = true;
  return withOwnId(facts, item);
}

function inspectTypedItem(type: string, item: Record<string, unknown>): ItemFacts {
  const handler = HANDLERS.get(type);
  return handler ? handler(item) : unknownTypedItem(item);
}

function inspectResponsesLocal(item: unknown): ItemFacts {
  if (!isRecord(item)) return baseFacts(false);
  if ("type" in item && typeof item.type !== "string") return baseFacts(false);
  if (typeof item.type === "string") return inspectTypedItem(item.type, item);
  if (typeof item.role === "string") return inspectMessage(item);
  return baseFacts(false);
}

function responsesFailureFacts(item: unknown): ItemFacts {
  if (!isRecord(item)) return baseFacts(false);
  const isUser = item.role === "user";
  if (item.type === "function_call") return invalidFactsWithBoundary("call", isUser);
  if (item.type === "function_call_output") return invalidFactsWithBoundary("result", isUser);
  if (item.type === "reasoning") return invalidFactsWithBoundary("reasoning", isUser);
  return invalidFactsWithBoundary("message", isUser);
}

export const inspectResponsesItem: (item: unknown) => ItemFacts = (item) => {
  const facts = inspectResponsesLocal(item);
  return facts.validShape ? facts : responsesFailureFacts(item);
};
