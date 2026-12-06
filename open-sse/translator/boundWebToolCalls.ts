import { findTagBlocks, type TagBlock } from "../utils/tagBlocks.ts";
import { getToolNonce, stripRanges, type OpenAIToolCall } from "./webTools.ts";
import { validateToolArguments } from "./webToolSchemas.ts";

// A protocol envelope starts and ends on its own lines. Inline examples and Markdown
// blockquotes are ordinary replies, even if they happen to contain a familiar tag.
const TOOL_OPEN = /^ {0,3}<tool>/gm;
const TOOL_CLOSE = /<\/tool>[ \t]*\r?$/gm;
const TOOL_CALL_OPEN = /^ {0,3}<tool_call(?:\s[^<>]*)?>/gm;
const TOOL_CALL_CLOSE = /<\/tool_call>[ \t]*\r?$/gm;
const FENCE = /^ {0,3}(`{3,}|~{3,})([^\r\n]*)\r?$/gm;

function findUnquotedEnvelopes(text: string): TagBlock[] {
  const blocks = [
    ...findTagBlocks(text, TOOL_OPEN, TOOL_CLOSE),
    ...findTagBlocks(text, TOOL_CALL_OPEN, TOOL_CALL_CLOSE),
  ].sort((a, b) => a.start - b.start);
  const fences = new RegExp(FENCE);
  let edge = fences.exec(text);
  let openingFence = "";
  return blocks.filter((block) => {
    while (edge && edge.index < block.start) {
      const marker = edge[1];
      if (!openingFence) {
        openingFence = marker;
      } else if (marker.startsWith(openingFence) && !edge[2].trim()) {
        openingFence = "";
      }
      edge = fences.exec(text);
    }
    return !openingFence && (!edge || edge.index >= block.end);
  });
}

function readEnvelope(text: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Validate the exact advertised contract before raw model text can become a client tool call. */
export function buildBoundWebToolResult(
  rawContent: string,
  requestedTools: unknown,
  idSeed: string
) {
  const nonce = getToolNonce(requestedTools);
  const toolCalls: OpenAIToolCall[] = [];
  const accepted: TagBlock[] = [];
  if (nonce && typeof rawContent === "string") {
    for (const block of findUnquotedEnvelopes(rawContent)) {
      const envelope = readEnvelope(block.inner);
      if (!envelope || envelope._nonce !== nonce || typeof envelope.name !== "string") continue;
      const args = envelope.arguments;
      if (!args || typeof args !== "object" || Array.isArray(args)) continue;
      if (!validateToolArguments(requestedTools, envelope.name, args as Record<string, unknown>)) {
        continue;
      }
      toolCalls.push({
        id: `${idSeed}_${toolCalls.length}`,
        type: "function",
        function: { name: envelope.name, arguments: JSON.stringify(args) },
      });
      accepted.push(block);
    }
  }
  return toolCalls.length
    ? { content: stripRanges(rawContent, accepted), toolCalls, finishReason: "tool_calls" }
    : { content: rawContent, toolCalls: null, finishReason: "stop" };
}
