import type { RelevanceConfig } from "../../types.ts";
import { scoreSentences } from "./scorer.ts";
import { SENTENCE_PRESERVE_RE, SENTENCE_SPLIT_RE } from "./textRules.ts";

const MIN_TOOL_RESULT_CHARS = 1000;
const MAX_UNSPLIT_LINE_CHARS = 200;
const CODE_LINE_RATIO = 0.25;
const CODE_LINE_RE =
  /[{};]|=>|^\s*(?:import|export|const|let|var|function|def|class|return|if|for|while|type|interface)\b|[,(]\s*$/;
const MARKDOWN_HEADING_RE = /^\s*#{1,6}\s/;
const INLINE_CODE_RE = /`[^`\r\n]+`/;
const FENCE_RE = /^\s*(`{3,}|~{3,})([^\r\n]*)/;
const FILE_PATH_RE = /(?:^|[\s("'=])(?:[a-z]:[\\/]|[~/]|[\w.-]+[\\/])[\w.-]/i;

interface ToolResultLine {
  ending: string;
  units: Array<{ text: string; keep: boolean }>;
}

function looksLikeCode(lines: string[]): boolean {
  const nonempty = lines.filter((line) => line.trim());
  return (
    nonempty.length > 0 &&
    nonempty.filter((line) => CODE_LINE_RE.test(line)).length >= nonempty.length * CODE_LINE_RATIO
  );
}

function isProtectedText(text: string): boolean {
  return (
    !text.trim() ||
    SENTENCE_PRESERVE_RE.test(text) ||
    MARKDOWN_HEADING_RE.test(text) ||
    INLINE_CODE_RE.test(text) ||
    FILE_PATH_RE.test(text)
  );
}

/**
 * Opening marker of the fence still open after this line ("" = outside a fenced block).
 * A fence closes only on a bare marker of the same character and at least the same length,
 * so a ``` line inside a ~~~ block (or a shorter ~~~ inside ~~~~) leaves the block open.
 */
function nextOpenFence(fence: RegExpExecArray | null, openFence: string): string {
  if (!fence) return openFence;
  const [, marker, info] = fence;
  if (!openFence) return marker[0] === "`" && info.includes("`") ? "" : marker;
  const closes = marker[0] === openFence[0] && marker.length >= openFence.length && !info.trim();
  return closes ? "" : openFence;
}

function splitToolResultLines(lines: string[]): ToolResultLine[] {
  let openFence = "";
  return lines.map((line) => {
    const ending = line.match(/\r?\n$/)?.[0] ?? "";
    const text = line.slice(0, line.length - ending.length);
    const fence = FENCE_RE.exec(text);
    const keep = openFence !== "" || fence !== null || isProtectedText(text);
    openFence = nextOpenFence(fence, openFence);

    const units =
      keep || text.length <= MAX_UNSPLIT_LINE_CHARS ? [text] : text.split(SENTENCE_SPLIT_RE);
    return { ending, units: units.map((unit) => ({ text: unit, keep })) };
  });
}

function compressToolText(text: string, query: string, cfg: RelevanceConfig): string {
  if (text.length < MIN_TOOL_RESULT_CHARS) return text;

  const rawLines = text.split(/(?<=\n)/);
  if (looksLikeCode(rawLines)) return text;

  const lines = splitToolResultLines(rawLines);
  const candidates = lines.flatMap((line) =>
    line.units.filter((unit) => !unit.keep).map((unit) => ({ line, unit }))
  );
  if (candidates.length === 0) return text;

  const scores = scoreSentences(
    candidates.map(({ unit }) => unit.text),
    query,
    cfg
  );
  const ranked = candidates.map((candidate, index) => ({ ...candidate, score: scores[index] }));
  ranked.sort((a, b) => b.score - a.score);

  const budget = Math.floor(text.length * cfg.budgetPercent);
  const retainedLines = new Set<ToolResultLine>();
  let used = 0;
  for (const { line, unit, score } of ranked) {
    if (score < cfg.overlapThreshold || used >= budget) break;
    const cost = unit.text.length + (retainedLines.has(line) ? 0 : line.ending.length);
    if (used + cost > budget) continue;
    unit.keep = true;
    retainedLines.add(line);
    used += cost;
  }

  if (!lines.some((line) => line.units.some((unit) => unit.keep && unit.text.trim()))) {
    const best = ranked.find(({ unit }) => unit.text.trim());
    if (best) best.unit.keep = true;
  }

  return lines
    .map(({ units, ending }) => {
      const retained = units.filter((unit) => unit.keep);
      return retained.length > 0 ? retained.map((unit) => unit.text).join("") + ending : "";
    })
    .join("");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function isTextBlock(value: unknown): value is { type: "text"; text: string } {
  return isRecord(value) && value.type === "text" && typeof value.text === "string";
}

function compressResultContent(content: unknown, query: string, cfg: RelevanceConfig): unknown {
  if (typeof content === "string") return compressToolText(content, query, cfg);
  if (!Array.isArray(content) || content.length !== 1 || !isTextBlock(content[0])) return content;

  const block = content[0];
  const text = compressToolText(block.text, query, cfg);
  return text === block.text ? content : [{ ...block, text }];
}

export function compressMessageToolResults(
  message: Record<string, unknown>,
  query: string,
  cfg: RelevanceConfig
): Record<string, unknown> {
  if (message.role === "tool" && message.is_error !== true) {
    const content = compressResultContent(message.content, query, cfg);
    return content === message.content ? message : { ...message, content };
  }
  if (message.role !== "user" || !Array.isArray(message.content)) return message;

  const originalContent = message.content;
  const content = originalContent.map((block: unknown) => {
    if (!isRecord(block) || block.type !== "tool_result" || block.is_error === true) return block;
    const result = compressResultContent(block.content, query, cfg);
    return result === block.content ? block : { ...block, content: result };
  });
  return content.every((block, index) => block === originalContent[index])
    ? message
    : { ...message, content };
}
