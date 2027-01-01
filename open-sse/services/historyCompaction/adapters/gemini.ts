import { isNonEmptyString, isRecord } from "../guards.ts";
import {
  baseFacts,
  hasReversedLocalOps,
  invalidFactsWithBoundary,
  hasUnknownKeys,
  setBoundaryFromOps,
  type ItemFacts,
} from "./types.ts";

const GEMINI_ITEM_KEYS = new Set(["role", "parts"]);
const PART_KEYS = new Set([
  "text",
  "thought",
  "thoughtSignature",
  "functionCall",
  "functionResponse",
]);
const CALL_KEYS = new Set(["name", "args", "id"]);
const RESULT_KEYS = new Set(["name", "response", "id"]);

function resolveGeminiSide(
  item: Record<string, unknown>,
  parts: unknown[]
): "user" | "model" | "unknown" {
  const raw = typeof item.role === "string" ? item.role.trim().toLowerCase() : "";
  if (raw === "user" || raw === "function" || raw === "tool") return "user";
  if (raw === "model") return "model";
  if (raw !== "") return "unknown";
  const modelLike = parts.some((p) => isRecord(p) && (p.functionCall || p.thought === true));
  return modelLike ? "model" : "user";
}

function readCallPart(part: Record<string, unknown>, facts: ItemFacts): boolean {
  if (!isRecord(part.functionCall) || !isNonEmptyString(part.functionCall.name)) return false;
  if (part.functionCall.id !== undefined && typeof part.functionCall.id !== "string") return false;
  const id = isNonEmptyString(part.functionCall.id) ? part.functionCall.id : undefined;
  facts.ops.push({ kind: "call", id, name: part.functionCall.name });
  if (hasUnknownKeys(part.functionCall, CALL_KEYS)) facts.hasUnknownKind = true;
  return true;
}

function readResultPart(part: Record<string, unknown>, facts: ItemFacts): boolean {
  if (!isRecord(part.functionResponse) || !isNonEmptyString(part.functionResponse.name))
    return false;
  if (part.functionResponse.id !== undefined && typeof part.functionResponse.id !== "string") {
    return false;
  }
  const id = isNonEmptyString(part.functionResponse.id) ? part.functionResponse.id : undefined;
  facts.ops.push({ kind: "result", id, name: part.functionResponse.name });
  if (hasUnknownKeys(part.functionResponse, RESULT_KEYS)) facts.hasUnknownKind = true;
  return true;
}

function hasPartConflict(hasText: boolean, hasCall: boolean, hasResponse: boolean): boolean {
  return (hasText && (hasCall || hasResponse)) || (hasCall && hasResponse);
}

function readPart(part: unknown, facts: ItemFacts): boolean {
  if (!isRecord(part)) return false;
  if (part.text !== undefined && typeof part.text !== "string") return false;
  if (part.thought !== undefined && typeof part.thought !== "boolean") return false;

  const hasText = part.text !== undefined;
  const hasCall = part.functionCall !== undefined;
  const hasResponse = part.functionResponse !== undefined;
  if (hasPartConflict(hasText, hasCall, hasResponse)) return false;

  if (hasUnknownKeys(part, PART_KEYS)) facts.hasUnknownKind = true;
  if (hasCall && !readCallPart(part, facts)) return false;
  if (hasResponse && !readResultPart(part, facts)) return false;
  if (!hasText && !hasCall && !hasResponse) facts.hasUnknownKind = true;
  return true;
}

function inspectGeminiItemLocal(item: unknown): ItemFacts {
  if (!isRecord(item) || !Array.isArray(item.parts)) return baseFacts(false);
  if (item.role !== undefined && typeof item.role !== "string") return baseFacts(false);

  const facts = baseFacts();
  const side = resolveGeminiSide(item, item.parts);
  if (side === "unknown") facts.hasUnknownKind = true;
  if (hasUnknownKeys(item, GEMINI_ITEM_KEYS)) facts.hasUnknownKind = true;

  let hasText = false;
  for (const part of item.parts) {
    if (!readPart(part, facts)) return baseFacts(false);
    if (isRecord(part) && typeof part.text === "string") hasText = true;
  }
  if (hasReversedLocalOps(facts.ops)) return baseFacts(false);

  facts.isAssistant = side === "model";
  facts.hasUserRole = side === "user";
  facts.isRealUser = side === "user" && hasText;
  setBoundaryFromOps(facts);
  return facts;
}

function geminiFailureFacts(item: unknown): ItemFacts {
  if (!isRecord(item)) return baseFacts(false);
  const list = Array.isArray(item.parts) ? item.parts : [];
  const hasResult = list.some((p) => isRecord(p) && p.functionResponse !== undefined);
  const hasCall = list.some((p) => isRecord(p) && p.functionCall !== undefined);
  const boundary = hasCall ? "call" : hasResult ? "result" : "message";
  const isUser =
    item.role === undefined ||
    item.role === "user" ||
    item.role === "function" ||
    item.role === "tool";
  return invalidFactsWithBoundary(boundary, isUser);
}

export const inspectGeminiItem: (item: unknown) => ItemFacts = (item) => {
  const facts = inspectGeminiItemLocal(item);
  return facts.validShape ? facts : geminiFailureFacts(item);
};
