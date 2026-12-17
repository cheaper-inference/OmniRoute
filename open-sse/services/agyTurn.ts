import type { JsonRecord } from "./agyAcpConnection.ts";
import { AgentTextFilter } from "./agyAgentText.ts";
import {
  AgyTurnError,
  isRecord,
  type AgyAccountTier,
  type AgyTurnUsage,
  type PromptPart,
} from "./agyCliProtocol.ts";
import type { BridgeTool } from "./agyMcpBridge.ts";
import type { AgyMessage } from "./agyPromptRender.ts";

const MAX_TURN_THOUGHT_CHARS = 2 * 1024 * 1024;

export type AgyTurnResult = {
  /** The reply text the caller should see. */
  text: string;
  /** agy's thinking, when the caller asked for it. */
  thinking: string;
  /** The reason agy gave for stopping. */
  stopReason: string;
  /** The plan agy reports for the account, when it reported one. */
  tier?: AgyAccountTier | null;
  /** The session this turn ran in, so the caller may resume it. */
  sessionId: string | null;
  /** The model agy actually ran. */
  model: string | null;
  /**
   * The client tools agy ran this turn, in the order it ran them.
   *
   * A proxied caller asked for tool calls and gets them as part of its reply, so
   * the executor has to know which ones ran and with what arguments — agy's own
   * reply text is the final answer, not the calls.
   */
  toolCalls: AgyToolCall[];
  /**
   * The transcript the session now holds, estimated in tokens.
   *
   * Measured here rather than in the caller because only this process knows what
   * it has actually handed agy: the caller resends its whole conversation every
   * call, which says nothing about how much of it agy was told twice.
   */
  estimatedSessionTokens?: number;
  /** Whether this turn retired a full session and reopened it before sending. */
  preCompacted?: boolean;
  usage?: AgyTurnUsage;
};

/** One client tool agy ran, as the caller's own tool-call shape needs it. */
export type AgyToolCall = {
  id?: string;
  /** The tool name without agy's `mcp_ide-tools_` prefix, as the client declared it. */
  name: string;
  /** Client-visible arguments, without translator-injected schema placeholders. */
  arguments: unknown;
};

export type AgyPromptInput = {
  /** A session to continue; a new one is created when absent. */
  sessionId?: string | null;
  /** The parts of the user's turn. */
  parts: PromptPart[];
  /**
   * The whole conversation, when the caller has one.
   *
   * Preferred over `parts` whenever available: only this object can tell
   * whether the session has already been sent the earlier turns, and only the
   * process knows that. Rendering here also keeps the replay under one prompt
   * budget instead of trusting the caller to have done it.
   */
  messages?: AgyMessage[];
  /** The client's system prompt. */
  instructions?: string;
  /** The model to select, when the caller named one. */
  model?: string | null;
  effort?: string | null;
  /** False when OmniRoute supplied the generic effort rather than the caller. */
  explicitEffort?: boolean;
  /** An exact native model identified in the account's catalog. */
  nativeOrchestrator?: boolean;
  directive?: string | null;
  maxOutputTokens?: number | null;
  parallelToolCalls?: boolean;
  /** The tools the caller declared, which agy is offered over the bridge. */
  tools?: BridgeTool[];
  /** Report the session's choice before the first frame can open the response. */
  onSelectedEffort?: (effort: string | undefined) => void;
  /** Called as text arrives, so a caller can stream. */
  onText?: (chunk: string) => void;
  /** Called as thinking arrives. */
  onThinking?: (chunk: string) => void;
  /** Called for each client tool agy runs; its answer goes back to agy. */
  onToolCall?: (name: string, args: unknown) => unknown;
  /** Aborting asks agy to cancel the turn. */
  signal?: AbortSignal;
};

/** One turn in flight: the filter that classifies it, and what it has produced. */
export type TurnState = {
  text: AgentTextFilter;
  thinking: string;
  /** Everything already handed to `onText`, which the result must repeat. */
  emitted: string;
  onText?: (chunk: string) => void;
  onThinking?: (chunk: string) => void;
  cancelRequested: boolean;
  /** The client tools agy ran, in the order it ran them. */
  toolCalls: AgyToolCall[];
  /**
   * The turn handed its tools to the caller instead of running them here.
   *
   * agy stops as soon as a call it cannot answer comes back, and the caller
   * (a Codex CodeMode request, typically) is the one that runs it. Keeping this
   * apart from `cancelRequested` matters: a cancel discards the reply, a
   * handoff keeps it and the calls with it.
   */
  handoffRequested: boolean;
  parallelToolCalls: boolean;
};

export function createTurn(input: AgyPromptInput): TurnState {
  return {
    text: new AgentTextFilter(),
    thinking: "",
    /** Everything already handed to `onText`, which the result must repeat. */
    emitted: "",
    onText: input.onText,
    onThinking: input.onThinking,
    cancelRequested: false,
    toolCalls: [],
    handoffRequested: false,
    parallelToolCalls: input.parallelToolCalls !== false,
  };
}

/** A replacement worker may be replaying a conversation that already contains call IDs. */
export function nextReplayCallId(messages: AgyMessage[] = []): number {
  let next = 0;
  for (const message of messages) {
    if (message.role !== "assistant") continue;
    for (const part of message.parts) {
      if (part.type !== "text") continue;
      for (const match of part.text.matchAll(/\bid=agy_call_(\d{1,12})\b/g)) {
        next = Math.max(next, Number(match[1]) + 1);
      }
    }
  }
  return next;
}

/** Only a thought-buffer overflow requires the owner to retire the process. */
export function consumeTurnChunk(turn: TurnState, update: JsonRecord): boolean {
  const { sessionUpdate, content } = update;
  if (!isRecord(content) || content.type !== "text" || typeof content.text !== "string")
    return true;
  const text = content.text;
  if (!text) return true;
  if (sessionUpdate === "agent_message_chunk") {
    const outcome = turn.text.push(text);
    if (outcome.text) {
      turn.emitted += outcome.text;
      turn.onText?.(outcome.text);
    }
  } else if (sessionUpdate === "agent_thought_chunk") {
    if (turn.thinking.length + text.length > MAX_TURN_THOUGHT_CHARS) return false;
    turn.thinking += text;
    turn.onThinking?.(text);
  }
  return true;
}

/** Refuse, before inference, anything this agy cannot carry as a prompt part. */
export function assertAttachmentsSupported(
  parts: PromptPart[],
  supports: { images: boolean; audio: boolean; documents: boolean }
): void {
  for (const part of parts) {
    if (part.type === "image" && !supports.images) {
      throw new AgyTurnError(
        "agy: image input needs an image-capable agy version; update agy",
        400,
        true
      );
    }
    if (part.type === "audio" && !supports.audio) {
      throw new AgyTurnError(
        "agy: audio input needs an audio-capable agy version; update agy",
        400,
        true
      );
    }
    if (part.type === "resource" && !supports.documents) {
      throw new AgyTurnError(
        `agy: inline ${part.resource.mimeType} needs embedded context support. Send it as a URL or update agy.`,
        400,
        true
      );
    }
    if (part.type === "unsupported") {
      throw new AgyTurnError(
        `agy: inline ${part.mimeType} input is not supported by ACP; send it as a URL`,
        400,
        true
      );
    }
  }
}
