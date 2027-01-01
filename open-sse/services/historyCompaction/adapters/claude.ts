import { isNonEmptyString, isRecord } from "../guards.ts";
import {
  baseFacts,
  boundaryForKinds,
  classifyBlocksContent,
  invalidFactsWithBoundary,
  hasUnknownKeys,
  setBoundaryFromOps,
  type ItemFacts,
} from "./types.ts";

const CLAUDE_ITEM_KEYS = new Set(["role", "content"]);
const TEXT_TYPES = new Set(["text"]);
const TEXT_KEYS = new Set(["type", "text", "cache_control", "citations"]);
const TOOL_USE_KEYS = new Set(["type", "id", "name", "input", "cache_control"]);
const TOOL_RESULT_KEYS = new Set([
  "type",
  "tool_use_id",
  "content",
  "is_error",
  "cache_control",
  "toolset_name",
]);
const THINKING_KEYS = new Set(["type", "thinking", "signature", "cache_control"]);
const REDACTED_KEYS = new Set(["type", "data"]);

function inspectToolUseBlock(
  block: Record<string, unknown>,
  role: string,
  facts: ItemFacts
): boolean {
  if (role !== "assistant" || !isNonEmptyString(block.id) || typeof block.name !== "string") {
    return false;
  }
  if (hasUnknownKeys(block, TOOL_USE_KEYS)) facts.hasUnknownKind = true;
  facts.ops.push({ kind: "call", id: block.id, name: block.name });
  return true;
}

function inspectToolResultBlock(
  block: Record<string, unknown>,
  role: string,
  facts: ItemFacts
): boolean {
  if (role !== "user" || !isNonEmptyString(block.tool_use_id)) return false;
  if (block.is_error !== undefined && typeof block.is_error !== "boolean") return false;
  if (block.content !== undefined) {
    const inner = classifyBlocksContent(block.content, TEXT_TYPES, TEXT_KEYS);
    if (inner.localError) return false;
    if (inner.unknownKind) facts.hasUnknownKind = true;
  }
  if (hasUnknownKeys(block, TOOL_RESULT_KEYS)) facts.hasUnknownKind = true;
  facts.ops.push({ kind: "result", id: block.tool_use_id });
  return true;
}

function inspectThinkingBlock(block: Record<string, unknown>, facts: ItemFacts): boolean {
  if (block.thinking !== undefined && typeof block.thinking !== "string") return false;
  if (block.signature !== undefined && typeof block.signature !== "string") return false;
  if (hasUnknownKeys(block, THINKING_KEYS)) facts.hasUnknownKind = true;
  return true;
}

const BLOCK_HANDLERS = new Map<
  string,
  (block: Record<string, unknown>, role: string, facts: ItemFacts) => boolean
>([
  [
    "text",
    (block, _role, facts) => {
      if (typeof block.text !== "string") return false;
      if (hasUnknownKeys(block, TEXT_KEYS)) facts.hasUnknownKind = true;
      return true;
    },
  ],
  ["tool_use", inspectToolUseBlock],
  ["tool_result", inspectToolResultBlock],
  ["thinking", (block, _role, facts) => inspectThinkingBlock(block, facts)],
  [
    "redacted_thinking",
    (block, _role, facts) => {
      if (block.data !== undefined && typeof block.data !== "string") return false;
      if (hasUnknownKeys(block, REDACTED_KEYS)) facts.hasUnknownKind = true;
      return true;
    },
  ],
]);

function inspectBlock(block: Record<string, unknown>, role: string, facts: ItemFacts): boolean {
  if (typeof block.type !== "string") return false;
  const handler = BLOCK_HANDLERS.get(block.type);
  if (!handler) {
    facts.hasUnknownKind = true;
    return true;
  }
  return handler(block, role, facts);
}

function inspectClaudeItemLocal(item: unknown): ItemFacts {
  if (!isRecord(item) || typeof item.role !== "string") return baseFacts(false);
  const blocks =
    typeof item.content === "string"
      ? [{ type: "text", text: item.content }]
      : Array.isArray(item.content)
        ? item.content
        : null;
  if (!blocks) return baseFacts(false);

  const facts = baseFacts();
  const isUser = item.role === "user";
  if (!isUser && item.role !== "assistant") facts.hasUnknownKind = true;
  if (hasUnknownKeys(item, CLAUDE_ITEM_KEYS)) facts.hasUnknownKind = true;
  facts.hasUserRole = isUser;
  const hasText =
    typeof item.content === "string" || blocks.some((b) => isRecord(b) && b.type === "text");
  facts.isRealUser = isUser && hasText;

  for (const block of blocks) {
    if (!isRecord(block) || !inspectBlock(block, item.role, facts)) return baseFacts(false);
  }
  setBoundaryFromOps(facts);
  return facts;
}

function claudeFailureFacts(item: unknown): ItemFacts {
  if (!isRecord(item)) return baseFacts(false);
  const isUser = item.role === "user";
  const list = Array.isArray(item.content) ? item.content : [];
  const hasResult = list.some((b) => isRecord(b) && b.type === "tool_result");
  const hasCall = list.some((b) => isRecord(b) && b.type === "tool_use");
  return invalidFactsWithBoundary(boundaryForKinds(hasCall, hasResult), isUser);
}

export const inspectClaudeItem: (item: unknown) => ItemFacts = (item) => {
  const facts = inspectClaudeItemLocal(item);
  return facts.validShape ? facts : claudeFailureFacts(item);
};
