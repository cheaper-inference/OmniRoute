import { isNonEmptyString, isRecord } from "../guards.ts";
import {
  baseFacts,
  classifyBlocksContent,
  invalidFactsWithBoundary,
  hasUnknownKeys,
  hasValidOwnId,
  type ItemFacts,
} from "./types.ts";

const CHAT_ROLES = new Set(["system", "developer", "user", "assistant", "tool"]);
const CHAT_ITEM_KEYS = new Set([
  "role",
  "content",
  "name",
  "tool_calls",
  "tool_call_id",
  "refusal",
  "reasoning_content",
]);
const TOOL_CALL_KEYS = new Set(["id", "type", "function"]);
const FUNCTION_KEYS = new Set(["name", "arguments"]);
const TEXT_TYPES = new Set(["text"]);
const TEXT_KEYS = new Set(["type", "text"]);

function readFunctionMember(fn: unknown): { unknownKind: boolean; valid: boolean } {
  if (fn === undefined) return { unknownKind: false, valid: true };
  if (!isRecord(fn)) return { unknownKind: false, valid: false };
  if (fn.arguments !== undefined && typeof fn.arguments !== "string") {
    return { unknownKind: false, valid: false };
  }
  if (fn.name !== undefined && typeof fn.name !== "string") {
    return { unknownKind: false, valid: false };
  }
  return { unknownKind: hasUnknownKeys(fn, FUNCTION_KEYS), valid: true };
}

function readToolCalls(raw: unknown): {
  ops: ItemFacts["ops"];
  unknownKind: boolean;
  valid: boolean;
} {
  if (!Array.isArray(raw) || raw.length === 0) return { ops: [], unknownKind: false, valid: false };
  const ops: ItemFacts["ops"] = [];
  let unknownKind = false;
  for (const call of raw) {
    if (!isRecord(call) || !isNonEmptyString(call.id)) {
      return { ops: [], unknownKind: false, valid: false };
    }
    const fn = readFunctionMember(call.function);
    if (!fn.valid) return { ops: [], unknownKind: false, valid: false };
    if (hasUnknownKeys(call, TOOL_CALL_KEYS) || fn.unknownKind) unknownKind = true;
    ops.push({ kind: "call", id: call.id });
  }
  return { ops, unknownKind, valid: true };
}

function applyBodyContent(item: Record<string, unknown>, facts: ItemFacts): boolean {
  if (hasUnknownKeys(item, CHAT_ITEM_KEYS)) facts.hasUnknownKind = true;
  const scan = classifyBlocksContent(item.content, TEXT_TYPES, TEXT_KEYS);
  if (scan.localError) return false;
  if (scan.unknownKind) facts.hasUnknownKind = true;
  return true;
}

function inspectToolMessage(item: Record<string, unknown>): ItemFacts {
  const facts = baseFacts();
  if (!isNonEmptyString(item.tool_call_id) || !applyBodyContent(item, facts)) {
    return baseFacts(false);
  }
  facts.ops = [{ kind: "result", id: item.tool_call_id }];
  facts.boundary = "result";
  return facts;
}

function inspectAssistantMessage(item: Record<string, unknown>): ItemFacts {
  const facts = baseFacts();
  facts.isAssistant = true;
  const hasToolCalls = item.tool_calls !== undefined;
  if (!hasToolCalls) {
    if (!applyBodyContent(item, facts)) return baseFacts(false);
    return facts;
  }
  if (hasUnknownKeys(item, CHAT_ITEM_KEYS)) facts.hasUnknownKind = true;
  if (item.content !== undefined && item.content !== null) {
    const scan = classifyBlocksContent(item.content, TEXT_TYPES, TEXT_KEYS);
    if (scan.localError) return baseFacts(false);
    if (scan.unknownKind) facts.hasUnknownKind = true;
  }
  const parsed = readToolCalls(item.tool_calls);
  if (!parsed.valid) return baseFacts(false);
  facts.hasUnknownKind = facts.hasUnknownKind || parsed.unknownKind;
  facts.ops = parsed.ops;
  facts.boundary = "call";
  return facts;
}

function inspectPlainRoleMessage(item: Record<string, unknown>): ItemFacts {
  const role = item.role as string;
  const facts = baseFacts();
  facts.isSystem = role === "system" || role === "developer";
  facts.isRealUser = role === "user";
  facts.hasUserRole = role === "user";
  if (!CHAT_ROLES.has(role)) facts.hasUnknownKind = true;
  if (!applyBodyContent(item, facts)) return baseFacts(false);
  return facts;
}

function inspectChatItemLocal(item: unknown): ItemFacts {
  if (!isRecord(item) || typeof item.role !== "string" || !hasValidOwnId(item)) {
    return baseFacts(false);
  }
  const role = item.role;
  if (item.tool_calls !== undefined && role !== "assistant") return baseFacts(false);
  if (item.tool_call_id !== undefined && role !== "tool") return baseFacts(false);
  if (role === "tool") return inspectToolMessage(item);
  if (role === "assistant") return inspectAssistantMessage(item);
  return inspectPlainRoleMessage(item);
}

function chatFailureBoundary(item: Record<string, unknown>): "call" | "result" | "message" {
  if (item.role === "tool") return "result";
  if (item.role === "assistant" && item.tool_calls !== undefined) return "call";
  return "message";
}

export const inspectChatItem: (item: unknown) => ItemFacts = (item) => {
  const facts = inspectChatItemLocal(item);
  if (facts.validShape || !isRecord(item)) return facts;
  return invalidFactsWithBoundary(chatFailureBoundary(item), item.role === "user");
};
