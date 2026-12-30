/**
 * Shared helpers for the two `mistral-vibe` transports.
 *
 * Kept out of `acpTransport.ts` so the binary resolution, transport-mode
 * parsing, and prompt builder can be unit-tested without spawning a process.
 */

import {
  DEFAULT_VIBE_ACP_BINARY,
  isAllowedVibeAcpBinaryName,
  readMistralVibeTransportMode,
  type MistralVibeTransportMode,
} from "../../config/mistralVibe.ts";
import { resolveVibeAcpBinary } from "../../services/mistralVibeBinary.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import type { ProviderCredentials } from "../base.ts";

export { DEFAULT_VIBE_ACP_BINARY, isAllowedVibeAcpBinaryName, resolveVibeAcpBinary };

export interface VibeAcpTurnOptions {
  /** Model id/alias handed to `session/set_config_option("model")`. */
  model?: string;
  /** Thinking level handed to `set_config_option("thinking")`. */
  thinking?: string;
  /** Turn cap handed to `set_config_option("max_turns")`. */
  maxTurns?: number;
  /** Hard ceiling for the turn, in milliseconds. */
  timeoutMs?: number;
}

/**
 * Resolve the connection's transport mode (`acp` default, or `http` when
 * explicitly selected).
 */
export function resolveVibeTransportMode(
  credentials?: ProviderCredentials
): MistralVibeTransportMode {
  return readMistralVibeTransportMode(credentials?.providerSpecificData);
}

type OpenAIMessage = { role?: unknown; content?: unknown };

function contentText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => {
      if (!part || typeof part !== "object") return "";
      const record = part as Record<string, unknown>;
      // OpenAI text blocks; image/audio parts carry no text an agent can use.
      return record.type === "text" && typeof record.text === "string" ? record.text : "";
    })
    .join("");
}

/**
 * Render an OpenAI chat body as the single text prompt ACP takes.
 *
 * ACP has no multi-turn array on `session/prompt`: the agent owns the
 * conversation. A proxy request is one-shot, so the transcript is inlined with
 * `[System]` / `[User]` / `[Assistant]` markers.
 */
export function buildVibePromptText(body: unknown): string {
  const record =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : {};
  const messages = Array.isArray(record.messages) ? (record.messages as OpenAIMessage[]) : [];
  const lines: string[] = [];
  for (const message of messages) {
    const role = typeof message.role === "string" ? message.role : "user";
    const text = contentText(message.content).trim();
    if (!text) continue;
    if (role === "system") lines.push(`[System]\n${text}`);
    else if (role === "assistant") lines.push(`[Assistant]\n${text}`);
    else lines.push(`[User]\n${text}`);
  }
  return lines.join("\n\n") || "(empty)";
}

/** What an OpenAI chat body carries that the single text prompt of ACP cannot. */
export interface VibeAcpDroppedInput {
  /** Image content parts. */
  images: number;
  /** Any other non-text content part: audio, file, video. */
  otherParts: number;
  /** Entries of the request's `tools` array. */
  tools: number;
  /** The request set `tool_choice`. */
  toolChoice: boolean;
  /** Tool calls the assistant made earlier in the conversation. */
  toolCalls: number;
}

function countDroppedParts(content: unknown, dropped: VibeAcpDroppedInput): void {
  if (!Array.isArray(content)) return;
  for (const part of content) {
    const type = part && typeof part === "object" ? (part as Record<string, unknown>).type : null;
    if (typeof type !== "string" || type === "text") continue;
    if (type.includes("image")) dropped.images += 1;
    else dropped.otherParts += 1;
  }
}

/**
 * Count what `buildVibePromptText` leaves out of the prompt. Counts only: the
 * result is logged, so it must never hold a URL, a tool name or any text.
 */
export function countVibeAcpDroppedInput(body: unknown): VibeAcpDroppedInput {
  const record =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : {};
  const dropped: VibeAcpDroppedInput = {
    images: 0,
    otherParts: 0,
    tools: Array.isArray(record.tools) ? record.tools.length : 0,
    toolChoice: record.tool_choice !== undefined && record.tool_choice !== null,
    toolCalls: 0,
  };
  const messages = Array.isArray(record.messages) ? record.messages : [];
  for (const message of messages) {
    if (!message || typeof message !== "object") continue;
    const { content, tool_calls: toolCalls } = message as Record<string, unknown>;
    countDroppedParts(content, dropped);
    if (Array.isArray(toolCalls)) dropped.toolCalls += toolCalls.length;
  }
  return dropped;
}

/** The counts as one log fragment, or null when the prompt carries the whole request. */
export function describeVibeAcpDroppedInput(dropped: VibeAcpDroppedInput): string | null {
  const counts: Array<[string, number]> = [
    ["images", dropped.images],
    ["other_parts", dropped.otherParts],
    ["tools", dropped.tools],
    ["tool_choice", dropped.toolChoice ? 1 : 0],
    ["tool_calls", dropped.toolCalls],
  ];
  const present = counts.filter(([, count]) => count > 0);
  return present.length ? present.map(([name, count]) => `${name}=${count}`).join(" ") : null;
}

/**
 * The API key a `mistral-vibe` connection runs with.
 *
 * The OAuth layer (`src/lib/oauth`) is the only place that reads the local CLI's
 * `$VIBE_HOME/.env`; it stores the imported key on the connection. The engine
 * therefore only reads the stored credential.
 */
export function resolveVibeApiKey(credentials: ProviderCredentials): string {
  return (credentials.apiKey || credentials.accessToken || "").trim();
}

/** Extract ACP thinking level from OpenAI reasoning_effort if present. */
export function resolveVibeThinkingLevel(body: unknown): string | undefined {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;
  const record = body as Record<string, unknown>;
  const effort = record.reasoning_effort;
  if (typeof effort === "string" && effort.trim()) {
    return effort.trim().toLowerCase();
  }
  return undefined;
}

/** Sanitized message for the record; never the raw upstream body. */
export function vibeErrorMessage(error: unknown): string {
  return sanitizeErrorMessage(error instanceof Error ? error.message : String(error));
}

export const VIBE_MISSING_KEY_MESSAGE =
  "This mistral-vibe connection has no Vibe API key. Sign in with Mistral, import the key the local CLI wrote to ~/.vibe/.env, or paste one in the connection settings.";
