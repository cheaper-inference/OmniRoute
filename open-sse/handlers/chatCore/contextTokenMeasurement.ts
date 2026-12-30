import type { ContextTokenCounts } from "../../config/contextTokenCategories.ts";
import { estimateTokens } from "../../services/contextManager.ts";
import { CLAUDE_OAUTH_TOOL_PREFIX } from "../../translator/request/openai-to-claude.ts";
import { getToolSource } from "../../utils/toolSources.ts";

type JsonRecord = Record<string, unknown>;

export interface ContextTokenProvenance {
  memoryText?: string;
  memoryToolNames: readonly string[];
  skillToolNames: readonly string[];
}

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !isUnknownArray(value);
}

function asRecord(value: unknown): JsonRecord | undefined {
  return isRecord(value) ? value : undefined;
}

function isDeferred(tool: unknown): boolean {
  const record = asRecord(tool);
  return record?.defer_loading === true || asRecord(record?.function)?.defer_loading === true;
}

function resolveToolName(record?: JsonRecord, toolNameMap?: Map<string, string>): string {
  const rawName = record?.name ?? asRecord(record?.function)?.name;
  if (typeof rawName !== "string") return "";
  const name = toolNameMap?.get(rawName) ?? rawName;
  return name.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
    ? name.slice(CLAUDE_OAUTH_TOOL_PREFIX.length)
    : name;
}

function classifyTool(
  tool: unknown,
  provenance?: ContextTokenProvenance,
  toolNameMap?: Map<string, string>
): keyof ContextTokenCounts {
  if (isDeferred(tool)) return "deferred";
  const record = asRecord(tool);
  const name = resolveToolName(record, toolNameMap);
  if (provenance?.skillToolNames.includes(name)) return "skills";
  if (provenance?.memoryToolNames.includes(name)) return "memory";
  if (record?.type === "mcp" || getToolSource(name).startsWith("mcp")) return "mcp";
  return "tools";
}

function measureTool(
  counts: ContextTokenCounts,
  tool: unknown,
  provenance?: ContextTokenProvenance,
  toolNameMap?: Map<string, string>
): void {
  const record = asRecord(tool);
  const declarations = record?.functionDeclarations ?? record?.function_declarations;
  if (isUnknownArray(declarations)) {
    for (const declaration of declarations) {
      counts[classifyTool(declaration, provenance, toolNameMap)] += estimateTokens(declaration);
    }
    return;
  }
  if (record?.type === "namespace" && isUnknownArray(record.tools) && !isDeferred(tool)) {
    const deferred = record.tools.filter(isDeferred);
    if (deferred.length > 0 && deferred.length < record.tools.length) {
      counts.deferred += estimateTokens(deferred);
      tool = { ...record, tools: record.tools.filter((child) => !isDeferred(child)) };
    } else if (deferred.length > 0) {
      counts.deferred += estimateTokens(record);
      return;
    }
  }
  counts[classifyTool(tool, provenance, toolNameMap)] += estimateTokens(tool);
}

function hasMemoryText(value: unknown, memoryText: string): boolean {
  if (typeof value === "string") return `\n${value}\n`.includes(`\n${memoryText}\n`);
  if (isUnknownArray(value))
    return value.some((part) => hasMemoryText(asRecord(part)?.text, memoryText));
  return false;
}

function contextPartContainsMemory(part: unknown, memoryText: string): boolean {
  const record = asRecord(part);
  return hasMemoryText(record ? (record.content ?? record.parts ?? record.text) : part, memoryText);
}

function readPromptCarriers(body: JsonRecord) {
  const nested = asRecord(body.request);
  return {
    input: body.messages ?? body.input ?? body.contents ?? nested?.contents,
    tools: body.tools ?? nested?.tools,
    system:
      body.system ??
      body.systemInstruction ??
      body.system_instruction ??
      nested?.systemInstruction ??
      nested?.system_instruction,
  };
}

function measureTools(
  counts: ContextTokenCounts,
  tools: unknown,
  body: JsonRecord,
  provenance?: ContextTokenProvenance
) {
  if (!isUnknownArray(tools)) return;
  const map = body._toolNameMap instanceof Map ? body._toolNameMap : undefined;
  for (const tool of tools) measureTool(counts, tool, provenance, map);
}

/** Count disjoint categories on the same upstream request snapshot, after translation. */
export function measureContextTokenCounts(
  providerRequest: unknown,
  provenance?: ContextTokenProvenance
): ContextTokenCounts | undefined {
  const body = asRecord(providerRequest);
  if (!body) return;
  const { input, tools, system } = readPromptCarriers(body);
  if (input == null && tools == null && system == null && body.instructions == null) return;

  const counts = { messages: 0, context: 0, tools: 0, mcp: 0, skills: 0, memory: 0, deferred: 0 };
  let memoryText = provenance?.memoryText;
  const measurePart = (category: "messages" | "context", part: unknown) => {
    const count = estimateTokens(part);
    const memory =
      memoryText && contextPartContainsMemory(part, memoryText)
        ? Math.min(count, estimateTokens(memoryText))
        : 0;
    counts[category] += count - memory;
    counts.memory += memory;
    if (memory) memoryText = undefined;
  };

  measurePart("context", system);
  measurePart("context", body.instructions);
  for (const item of isUnknownArray(input) ? input : [input]) {
    const role = asRecord(item)?.role;
    measurePart(role === "system" || role === "developer" ? "context" : "messages", item);
  }
  measureTools(counts, tools, body, provenance);
  return counts;
}
