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
import { detachClaudeCodeRewriteTargets } from "../../executors/claudeOauthBodyIsolation.ts";
import { relocateDirectiveOnlyMessages } from "../../services/claudeCodeConstraints.ts";
import { resolveClaudeMidConversationSystemPolicy } from "../../services/claudeMidConversationSystem.ts";
import { getSystemPromptConfig } from "../../services/systemPrompt.ts";
import { FORMATS } from "../../translator/formats.ts";
import { hoistSystemDirectiveEffort } from "../../translator/request/claude-to-openai.ts";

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
  // The payload is a shallow copy of the client body (combo legs share its messages): relocating a
  // cache_control marker writes into message blocks, so edit this payload's own copies.
  detachClaudeCodeRewriteTargets(payload);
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
 * A lifted message's own `output_config` (the directive Claude Code clients put on it) moves to
 * the top-level parameter. An explicit top-level value wins, as in extractSystemRoleMessages.
 */
function foldDirective(payload: Record<string, unknown>, message: Record<string, unknown>): void {
  const directive = message.output_config;
  if (payload.output_config != null) return;
  if (directive != null && typeof directive === "object" && !Array.isArray(directive)) {
    payload.output_config = directive;
  }
}

/** With no top-level output_config, the first directive's fields (such as `format`) become it. */
function foldFirstDirective(payload: Record<string, unknown>, messages: unknown[]): void {
  for (const message of messages as Array<Record<string, unknown> | null>) {
    if (message && isSystemOrDeveloperRole(message.role)) foldDirective(payload, message);
  }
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
export function hoistLeadingTextSystemMessages(payload: Record<string, unknown>): void {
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
      // A string-content message leaves messages[] here too, so its directive moves up as well.
      foldDirective(payload, m);
      continue;
    }
    if (Array.isArray(m.content) && m.content.length > 0) {
      let hoisted = false;
      for (const block of m.content as Array<Record<string, unknown>>) {
        if (block?.type === "text" && typeof block.text === "string" && block.text.length > 0) {
          // Keep the block's own cache_control: this run has no message ahead of it that could
          // take the marker (extractSystemRoleMessages relocates it only to a preceding one).
          blocks.push(
            block.cache_control != null
              ? { type: "text", text: block.text, cache_control: block.cache_control }
              : { type: "text", text: block.text }
          );
          hoisted = true;
        }
      }
      if (!hoisted) kept.push(m);
      else foldDirective(payload, m);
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

type ChatMessage = Record<string, unknown> & { role?: unknown; content?: unknown };
type ContentBlock = Record<string, unknown>;

/**
 * Providers whose later system turns move into the adjacent user turn instead of the end of
 * top-level `system` (#18689). GitHub Copilot's `/v1/messages` serves Claude Code, which appends
 * a system reminder after every tool_result: hoisting those grows `system` — the head of the
 * prompt — on every request, so the cached history never matches again. Whether Copilot accepts
 * `role: "system"` turns in place is unknown, so they are demoted rather than kept.
 */
const DEMOTE_MID_SYSTEM_PROVIDERS = new Set(["github"]);

function isSystemOrDeveloperRole(role: unknown): boolean {
  if (typeof role !== "string") return false;
  const normalized = role.toLowerCase();
  return normalized === "system" || normalized === "developer";
}

function contentAsBlocks(content: unknown): ContentBlock[] {
  if (typeof content === "string") {
    return content.length > 0 ? [{ type: "text", text: content }] : [];
  }
  return Array.isArray(content) ? [...(content as ContentBlock[])] : [];
}

/** Non-empty text blocks of a system turn, copied so the caller's body is never written. */
function systemTurnTextBlocks(content: unknown): ContentBlock[] {
  return contentAsBlocks(content)
    .filter(
      (block) => block?.type === "text" && typeof block.text === "string" && block.text.length > 0
    )
    .map((block) => ({ ...block }));
}

/** A copy of `user` with `blocks` at its end, or right after its leading tool_result blocks. */
function withDemotedBlocks(user: ChatMessage, blocks: ContentBlock[], atEnd: boolean): ChatMessage {
  const content = contentAsBlocks(user.content);
  let at = content.length;
  if (!atEnd) {
    at = 0;
    while (at < content.length && content[at]?.type === "tool_result") at++;
  }
  content.splice(at, 0, ...blocks);
  return { ...user, content };
}

type WaitingSystemTurn = { message: ChatMessage; blocks: ContentBlock[] };

/** Appends one system turn to the user turn before it, or queues it for the next user turn. */
function placeSystemTurn(
  payload: Record<string, unknown>,
  message: ChatMessage,
  placed: ChatMessage[],
  waiting: WaitingSystemTurn[]
): void {
  foldDirective(payload, message);
  const blocks = systemTurnTextBlocks(message.content);
  if (blocks.length === 0) return;
  const previous = placed[placed.length - 1];
  if (waiting.length === 0 && previous?.role === "user") {
    placed[placed.length - 1] = withDemotedBlocks(previous, blocks, true);
  } else {
    waiting.push({ message, blocks });
  }
}

/**
 * Moves every system/developer turn left in messages[] into the adjacent user turn as text
 * blocks (#18689), so top-level `system` and every earlier message stay byte-stable from one
 * request to the next. A turn that follows a user turn is appended to it; one that follows an
 * assistant turn goes into the next user turn after its tool_result blocks, so a tool_use is
 * still answered first. A turn with no user turn next to it keeps the legacy hoist. The caller
 * hoists the leading run first.
 */
export function demoteMidConversationSystemMessages(payload: Record<string, unknown>): void {
  if (!Array.isArray(payload.messages)) return;
  const placed: ChatMessage[] = [];
  const waiting: WaitingSystemTurn[] = [];
  for (const message of payload.messages as ChatMessage[]) {
    if (isSystemOrDeveloperRole(message?.role)) {
      placeSystemTurn(payload, message, placed, waiting);
      continue;
    }
    if (waiting.length > 0 && message?.role === "user") {
      const blocks = waiting.flatMap((entry) => entry.blocks);
      placed.push(withDemotedBlocks(message, blocks, false));
    } else {
      placed.push(...waiting.map((entry) => entry.message), message);
    }
    waiting.length = 0;
  }
  placed.push(...waiting.map((entry) => entry.message));
  payload.messages = placed;
  // A turn with no user turn next to it leaves messages[] the legacy way.
  extractSystemRoleMessages(payload);
}

function demotesMidConversationSystem(route?: SystemRoleRoute): boolean {
  return (
    route?.sourceFormat === FORMATS.CLAUDE &&
    typeof route.provider === "string" &&
    DEMOTE_MID_SYSTEM_PROVIDERS.has(route.provider)
  );
}

/** Routing context of a native Claude upstream call (the target format is always Claude). */
export type SystemRoleRoute = {
  model?: string | null;
  provider?: string | null;
  sourceFormat?: string | null;
  /** The connection's providerSpecificData (carries the keepMidConversationSystem opt-in). */
  providerSpecificData?: unknown;
  /** A forced reasoning rule set the top-level effort: a system directive must not replace it. */
  forcedEffort?: boolean;
};

const OFFICIAL_MID_SYSTEM_MODEL =
  /^claude-(?:(?:fable|mythos)-5(?:-[12])?|opus-(?:4-8|5(?:-[56])?)|sonnet-5-[56]|haiku-5-5)(?:-\d{8})?$/;

function isPlainSystemText(content: unknown): boolean {
  if (typeof content === "string") return content.trim().length > 0;
  return (
    Array.isArray(content) &&
    content.length > 0 &&
    content.every((block) => {
      const value = block as Record<string, unknown> | null;
      return (
        value?.type === "text" &&
        typeof value.text === "string" &&
        value.text.trim().length > 0 &&
        Object.keys(value).every((key) => key === "type" || key === "text")
      );
    })
  );
}

/** Preserve only the plain-text placement documented for first-party Messages API calls.
 * Keep the legacy path for global prompt overrides and unsupported message shapes. */
function canPreserveOfficialMidSystem(payload: Record<string, unknown>, route?: SystemRoleRoute) {
  if (route?.provider !== "anthropic" || route.sourceFormat !== FORMATS.CLAUDE) return false;
  const model = route.model ?? (typeof payload.model === "string" ? payload.model : "");
  if (!OFFICIAL_MID_SYSTEM_MODEL.test(model) || getSystemPromptConfig().enabled) return false;
  if (!Array.isArray(payload.messages)) return false;
  return hasSupportedOfficialSystemPlacement(payload.messages);
}

/** A content-bearing system turn must end the history or precede an assistant turn. */
function hasAllowedSystemSuccessor(messages: unknown[], index: number): boolean {
  if (index === messages.length - 1) return true;
  const next = messages[index + 1] as { role?: unknown } | null | undefined;
  return next?.role === "assistant";
}

function hasSupportedOfficialSystemPlacement(messages: unknown[]): boolean {
  let previousRole = "";
  let hasMidSystem = false;
  for (const [index, raw] of messages.entries()) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return false;
    const message = raw as Record<string, unknown>;
    const role = message.role;
    if (role !== "system") {
      if (role !== "user" && role !== "assistant") return false;
      previousRole = role;
      continue;
    }
    if (
      !isPlainSystemText(message.content) ||
      Object.keys(message).some((key) => key !== "role" && key !== "content")
    )
      return false;
    if (previousRole === "") continue;
    if (previousRole !== "user" || !hasAllowedSystemSuccessor(messages, index)) return false;
    hasMidSystem = true;
    previousRole = role;
  }
  return hasMidSystem;
}

/**
 * Picks how system/developer turns leave messages[] before a native Claude upstream call.
 * Upstreams that accept mid-conversation system turns (resolveClaudeMidConversationSystemPolicy:
 * per-connection keepMidConversationSystem opt-in) only get the leading run hoisted
 * (and directive-only messages moved off messages[0]), so later turns keep their position
 * and the cache prefix stays stable. Accepting `system` turns says nothing about OpenAI
 * `developer` turns, so a body carrying one keeps the full hoist. GitHub Copilot moves its later
 * system turns into the adjacent user turn instead (demoteMidConversationSystemMessages, #18689).
 */
export function liftSystemRoleMessages(
  payload: Record<string, unknown>,
  route?: SystemRoleRoute
): void {
  const preserveMidConversationSystem = resolveClaudeMidConversationSystemPolicy({
    provider: route?.provider,
    sourceFormat: route?.sourceFormat,
    targetFormat: FORMATS.CLAUDE,
    providerSpecificData: route?.providerSpecificData,
  });
  const messages = Array.isArray(payload.messages)
    ? (payload.messages as Array<{ role?: unknown }>)
    : [];
  const hasDeveloperTurn = messages.some(
    (m) => typeof m?.role === "string" && m.role.toLowerCase() === "developer"
  );
  if (
    !hasDeveloperTurn &&
    (preserveMidConversationSystem || canPreserveOfficialMidSystem(payload, route))
  ) {
    hoistLeadingTextSystemMessages(payload);
    relocateDirectiveOnlyMessages(payload);
    return;
  }
  // The lifts below keep an existing top-level output_config, so move the late effort up first.
  if (route?.sourceFormat === FORMATS.CLAUDE && !route.forcedEffort) {
    foldFirstDirective(payload, messages);
    Object.assign(payload, hoistSystemDirectiveEffort(payload));
  }
  if (demotesMidConversationSystem(route)) {
    hoistLeadingTextSystemMessages(payload);
    demoteMidConversationSystemMessages(payload);
    return;
  }
  extractSystemRoleMessages(payload);
}
