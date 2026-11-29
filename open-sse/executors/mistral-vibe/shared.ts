/**
 * Shared helpers for the two `mistral-vibe` transports.
 *
 * Kept out of `acpTransport.ts` so the binary resolution, transport-mode
 * parsing, and prompt builder can be unit-tested without spawning a process.
 */

import {
  DEFAULT_VIBE_ACP_BINARY,
  isAllowedVibeAcpBinaryName,
  isMistralVibeTransportMode,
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
  /** Working directory for the ACP session. */
  cwd?: string;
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
  const mode = credentials?.providerSpecificData?.transportMode;
  return isMistralVibeTransportMode(mode) ? mode : "acp";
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
