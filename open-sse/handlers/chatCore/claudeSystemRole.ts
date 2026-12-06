/**
 * chatCore Claude system-role lifter (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Pure helper extracted from chatCore.ts: lifts any `system`/`developer` role messages out of the
 * messages[] array into the top-level `system` field. Anthropic's Messages API rejects either as a
 * chat role, so they must be hoisted. `developer` is OpenAI's Responses-API rename of `system` and
 * is treated identically. Mutates the payload in place; behaviour is byte-identical to the previous
 * top-level definition (still re-exported from chatCore.ts for existing importers/tests).
 *
 * `relocateHoistedCacheBoundary` keeps that hoist from destroying the client's prompt-cache
 * layout (#9436); both hoisting implementations share it.
 */

export type HoistedCacheBoundary = "moved" | "kept" | "dropped";

// Re-exported from its canonical home in claudeCodeConstraints.ts so existing
// importers of this module keep working.
import { relocateDirectiveOnlyMessages } from "../../services/claudeCodeConstraints.ts";
import { resolveClaudeMidConversationSystemPolicy } from "../../services/claudeMidConversationSystem.ts";
import { FORMATS } from "../../translator/formats.ts";

export { relocateDirectiveOnlyMessages };

/** Effective cache TTL of a `cache_control` value; Anthropic defaults to 5m when `ttl` is absent. */
function effectiveTtl(marker: unknown): string {
  const ttl = (marker as Record<string, unknown> | null | undefined)?.ttl;
  return typeof ttl === "string" ? ttl : "5m";
}

/**
 * Whether a content block can carry a cache breakpoint. Excludes blocks Anthropic does not accept
 * as one (thinking) and blocks the upstream normalisation discards or empties out anyway.
 */
function isCacheBreakpointTarget(block: unknown): block is Record<string, unknown> {
  if (block === null || typeof block !== "object") return false;
  const candidate = block as Record<string, unknown>;
  switch (candidate.type) {
    case "text":
      // Empty text blocks are stripped before the payload goes upstream.
      return typeof candidate.text === "string" && candidate.text.length > 0;
    case "tool_use":
    case "image":
    case "image_url":
    case "file":
    case "file_url":
    case "document":
      return true;
    case "tool_result": {
      // A tool_result that yields no text collapses to nothing during normalisation.
      const payload = candidate.content ?? candidate.text ?? candidate.output;
      if (typeof payload === "string") return payload.length > 0;
      if (Array.isArray(payload)) {
        // Only the non-empty text parts of the array survive; images and unknown parts do not.
        return payload.some((part) => {
          const text = (part as Record<string, unknown> | null)?.text;
          return (
            (part as Record<string, unknown> | null)?.type === "text" &&
            typeof text === "string" &&
            text.length > 0
          );
        });
      }
      return payload != null;
    }
    default:
      // thinking, redacted_thinking, and anything unrecognised.
      return false;
  }
}

/**
 * Preserves a message-level cache boundary when a marked system/developer block is hoisted into
 * top-level `system[]`.
 *
 * The marker is moved to the nearest preceding block that can carry a breakpoint. If that block is
 * already marked, both are kept — except where the hoisted marker, which ends up ahead of the
 * target in `system[]`, would put a 5m breakpoint before a 1h one; Anthropic requires the longer
 * TTL first, so the hoisted marker is dropped instead.
 *
 * @returns `"moved"` or `"dropped"` — the caller must remove the marker from the hoisted block;
 *          `"kept"` — the marker stays on it
 */
export function relocateHoistedCacheBoundary(
  marker: unknown,
  preceding: ReadonlyArray<{ content?: unknown }>
): HoistedCacheBoundary {
  for (let i = preceding.length - 1; i >= 0; i--) {
    const content = preceding[i]?.content;
    if (!Array.isArray(content)) continue;
    for (let j = content.length - 1; j >= 0; j--) {
      const block = content[j];
      if (!isCacheBreakpointTarget(block)) continue;
      if (block.cache_control == null) {
        block.cache_control = marker;
        return "moved";
      }
      // Occupied: overwriting would discard the client's own marker, and stepping further back
      // would only shorten the prefix — so both stay, unless the TTL order forbids it.
      return effectiveTtl(marker) === "5m" && effectiveTtl(block.cache_control) === "1h"
        ? "dropped"
        : "kept";
    }
  }
  return "kept";
}

export function extractSystemRoleMessages(payload: Record<string, unknown>): void {
  if (!Array.isArray(payload.messages)) return;
  const messages = payload.messages as Array<{ role?: unknown; content?: unknown }>;
  // Treat both `system` and `developer` as system-equivalent (OpenAI's Responses
  // API renamed system → developer). Anthropic rejects either as a chat role, so
  // both must be lifted into the top-level `system` field — parity with the
  // normal-path extractSystemMessagesToBody closure.
  const isSystemRole = (role: unknown): boolean =>
    typeof role === "string" &&
    (role.toLowerCase() === "system" || role.toLowerCase() === "developer");
  const systemMessages = messages.filter((m) => isSystemRole(m.role));
  if (systemMessages.length === 0) return;

  const extraBlocks: Array<Record<string, unknown>> = [];
  // Walk in order rather than over the filtered list: re-anchoring a hoisted `cache_control`
  // needs the messages that precede it and stay behind (#9436).
  const preceding: Array<{ content?: unknown }> = [];
  for (const sm of messages) {
    if (!isSystemRole(sm.role)) {
      preceding.push(sm);
      continue;
    }
    if (typeof sm.content === "string" && sm.content.length > 0) {
      extraBlocks.push({ type: "text", text: sm.content });
    } else if (Array.isArray(sm.content)) {
      for (const block of sm.content as Array<Record<string, unknown>>) {
        if (block?.type === "text" && typeof block.text === "string" && block.text.length > 0) {
          const hoisted = { ...block };
          if (
            hoisted.cache_control != null &&
            relocateHoistedCacheBoundary(hoisted.cache_control, preceding) !== "kept"
          ) {
            delete hoisted.cache_control;
          }
          extraBlocks.push(hoisted);
        }
      }
    }
    // Directive payload (message-level output_config, as emitted by Claude
    // Code clients): the message itself is lifted away, so fold its output
    // configuration into the top-level parameter instead of silently dropping
    // it — whatever shape the content had. An explicit top-level output_config
    // wins, and among several directive messages the first one wins.
    if (payload.output_config == null) {
      const directive = sm as Record<string, unknown>;
      if (
        directive.output_config != null &&
        typeof directive.output_config === "object" &&
        !Array.isArray(directive.output_config)
      ) {
        payload.output_config = directive.output_config;
      }
    }
  }
  if (extraBlocks.length > 0) {
    const existingSystem = payload.system;
    if (typeof existingSystem === "string" && existingSystem.length > 0) {
      payload.system = [{ type: "text", text: existingSystem }, ...extraBlocks];
    } else if (Array.isArray(existingSystem)) {
      payload.system = [...(existingSystem as Array<Record<string, unknown>>), ...extraBlocks];
    } else {
      payload.system = extraBlocks;
    }
  }
  payload.messages = messages.filter((m) => !isSystemRole(m.role));
}

/**
 * Hoists the leading run of text-bearing system-role messages (everything
 * before the first real user/assistant turn) into the top-level `system`
 * parameter. Anthropic treats `messages[0]` as the initial system prompt
 * position and rejects any non-directive system-role message there ("use the
 * top-level 'system' parameter for the initial system prompt"), which is
 * exactly where the Output Styles injection lands on the mid-conversation
 * system passthrough (provider `claude` + 1M-context models). Only the leading
 * run is hoisted so genuine mid-conversation system turns keep their position
 * and cache prefix; empty (directive-only) messages in the run are left in
 * place for relocateDirectiveOnlyMessages to handle.
 */
export function hoistLeadingTextSystemMessages(
  payload: Record<string, unknown>,
  { preserveBlockMetadata = false } = {}
): void {
  if (!Array.isArray(payload.messages) || payload.messages.length === 0) return;
  const messages = payload.messages as Array<Record<string, unknown>>;
  const isSystemRole = (role: unknown): boolean =>
    typeof role === "string" &&
    (role.toLowerCase() === "system" || role.toLowerCase() === "developer");

  const blocks: Array<Record<string, unknown>> = [];
  const kept: Array<Record<string, unknown>> = [];
  let i = 0;
  for (; i < messages.length; i++) {
    const m = messages[i];
    if (m == null || typeof m !== "object" || !isSystemRole(m.role)) break;
    if (typeof m.content === "string") {
      if (m.content.length > 0) blocks.push({ type: "text", text: m.content });
      continue;
    }
    if (Array.isArray(m.content) && m.content.length > 0) {
      let hoisted = false;
      const remainder: unknown[] = [];
      for (const block of m.content as Array<Record<string, unknown>>) {
        if (block?.type === "text" && typeof block.text === "string" && block.text.length > 0) {
          blocks.push(preserveBlockMetadata ? { ...block } : { type: "text", text: block.text });
          hoisted = true;
        } else if (preserveBlockMetadata) {
          remainder.push(block);
        }
      }
      if (!hoisted) kept.push(m);
      else if (remainder.length > 0) kept.push({ ...m, content: remainder });
      continue;
    }
    kept.push(m);
  }
  if (blocks.length === 0) return;

  const existing = payload.system;
  if (typeof existing === "string" && existing.length > 0) {
    payload.system = [{ type: "text", text: existing }, ...blocks];
  } else if (Array.isArray(existing)) {
    payload.system = [...(existing as Array<Record<string, unknown>>), ...blocks];
  } else {
    payload.system = blocks;
  }
  payload.messages = [...kept, ...messages.slice(i)];
}

function isSystemTurn(message: Record<string, unknown> | null): boolean {
  return typeof message?.role === "string" && message.role.toLowerCase() === "system";
}

function hasSystemContent(content: unknown): boolean {
  if (typeof content === "string") return content.trim().length > 0;
  return (
    Array.isArray(content) &&
    content.some((block: unknown) => {
      if (!block || typeof block !== "object" || Array.isArray(block)) return false;
      const { type, text } = block as Record<string, unknown>;
      if (type === "text") return typeof text === "string" && text.trim().length > 0;
      return typeof type === "string" && type.length > 0;
    })
  );
}

const RELAY_DIRECTIVE_FIELDS = ["output_config", "thinking"] as const;

function foldRelayDirectives(
  payload: Record<string, unknown>,
  message: Record<string, unknown>
): void {
  for (const field of RELAY_DIRECTIVE_FIELDS) {
    const value = message[field];
    if (payload[field] == null && value && typeof value === "object" && !Array.isArray(value)) {
      payload[field] = { ...value };
    }
  }
}

function demoteMidConversationSystemMessages(
  payload: Record<string, unknown>,
  messages: Array<Record<string, unknown> | null>
): void {
  // Strict relays accept request-level directives but can reject an empty system turn.
  payload.messages = messages.filter((message) => {
    if (!message || !isSystemTurn(message) || hasSystemContent(message.content)) return true;
    foldRelayDirectives(payload, message);
    return false;
  });
  hoistLeadingTextSystemMessages(payload, { preserveBlockMetadata: true });
  payload.messages = (payload.messages as typeof messages).map((message) =>
    message && isSystemTurn(message) ? { ...message, role: "user" } : message
  );
}

/** Routing context of a native Claude upstream call (the target format is always Claude). */
export type SystemRoleRoute = {
  provider?: string | null;
  sourceFormat?: string | null;
  /** Per-connection overrides for plain Anthropic-compatible relays. */
  providerSpecificData?: unknown;
};

/**
 * Apply the relay's system-role policy before a Claude-format dispatch.
 * Keep and demote modes preserve the order of visible turns after the leading prompt is hoisted.
 * OpenAI developer turns always use the full hoist.
 */
export function liftSystemRoleMessages(
  payload: Record<string, unknown>,
  route?: SystemRoleRoute
): void {
  const mode = resolveClaudeMidConversationSystemPolicy({
    provider: route?.provider,
    sourceFormat: route?.sourceFormat,
    targetFormat: FORMATS.CLAUDE,
    providerSpecificData: route?.providerSpecificData,
  });
  const messages = Array.isArray(payload.messages)
    ? (payload.messages as Array<Record<string, unknown> | null>)
    : [];
  const hasDeveloperTurn = messages.some(
    (m) => typeof m?.role === "string" && m.role.toLowerCase() === "developer"
  );
  if (mode === "hoist" || hasDeveloperTurn) {
    extractSystemRoleMessages(payload);
  } else if (mode === "demote") {
    if (Array.isArray(payload.messages)) demoteMidConversationSystemMessages(payload, messages);
  } else {
    hoistLeadingTextSystemMessages(payload);
    relocateDirectiveOnlyMessages(payload);
  }
}
