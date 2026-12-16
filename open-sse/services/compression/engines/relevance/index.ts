import { createCompressionStats } from "../../stats.ts";
import type { CompressionResult } from "../../types.ts";
import type { CompressionEngine } from "../types.ts";
import {
  RELEVANCE_SCHEMA,
  resolveRelevanceConfig,
  validateRelevanceConfig,
} from "./configSchema.ts";
import { scoreSentences } from "./scorer.ts";
import { SENTENCE_PRESERVE_RE, SENTENCE_SPLIT_RE } from "./textRules.ts";
import { compressMessageToolResults, isTextBlock } from "./toolResults.ts";

type ResolvedConfig = ReturnType<typeof resolveRelevanceConfig>;

function extractText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((block) => {
        if (block && typeof block === "object" && "text" in block) {
          return String((block as { text: unknown }).text);
        }
        return "";
      })
      .join(" ");
  }
  return "";
}

function extractActualUserText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter(isTextBlock)
    .map((block) => block.text)
    .join(" ");
}

function findUserQuery(messages: unknown[], compressToolResults: boolean): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i] as Record<string, unknown>;
    if (message.role !== "user") continue;
    if (!compressToolResults) return extractText(message.content).trim();

    const query = extractActualUserText(message.content).trim();
    if (query) return query;
  }
  return "";
}

function splitSentences(text: string): string[] {
  return text.split(SENTENCE_SPLIT_RE).filter((s) => s.trim().length > 0);
}

function applyRelevanceToText(
  text: string,
  query: string,
  cfg: ResolvedConfig
): { result: string; changed: boolean } {
  const sentences = splitSentences(text);
  if (sentences.length <= 1) return { result: text, changed: false };

  const scores = scoreSentences(sentences, query, cfg);
  const totalChars = text.length;
  const budget = Math.floor(totalChars * cfg.budgetPercent);

  const indexed = sentences.map((s, i) => ({ s, i, score: scores[i] }));
  const sorted = [...indexed].sort((a, b) => b.score - a.score);

  const keepSet = new Set<number>();

  // 1) Force-preserved sentences (errors / code / numbers / URLs) are kept unconditionally
  //    and are "free" — they do NOT consume the budget, so they cannot starve the
  //    highest-relevance content (core-review issue: force-preserve starvation).
  for (const { s, i } of indexed) {
    if (SENTENCE_PRESERVE_RE.test(s)) keepSet.add(i);
  }

  // 2) Greedily admit non-force sentences by score desc, gated by overlapThreshold, until
  //    the budget fills. The array is sorted desc, so once below budget we can break.
  //    (Previously the threshold was dead code behind `|| kept < budget`.)
  let kept = 0;
  for (const { s, i, score } of sorted) {
    if (keepSet.has(i)) continue;
    if (kept >= budget) break;
    if (score >= cfg.overlapThreshold) {
      keepSet.add(i);
      kept += s.length + 1;
    }
  }

  // 3) Never drop everything: keep at least the single highest-scoring sentence.
  if (keepSet.size === 0 && sorted.length > 0) keepSet.add(sorted[0].i);

  if (keepSet.size === sentences.length) return { result: text, changed: false };

  const ordered = indexed.filter(({ i }) => keepSet.has(i)).sort((a, b) => a.i - b.i);
  const result = ordered.map(({ s }) => s).join("");
  return { result, changed: result !== text };
}

function compressUserMessage(
  message: Record<string, unknown>,
  query: string,
  cfg: ResolvedConfig
): Record<string, unknown> {
  const { content } = message;
  if (typeof content === "string") {
    const { result, changed } = applyRelevanceToText(content, query, cfg);
    return changed ? { ...message, content: result } : message;
  }

  // Replacing a single text block preserves the boundaries of multimodal content.
  if (!Array.isArray(content)) return message;
  const textBlocks = cfg.compressToolResults
    ? content.filter(isTextBlock)
    : content.filter((block) => block && typeof block === "object" && "text" in block);
  if (textBlocks.length !== 1) return message;

  const textBlock = textBlocks[0] as { text: unknown };
  const { result, changed } = applyRelevanceToText(String(textBlock.text), query, cfg);
  if (!changed) return message;

  return {
    ...message,
    content: content.map((block) => (block === textBlock ? { ...textBlock, text: result } : block)),
  };
}

export const relevanceEngine: CompressionEngine = {
  id: "relevance",
  name: "Relevance",
  description: "Extractive sentence scoring against the last user query.",
  icon: "target",
  targets: ["messages"],
  stackable: true,
  stackPriority: 18,
  metadata: {
    id: "relevance",
    name: "Relevance",
    description: "Extractive sentence scoring against the last user query.",
    inputScope: "messages",
    targetLatencyMs: 2,
    supportsPreview: true,
    stable: true,
  },

  apply(body, options): CompressionResult {
    try {
      const messages = body.messages;
      if (!Array.isArray(messages)) return { body, compressed: false, stats: null };

      const cfg = resolveRelevanceConfig(options?.stepConfig ?? {});
      const query = findUserQuery(messages, cfg.compressToolResults);

      if (!query) return { body, compressed: false, stats: null };

      // Note: the query is a string snapshot taken BEFORE compression, so compressing the
      // last user message against it is NOT circular — and that message commonly carries
      // the pasted context the feature is meant to trim ("docs longos colados"). So we do
      // NOT skip it (a core-review suggestion to skip the query message was rejected: it
      // would no-op the dominant single-message RAG use case).
      let userTextChanged = false;
      let toolResultsChanged = false;
      const newMessages = messages.map((message: Record<string, unknown>) => {
        const withUserText =
          message.role === "user" ? compressUserMessage(message, query, cfg) : message;
        const withToolResults = cfg.compressToolResults
          ? compressMessageToolResults(withUserText, query, cfg)
          : withUserText;
        if (withUserText !== message) userTextChanged = true;
        if (withToolResults !== withUserText) toolResultsChanged = true;
        return withToolResults;
      });

      if (!userTextChanged && !toolResultsChanged) return { body, compressed: false, stats: null };

      const techniques: string[] = [];
      if (userTextChanged) techniques.push("relevance-extract");
      if (toolResultsChanged) techniques.push("relevance-tool-results");
      const newBody = { ...body, messages: newMessages };
      const stats = createCompressionStats(body, newBody, "stacked", techniques);
      return { body: newBody, compressed: true, stats };
    } catch {
      return { body, compressed: false, stats: null };
    }
  },

  compress(body, config) {
    return this.apply(body, { stepConfig: config });
  },

  getConfigSchema() {
    return RELEVANCE_SCHEMA;
  },

  validateConfig(config) {
    return validateRelevanceConfig(config);
  },
};
