import type { HistoryProtocol } from "../types.ts";
import { inspectChatItem } from "./chat.ts";
import { inspectClaudeItem } from "./claude.ts";
import { inspectGeminiItem } from "./gemini.ts";
import { inspectResponsesItem } from "./responses.ts";
import type { ItemFacts, ItemInspector } from "./types.ts";

const INSPECTORS: Record<HistoryProtocol, ItemInspector> = {
  chat_completions: inspectChatItem,
  responses_inline: inspectResponsesItem,
  claude_messages: inspectClaudeItem,
  gemini_generate: inspectGeminiItem,
};

export function inspectItems(items: readonly unknown[], protocol: HistoryProtocol): ItemFacts[] {
  const inspect = INSPECTORS[protocol];
  return items.map(inspect);
}

export type { ItemFacts, BoundaryKind, ToolOp } from "./types.ts";
