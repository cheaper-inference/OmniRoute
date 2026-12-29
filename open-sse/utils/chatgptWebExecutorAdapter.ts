import { createHash, randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { PROMPT_COMPACTED_HEADER } from "../config/responseHeaders.ts";
import { CHATGPT_WEB_ADAPTER_LIMITS } from "../config/webAdapterLimits.ts";
import { acquireBrowserContext, openPage, releaseBrowserContext } from "../services/browserPool.ts";
import type { ExecuteInput, ProviderCredentials } from "../executors/base.ts";
import {
  extractChatGptWebAttachmentSources,
  isChatGptWebAttachmentContentPart,
  resolveChatGptWebAttachments,
  type ChatGptWebAttachmentSource,
} from "./chatgptWebAttachments.ts";
import {
  PlaywrightChatGptWebBrowserSession,
  runChatGptWebBrowserTurn,
  type ChatGptWebBrowserSession,
  type ChatGptWebBrowserTurnRequest,
  type ChatGptWebBrowserTurnResult,
  type ChatGptWebUiSelection,
} from "./chatgptWebBrowserSession.ts";
import { parseToolCallsFromText, serializeToolsToPrompt } from "../translator/webTools.ts";

type JsonRecord = Record<string, unknown>;

/** The page every clean-room turn runs on: ChatGPT's temporary chat, which keeps no history. */
export const CHATGPT_WEB_PAGE_URL = "https://chatgpt.com/?temporary-chat=true";
const MAX_PROMPT_BYTES = 4 * 1024 * 1024;
/**
 * ChatGPT Web rejects a single composer submission that is too large ("The message you
 * submitted was too long"). Observed ceiling on a Free account: a 86k-char submission is
 * refused while ~1k works, so keep well inside it. Agentic clients routinely send a 66k-char
 * system prompt plus 19k of tool schemas, so the flattening step MUST budget, not just flatten.
 */
const DEFAULT_MAX_PROMPT_CHARS = CHATGPT_WEB_ADAPTER_LIMITS.max_prepared_prompt_characters;
const MIN_MAX_PROMPT_CHARS = 4_000;
const MAX_CONFIGURABLE_PROMPT_CHARS = 200_000;
const SYSTEM_PROMPT_BUDGET_CHARS = 4_000;
const TOOL_SYSTEM_PROMPT_BUDGET_CHARS = 1_600;
const MAX_SCALED_SYSTEM_PROMPT_BUDGET_CHARS = 12_000;
// Share of the limit the tool list is sure of when the messages to protect need more than the rest.
const TOOL_PROMPT_BUDGET_RATIO = 0.45;
// How far the tool list goes down to leave room for the protected messages. An original request
// also keeps this much before the earlier steps of the turn take space.
const MIN_SHARE_CHARS = 4_000;
const FIRST_PARTY_COOKIE_HOSTS = ["chatgpt.com", "openai.com"] as const;
const DEFAULT_CHATGPT_WEB_TURN_TIMEOUT_MS = 180_000;
// Measured live: an ordinary text turn on a Free Luna account takes 49-86s, so a
// shorter tool budget cut off legitimate tool turns before the envelope arrived.
// Tool turns keep the same ceiling as text and stay independently tunable.
const DEFAULT_CHATGPT_WEB_TOOL_TURN_TIMEOUT_MS = 180_000;
const MIN_TURN_TIMEOUT_MS = 1_000;

export interface ChatGptWebStorageCookie extends JsonRecord {
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: number;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "Strict" | "Lax" | "None";
}

export interface ChatGptWebStorageOrigin extends JsonRecord {
  origin: string;
  localStorage: Array<{ name: string; value: string }>;
}

export interface ChatGptWebStorageState {
  cookies: ChatGptWebStorageCookie[];
  origins: ChatGptWebStorageOrigin[];
}

export interface PreparedChatGptWebBrowserRequest {
  prompt: string;
  compacted?: boolean;
  selection: ChatGptWebUiSelection;
  attachments: ChatGptWebAttachmentSource[];
  tools: unknown[];
  timeoutMs: number;
}

function positiveTimeout(value: unknown, fallback: number): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) && parsed >= MIN_TURN_TIMEOUT_MS ? Math.floor(parsed) : fallback;
}

/**
 * Maximum flattened prompt size sent to ChatGPT Web. Defaults to 24,000 chars so
 * Free accounts stay safely below ChatGPT's composer rejection threshold, while
 * operators on paid tiers can raise it via CHATGPT_WEB_MAX_PROMPT_CHARS.
 * Out-of-range values (outside 4,000..200,000) fall back to 24,000.
 */
export function resolveChatGptWebMaxPromptChars(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.CHATGPT_WEB_MAX_PROMPT_CHARS;
  const parsed = typeof raw === "number" ? raw : Number(raw);
  if (
    Number.isFinite(parsed) &&
    parsed >= MIN_MAX_PROMPT_CHARS &&
    parsed <= MAX_CONFIGURABLE_PROMPT_CHARS
  ) {
    return Math.floor(parsed);
  }
  return DEFAULT_MAX_PROMPT_CHARS;
}

/**
 * Tool-emulated turns must return control to the client promptly so it can run
 * the requested tool and submit a fresh continuation. A separate environment
 * budget keeps ordinary chat backwards-compatible while letting operators tune
 * agentic requests without accepting a client-controlled timeout.
 */
export function resolveChatGptWebTurnTimeoutMs(
  tools: unknown,
  env: NodeJS.ProcessEnv = process.env
): number {
  const hasTools = Array.isArray(tools) && tools.length > 0;
  return positiveTimeout(
    hasTools ? env.CHATGPT_WEB_TOOL_TURN_TIMEOUT_MS : env.CHATGPT_WEB_TURN_TIMEOUT_MS,
    hasTools ? DEFAULT_CHATGPT_WEB_TOOL_TURN_TIMEOUT_MS : DEFAULT_CHATGPT_WEB_TURN_TIMEOUT_MS
  );
}

export interface ChatGptWebSessionFactoryInput {
  connectionId: string;
  storageState: ChatGptWebStorageState;
  selection: ChatGptWebUiSelection;
  userAgent?: string;
  locale?: string;
  timezone?: string;
  chromeExecutablePath?: string;
}

export interface ChatGptWebExecutorAdapterDeps {
  createSession?: (input: ChatGptWebSessionFactoryInput) => Promise<ChatGptWebBrowserSession>;
  runTurn?: (
    session: ChatGptWebBrowserSession,
    request: ChatGptWebBrowserTurnRequest
  ) => Promise<ChatGptWebBrowserTurnResult>;
  /** Releases a pooled browser context; replaced in tests, which supply their own sessions. */
  releaseBrowserContext?: (key: string) => Promise<void>;
  id?: () => string;
  now?: () => number;
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFirstPartyHost(value: string): boolean {
  const host = value.toLowerCase().replace(/^\./, "");
  return FIRST_PARTY_COOKIE_HOSTS.some(
    (allowed) => host === allowed || host.endsWith(`.${allowed}`)
  );
}

function validateCookie(value: unknown): asserts value is ChatGptWebStorageCookie {
  if (
    !isRecord(value) ||
    typeof value.name !== "string" ||
    !value.name ||
    typeof value.value !== "string" ||
    typeof value.domain !== "string" ||
    typeof value.path !== "string" ||
    !value.path.startsWith("/") ||
    typeof value.expires !== "number" ||
    !Number.isFinite(value.expires) ||
    typeof value.httpOnly !== "boolean" ||
    typeof value.secure !== "boolean" ||
    !["Strict", "Lax", "None"].includes(String(value.sameSite))
  ) {
    throw new Error("ChatGPT Web browser storage state contains an invalid cookie");
  }
  if (!isFirstPartyHost(value.domain)) {
    throw new Error("ChatGPT Web browser storage state contains a foreign cookie domain");
  }
}

function validateOrigin(value: unknown): asserts value is ChatGptWebStorageOrigin {
  if (!isRecord(value) || typeof value.origin !== "string" || !Array.isArray(value.localStorage)) {
    throw new Error("ChatGPT Web browser storage state contains an invalid origin");
  }
  let url: URL;
  try {
    url = new URL(value.origin);
  } catch {
    throw new Error("ChatGPT Web browser storage state contains an invalid origin");
  }
  if (url.protocol !== "https:" || !isFirstPartyHost(url.hostname)) {
    throw new Error("ChatGPT Web browser storage state contains a foreign origin");
  }
  for (const entry of value.localStorage) {
    if (!isRecord(entry) || typeof entry.name !== "string" || typeof entry.value !== "string") {
      throw new Error("ChatGPT Web browser storage state contains invalid local storage");
    }
  }
}

export function normalizeChatGptWebStorageState(value: unknown): ChatGptWebStorageState {
  if (!isRecord(value) || !Array.isArray(value.cookies) || !Array.isArray(value.origins)) {
    throw new Error("ChatGPT Web browser storage state is invalid");
  }
  for (const cookie of value.cookies) validateCookie(cookie);
  for (const origin of value.origins) validateOrigin(origin);
  const state = structuredClone(value) as unknown as ChatGptWebStorageState;
  // `__Host-` cookies must be host-only: no Domain attribute, Path=/, Secure.
  // Browsers reject them when injected with a leading-dot domain (#15500).
  for (const cookie of state.cookies) {
    if (!cookie.name.startsWith("__Host-")) continue;
    cookie.domain = cookie.domain.replace(/^\./, "");
    cookie.path = "/";
    cookie.secure = true;
  }
  return state;
}

export function chatGptWebStorageStateFromCookieHeader(raw: string): ChatGptWebStorageState {
  const header = raw.trim().replace(/^Cookie:\s*/i, "");
  if (!header) throw new Error("ChatGPT Web Cookie header is empty");

  const parts = header.split(/;\s*/);
  const cookies = parts.map((part) => {
    const separator = part.indexOf("=");
    if (separator <= 0) throw new Error("ChatGPT Web Cookie header contains an invalid cookie");
    return [part.slice(0, separator).trim(), part.slice(separator + 1)] as const;
  });

  if (!cookies.some(([name]) => /^__Secure-next-auth\.session-token(?:\.\d+)?$/.test(name))) {
    if (header.includes(";") || header.includes("=")) {
      throw new Error("ChatGPT Web Cookie header is missing __Secure-next-auth.session-token");
    }
    cookies.splice(0, cookies.length, ["__Secure-next-auth.session-token", header]);
  }

  return normalizeChatGptWebStorageState({
    cookies: cookies.map(([name, value]) => ({
      name,
      value,
      domain: ".chatgpt.com",
      path: "/",
      expires: -1,
      httpOnly: name.startsWith("__Secure-") || name.startsWith("__Host-"),
      secure: true,
      sameSite: "Lax",
    })),
    origins: [],
  });
}

function contentText(value: unknown): string {
  // OpenAI assistant messages that carry only tool_calls conventionally use
  // content: null. The call metadata is reconstructed separately below.
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (!Array.isArray(value)) {
    throw new Error("ChatGPT Web clean-room adapter supports text content only");
  }
  const parts: string[] = [];
  for (const part of value) {
    if (
      isRecord(part) &&
      (part.type === "text" || part.type === "input_text") &&
      typeof part.text === "string"
    ) {
      parts.push(part.text);
      continue;
    }
    if (isChatGptWebAttachmentContentPart(part)) continue;
    throw new Error("ChatGPT Web clean-room adapter received unsupported content");
  }
  return parts.join("");
}

function requestedToolsForTurn(body: JsonRecord): unknown[] {
  if (body.tool_choice === "none") return [];
  return Array.isArray(body.tools) ? body.tools : [];
}

function toolChoiceInstruction(value: unknown): string {
  if (value === "required" || value === "any") {
    return "A client tool is required for this turn. Emit exactly one valid <tool> block before any final answer.";
  }
  const name = requiredToolName(value);
  return name ? `This turn must invoke the client tool named ${JSON.stringify(name)}.` : "";
}

function requiredToolName(toolChoice: unknown): string | undefined {
  if (!isRecord(toolChoice) || toolChoice.type !== "function") return undefined;
  const fn = isRecord(toolChoice.function) ? toolChoice.function : toolChoice;
  return typeof fn.name === "string" && fn.name ? fn.name : undefined;
}

function hasExplicitClientToolIntent(messages: Array<{ role: string; text: string }>): boolean {
  return messages.some(
    ({ role, text }) =>
      role === "user" &&
      /\b(actual(?:ly)?|call|create|edit|execute|file|invoke|run|tool|verify|website|write|workspace)\b/i.test(
        text
      )
  );
}

/** Trim a block of text to a character budget, keeping the head and the tail. */
function clampText(text: string, budget: number): string {
  if (text.length <= budget) return text;
  if (budget <= 200) return text.slice(0, budget);
  const head = Math.floor(budget * 0.6);
  const tail = budget - head - 40;
  return `${text.slice(0, head)}\n…[trimmed ${text.length - head - tail} chars]…\n${text.slice(-tail)}`;
}

const COMPACTION_NOTE_RESERVE_CHARS = 180;
const ORIGINAL_REQUEST_LABEL = "[Original request]\n";
// Of the space still free, what the next group of protected messages is sure of, then the one after.
const NEXT_GROUP_SHARES = [0.3, 0.13];
// A shorter piece of a protected message says nothing: the message is left out instead.
const MIN_PIECE_CHARS = 60;
// A longer tool call (a file being written, for instance) counts as history, not as protected.
const SHORT_TOOL_CALL_CHARS = 1_000;

function renderTranscriptMessage({ role, text }: { role: string; text: string }): string {
  return `${role[0].toUpperCase()}${role.slice(1)}:\n${text}`;
}

function summarizeOmittedRoles(
  messages: Array<{ role: string; text: string }>,
  included: Set<number>
): string {
  const counts = new Map<string, number>();
  for (let index = 0; index < messages.length; index += 1) {
    if (included.has(index)) continue;
    const role = messages[index].role;
    counts.set(role, (counts.get(role) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([role, count]) => `${count} ${role}`)
    .join(", ");
}

/**
 * The user texts around the person's latest request. Clients send hook output and other context as
 * user messages too, before or after the request, so the whole row of user messages counts. A row
 * right after a tool result holds reminders, not the request. Without another one, the last row.
 */
function latestRequestTexts(
  messages: Array<{ role: string; text: string }>,
  userTexts: number[]
): number[] {
  const rowStart: number[] = [];
  messages.forEach(({ role }, index) => {
    const continues = role === "user" && messages[index - 1]?.role === "user";
    rowStart[index] = continues ? rowStart[index - 1] : index;
  });
  const requests = userTexts.filter((index) => messages[rowStart[index] - 1]?.role !== "tool");
  const latest = requests.at(-1) ?? userTexts.at(-1) ?? -1;
  const row = userTexts.filter((index) => rowStart[index] === rowStart[latest]);
  // Of a long row, the first text and the three newest.
  return row.length > 4 ? [row[0], ...row.slice(-3)] : row;
}

/** The latest request with its row. In a row over half the limit, the longest text gives way. */
function firstProtected(
  messages: Array<{ role: string; text: string }>,
  row: number[],
  promptBudget: number
): number[] {
  if (row.length < 2 || protectedChars(messages, row) <= promptBudget / 2) return row;
  const size = (index: number) => messages[index].text.length;
  const longest = row.reduce((best, index) => (size(index) > size(best) ? index : best));
  return row.filter((index) => index !== longest);
}

/** Where the step in progress starts: after the last reply, or at it when it is a short tool call. */
function currentStepStart(messages: Array<{ role: string; text: string }>): number {
  const last = messages.length - 1;
  const reply = messages.map(({ role }) => role).lastIndexOf("assistant");
  if (reply < 0 || reply === last) return last;
  const shortCall =
    messages[reply + 1].role === "tool" && messages[reply].text.length <= SHORT_TOOL_CALL_CHARS;
  return shortCall ? reply : reply + 1;
}

/**
 * Messages every compaction protects, in three groups, most protected first: the person's latest
 * request; the newest user texts after it and the step in progress (tool results, the images and
 * reminders that come with them); the original request.
 */
function protectedGroups(
  messages: Array<{ role: string; text: string }>,
  promptBudget: number
): number[][] {
  const userTexts = messages.flatMap(({ role, text }, index) =>
    role === "user" && text.trim() ? [index] : []
  );
  const row = latestRequestTexts(messages, userTexts);
  const lastOfRow = row.at(-1) ?? -1;
  const step = messages
    .map((_, index) => index)
    .slice(currentStepStart(messages))
    .filter((index) => index > lastOfRow || messages[index].role !== "user");
  const seen = new Set([-1]);
  return [
    firstProtected(messages, row, promptBudget),
    // A request typed over a tool result looks like a reminder, so the six newest texts stay.
    [...row, ...userTexts.filter((index) => index > lastOfRow).slice(-6), ...step],
    [originalRequestIndex(messages)],
  ].map((group) => group.filter((index) => !seen.has(index) && Boolean(seen.add(index))));
}

function originalRequestIndex(messages: Array<{ role: string; text: string }>): number {
  return messages.findIndex(({ role }) => role === "user");
}

/** The original request is labelled, unless it is also the last message. */
function protectedLabel(messages: Array<{ role: string; text: string }>, index: number): string {
  const labelled = index === originalRequestIndex(messages) && index !== messages.length - 1;
  return labelled ? ORIGINAL_REQUEST_LABEL : "";
}

/** Size of whole protected messages, with their labels and separators. */
function protectedChars(messages: Array<{ role: string; text: string }>, group: number[]): number {
  return group.reduce(
    (sum, index) =>
      sum +
      renderTranscriptMessage(messages[index]).length +
      protectedLabel(messages, index).length +
      2,
    0
  );
}

/** Splits `budget` evenly; what a short message does not need goes to the longer ones. */
function fairCaps(sizes: number[], budget: number): number[] {
  const caps: number[] = [];
  let left = budget;
  let pending = sizes.length;
  const shortestFirst = sizes.map((_, index) => index).sort((a, b) => sizes[a] - sizes[b]);
  for (const index of shortestFirst) {
    caps[index] = Math.min(sizes[index], Math.floor(left / pending));
    left -= caps[index];
    pending -= 1;
  }
  return caps;
}

/** One request on its own is sent as it is, without a role label or a compaction note. */
function isLoneRequest(messages: Array<{ role: string; text: string }>): boolean {
  return messages.length === 1 && ["user", "tool"].includes(messages[0].role);
}

/**
 * Space that keeps the protected messages and the earlier steps of this turn whole, or the whole
 * conversation when that is smaller. With `shares`, only the first group (the latest request and
 * its row) is counted whole and the other protected messages up to their share.
 */
function transcriptNeed(
  messages: Array<{ role: string; text: string }>,
  promptBudget: number,
  shares?: number[]
): number {
  if (isLoneRequest(messages)) return messages[0].text.length;
  const fullChars = messages.map(renderTranscriptMessage).join("\n\n").length;
  const groups = protectedGroups(messages, promptBudget);
  if (!shares) {
    // The earlier steps of this turn come before a longer tool list.
    const known = new Set(groups.flat());
    const turn = messages.map((_, index) => index).slice((groups[0][0] ?? -1) + 1);
    groups.push(turn.filter((index) => !known.has(index)));
  }
  const needed = groups.reduce((sum, group, position) => {
    const max = shares && position > 0 ? Math.floor(promptBudget * shares[position - 1]) : Infinity;
    return sum + Math.min(protectedChars(messages, group), max);
  }, COMPACTION_NOTE_RESERVE_CHARS);
  const least = Math.min(MIN_SHARE_CHARS, Math.floor(promptBudget / 2));
  return Math.min(fullChars, Math.max(needed, least));
}

function insertCompactionNote(
  messages: Array<{ role: string; text: string }>,
  blocks: Array<{ index: number; text: string }>,
  included: Set<number>,
  pinnedIndex: number,
  pinnedSeparately: boolean,
  pinnedWhole: boolean
): void {
  const dropped = messages.length - included.size;
  if (dropped <= 0) return;
  const roles = summarizeOmittedRoles(messages, included);
  const insertAt = pinnedSeparately
    ? blocks.findIndex((entry) => entry.index === pinnedIndex) + 1
    : 0;
  const preservedNote = pinnedWhole ? " The original request above is preserved." : "";
  blocks.splice(insertAt, 0, {
    index: -1,
    text: `[Earlier conversation compacted: ${dropped} message(s) omitted (${roles}).${preservedNote}]`,
  });
}

/**
 * Keep the most recent turns intact and summarise older ones. Conversation history is not
 * replayed verbatim because ChatGPT Web has no per-request token budget we can raise — the
 * client resent history has to be compacted between turns.
 */
function compactTranscript(
  messages: Array<{ role: string; text: string }>,
  budget: number,
  promptBudget: number
): { transcript: string; compacted: boolean } {
  const plain = messages.map(renderTranscriptMessage).join("\n\n");
  // Fast path: nothing to compact, so leave the transcript byte-identical to the original
  // flattening (callers and tests rely on that exact shape).
  if (plain.length <= budget) return { transcript: plain, compacted: false };

  const included = new Set<number>();
  const blocks: Array<{ index: number; text: string }> = [];
  let left = budget - COMPACTION_NOTE_RESERVE_CHARS;
  const add = (index: number, text: string) => {
    blocks.push({ index, text });
    included.add(index);
    left -= text.length + 2;
  };

  const groups = protectedGroups(messages, promptBudget);
  /** What the groups after `position` are sure of. */
  const keptAfter = (position: number) =>
    groups.slice(position + 1).reduce((sum, group, distance) => {
      const share = Math.floor(left * NEXT_GROUP_SHARES[distance]);
      return sum + Math.min(protectedChars(messages, group), share);
    }, 0);
  const pinnedIndex = originalRequestIndex(messages);
  let pinnedWhole = false;
  const protect = (position: number) => {
    const group = groups[position];
    const sizes = group.map((index) => protectedChars(messages, [index]));
    const caps = fairCaps(sizes, left - keptAfter(position));
    group.forEach((index, entry) => {
      const whole = caps[entry] === sizes[entry];
      if (index === pinnedIndex) pinnedWhole = whole;
      if (!whole && caps[entry] < MIN_PIECE_CHARS) return;
      const label = protectedLabel(messages, index);
      const raw = renderTranscriptMessage(messages[index]);
      add(index, `${label}${clampText(raw, caps[entry] - label.length - 2)}`);
    });
  };
  /** Adds the messages from `from` on that fit whole, newest first, leaving `kept` free. */
  const addWhole = (from: number, kept: number) => {
    for (let index = messages.length - 1; index >= from; index -= 1) {
      const block = renderTranscriptMessage(messages[index]);
      if (!included.has(index) && block.length + 2 <= left - kept) add(index, block);
    }
  };

  protect(0);
  protect(1);
  // The earlier steps of this turn matter more than the end of a long original request.
  const originalKept = Math.min(protectedChars(messages, groups[2]), MIN_SHARE_CHARS);
  addWhole((groups[0][0] ?? -1) + 1, Math.max(keptAfter(1), originalKept));
  protect(2);
  addWhole(0, 0);

  blocks.sort((a, b) => a.index - b.index);
  const pinnedSeparately = included.has(pinnedIndex) && pinnedIndex !== messages.length - 1;
  insertCompactionNote(
    messages,
    blocks,
    included,
    pinnedIndex,
    pinnedSeparately,
    pinnedSeparately && pinnedWhole
  );
  return { transcript: blocks.map(({ text }) => text).join("\n\n"), compacted: true };
}

/** Flattens one OpenAI chat message (text, assistant tool requests, tool results) to prompt text. */
function normalizePromptMessage(value: unknown): { role: string; text: string } {
  if (!isRecord(value) || typeof value.role !== "string") {
    throw new Error("ChatGPT Web clean-room adapter received an invalid message");
  }
  if (!["system", "developer", "user", "assistant", "tool"].includes(value.role)) {
    throw new Error("ChatGPT Web clean-room adapter does not support tool messages yet");
  }
  const text = contentText(value.content);
  const toolCalls = Array.isArray(value.tool_calls)
    ? value.tool_calls
        .filter(isRecord)
        .map((call) => {
          const fn = isRecord(call.function) ? call.function : call;
          const name = typeof fn.name === "string" ? fn.name : "";
          const args =
            typeof fn.arguments === "string" ? fn.arguments : JSON.stringify(fn.arguments ?? {});
          const id = typeof call.id === "string" ? call.id : "unknown";
          return name ? `Assistant tool request (${id}) ${name}: ${args}` : "";
        })
        .filter(Boolean)
        .join("\n")
    : "";
  const toolResult =
    value.role === "tool"
      ? `Tool result${typeof value.tool_call_id === "string" ? ` (${value.tool_call_id})` : ""}: ${text || "(no output)"}`
      : "";
  return { role: value.role, text: [toolResult || text, toolCalls].filter(Boolean).join("\n") };
}

/**
 * The tool list with the longest descriptions that fit. Past the last limit it has no descriptions,
 * and definitions are left out whole only when it still does not fit.
 */
function fitToolPrompt(
  tools: unknown[],
  budget: number,
  requiredTool: string | undefined,
  descriptionLimits: number[]
): string {
  for (const descriptionMaxChars of descriptionLimits) {
    const prompt = serializeToolsToPrompt(tools, { descriptionMaxChars });
    if (prompt.length <= budget) return prompt;
  }
  return serializeToolsToPrompt(tools, {
    descriptionMaxChars: 0,
    maxChars: budget,
    requiredTool,
  });
}

/**
 * Splits `available` between the conversation and the tool list. The protected messages and the
 * earlier steps of this turn come first, then the tool list, then the rest of the history. When the
 * first two do not fit together, the list is sure of at most TOOL_PROMPT_BUDGET_RATIO of the limit.
 * It goes down to MIN_SHARE_CHARS to make room for the whole latest request and for the share of
 * the other protected messages.
 */
function fitConversationAndTools(
  messages: Array<{ role: string; text: string }>,
  tools: unknown[],
  available: number,
  promptBudget: number,
  requiredTool: string | undefined
): { transcript: string; toolPrompt: string; compacted: boolean } {
  const alone = isLoneRequest(messages);
  const need = transcriptNeed(messages, promptBudget);
  const full = serializeToolsToPrompt(tools, { descriptionMaxChars: 360 });
  // The blank line between the two is there only when there is a list.
  const room = full ? available - 2 : available;
  const besideLatest = room - transcriptNeed(messages, promptBudget, NEXT_GROUP_SHARES);
  const ratio = Math.floor(promptBudget * TOOL_PROMPT_BUDGET_RATIO);
  const share = Math.max(room - need, Math.min(ratio, Math.max(besideLatest, MIN_SHARE_CHARS)));
  // A list over its ratio starts with short descriptions, so that long ones do not take the place
  // of older messages. It gets them back below when there is space left.
  const planned =
    full.length <= Math.min(room - need, ratio)
      ? full
      : fitToolPrompt(tools, share, requiredTool, [60]);
  const transcriptBudget = room - planned.length;
  const { transcript, compacted } = alone
    ? {
        transcript: clampText(messages[0].text, transcriptBudget),
        compacted: need > transcriptBudget,
      }
    : compactTranscript(messages, transcriptBudget, promptBudget);
  // Whole messages rarely fill their space to the end: the tool list takes what they left.
  const toolPrompt =
    planned === full
      ? full
      : fitToolPrompt(tools, room - transcript.length, requiredTool, [360, 60]);
  return { transcript, toolPrompt, compacted: compacted || toolPrompt !== full };
}

/**
 * System/developer text is advisory, so it is capped before anything is measured: budgeting
 * against its original size would trim tool definitions that still fit.
 */
function trimSystemMessages(
  messages: Array<{ role: string; text: string }>,
  tools: unknown[],
  maxPromptChars: number
): { messages: Array<{ role: string; text: string }>; trimmed: boolean } {
  const scale = Math.max(1, maxPromptChars / DEFAULT_MAX_PROMPT_CHARS);
  const baseSystemBudget =
    tools.length > 0 ? TOOL_SYSTEM_PROMPT_BUDGET_CHARS : SYSTEM_PROMPT_BUDGET_CHARS;
  const systemPromptBudget = Math.min(
    MAX_SCALED_SYSTEM_PROMPT_BUDGET_CHARS,
    Math.floor(baseSystemBudget * scale)
  );
  const normalized = messages.map(({ role, text }) =>
    role === "system" || role === "developer"
      ? { role, text: clampText(text, systemPromptBudget) }
      : { role, text }
  );
  return {
    messages: normalized,
    trimmed: normalized.some(({ text }, i) => text !== messages[i].text),
  };
}

/** Size of the non-empty blocks once appended to the prompt, blank lines included. */
function blockChars(blocks: string[]): number {
  return blocks.filter(Boolean).reduce((sum, block) => sum + block.length + 2, 0);
}

/** `reserveChars` is the space the caller needs for text it appends to the finished prompt. */
function buildPrompt(
  body: JsonRecord,
  tools: unknown[],
  maxPromptChars: number,
  reserveChars: number
): { prompt: string; compacted: boolean } {
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    throw new Error("ChatGPT Web clean-room adapter requires messages");
  }
  const promptBudget = maxPromptChars - reserveChars;
  const { messages, trimmed } = trimSystemMessages(
    body.messages.map(normalizePromptMessage),
    tools,
    promptBudget
  );
  // The keyword heuristic only forces the FIRST tool call for the latest user request.
  // Once that request already has a tool result, forcing another <tool> block contradicts
  // the continuation checkpoint ("…or give the final answer") and pushes the model into a
  // spurious extra call. An explicit tool_choice still applies on every turn.
  const lastUserIndex = messages.map(({ role }) => role).lastIndexOf("user");
  const latestRequestHasToolResult = messages
    .slice(lastUserIndex + 1)
    .some(({ role }) => role === "tool");
  const continuationCheckpoint = latestRequestHasToolResult
    ? "Continue from the tool results above. Do not repeat a successful tool call; perform the next required step or give the final answer."
    : "";
  const forcedToolInstruction =
    toolChoiceInstruction(body.tool_choice) ||
    (body.tool_choice !== "none" &&
    !latestRequestHasToolResult &&
    hasExplicitClientToolIntent(messages)
      ? "The user's request explicitly requires workspace action. This turn MUST emit exactly one valid <tool> block for the next required client tool call before any prose. Do not claim that an action was completed; emit the tool call now."
      : "");
  // A lone message is not compacted: refuse one that cannot fit instead of cutting most of it.
  // The reserve is left out: a message accepted on the first attempt must not fail the retry.
  if (isLoneRequest(messages) && messages[0].text.length > maxPromptChars) {
    throw new Error(
      `ChatGPT Web clean-room adapter prompt is too large (${messages[0].text.length} chars, limit ${maxPromptChars})`
    );
  }
  // What is left for the conversation and the tool list.
  const available = promptBudget - blockChars([continuationCheckpoint, forcedToolInstruction]);
  const { transcript, toolPrompt, compacted } = fitConversationAndTools(
    messages,
    tools,
    available,
    promptBudget,
    requiredToolName(body.tool_choice)
  );
  const promptWithTools = [transcript, toolPrompt, continuationCheckpoint, forcedToolInstruction]
    .filter(Boolean)
    .join("\n\n");
  return finalizePrompt(promptWithTools, compacted || trimmed, promptBudget);
}

function finalizePrompt(
  promptWithTools: string,
  compacted: boolean,
  maxPromptChars: number
): { prompt: string; compacted: boolean } {
  if (!promptWithTools.trim())
    throw new Error("ChatGPT Web clean-room adapter requires non-empty text");
  if (promptWithTools.length > maxPromptChars) {
    return { prompt: clampText(promptWithTools, maxPromptChars), compacted: true };
  }
  if (new TextEncoder().encode(promptWithTools).byteLength > MAX_PROMPT_BYTES) {
    throw new Error("ChatGPT Web clean-room adapter prompt is too large");
  }
  return { prompt: promptWithTools, compacted };
}

function reasoningEffort(body: JsonRecord): string | null {
  if (typeof body.reasoning_effort === "string") return body.reasoning_effort.toLowerCase();
  if (isRecord(body.reasoning) && typeof body.reasoning.effort === "string") {
    return body.reasoning.effort.toLowerCase();
  }
  return null;
}

function effortIndex(effort: string | null): 0 | 1 | 2 | 3 {
  if (effort === null || effort === "medium") return 1;
  if (["none", "off", "minimal", "low"].includes(effort)) return 0;
  if (effort === "high") return 2;
  if (effort === "xhigh" || effort === "max") return 3;
  throw new Error(`ChatGPT Web clean-room adapter does not support reasoning effort ${effort}`);
}

function normalizedModel(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^chatgpt-web\//, "")
    .replace(/^cgpt-web\//, "")
    .replace(/\./g, "-");
}

function resolveSelection(model: string, body: JsonRecord): ChatGptWebUiSelection {
  const normalized = normalizedModel(model);
  if (normalized === "gpt-5-6-luna-free") {
    return { kind: "free", thinkEnabled: false };
  }
  if (normalized === "gpt-5-6-luna-free-thinking") {
    return { kind: "free", thinkEnabled: true };
  }
  if (normalized === "gpt-6-pro") {
    return { kind: "picker", modelLabel: "GPT-6 Sol", effortIndex: 4 };
  }
  if (normalized === "gpt-6-instant" || normalized === "gpt-6") {
    return { kind: "picker", modelLabel: "GPT-6 Sol", effortIndex: 0 };
  }
  if (["gpt-6-thinking", "gpt-6-sol"].includes(normalized)) {
    return {
      kind: "picker",
      modelLabel: "GPT-6 Sol",
      effortIndex: effortIndex(reasoningEffort(body)),
    };
  }
  if (normalized === "gpt-5-6-pro") {
    return { kind: "picker", modelLabel: "GPT-5.6 Sol", effortIndex: 4 };
  }
  if (normalized === "gpt-5-6-instant" || normalized === "gpt-5-6") {
    return { kind: "picker", modelLabel: "GPT-5.6 Sol", effortIndex: 0 };
  }
  if (["gpt-5-6-thinking", "gpt-5-6-sol"].includes(normalized)) {
    return {
      kind: "picker",
      modelLabel: "GPT-5.6 Sol",
      effortIndex: effortIndex(reasoningEffort(body)),
    };
  }
  if (normalized === "gpt-5-5-pro") {
    return { kind: "picker", modelLabel: "GPT-5.5", effortIndex: 4 };
  }
  if (normalized === "gpt-5-5-instant") {
    return { kind: "picker", modelLabel: "GPT-5.5", effortIndex: 0 };
  }
  if (["gpt-5-5", "gpt-5-5-thinking"].includes(normalized)) {
    return {
      kind: "picker",
      modelLabel: "GPT-5.5",
      effortIndex: effortIndex(reasoningEffort(body)),
    };
  }
  throw new Error(`ChatGPT Web clean-room adapter received an unsupported model: ${model}`);
}

export function prepareChatGptWebBrowserRequest(
  model: string,
  body: unknown,
  env: NodeJS.ProcessEnv = process.env
): PreparedChatGptWebBrowserRequest {
  if (!isRecord(body)) throw new Error("ChatGPT Web clean-room adapter requires an object body");
  const tools = requestedToolsForTurn(body);
  const maxPromptChars = resolveChatGptWebMaxPromptChars(env);
  const { prompt, compacted } = buildPrompt(body, tools, maxPromptChars, 0);
  const attachments = extractChatGptWebAttachmentSources(
    body.messages as Array<{ role?: string; content?: unknown }>
  );
  return {
    prompt,
    ...(compacted && { compacted }),
    selection: resolveSelection(model, body),
    attachments,
    tools,
    timeoutMs: resolveChatGptWebTurnTimeoutMs(tools, env),
  };
}

function readStorageState(credentials: ProviderCredentials): ChatGptWebStorageState {
  const providerData = credentials.providerSpecificData;
  const raw = providerData?.storageState ?? credentials.apiKey;
  if (typeof raw === "string") {
    try {
      return normalizeChatGptWebStorageState(JSON.parse(raw) as unknown);
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error("ChatGPT Web browser storage state JSON is invalid");
      }
      throw error;
    }
  }
  return normalizeChatGptWebStorageState(raw);
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function resolveChatGptWebChromeExecutable(
  explicit?: string,
  deps: {
    env?: NodeJS.ProcessEnv;
    exists?: (path: string) => boolean;
  } = {}
): string | undefined {
  const env = deps.env ?? process.env;
  const exists = deps.exists ?? existsSync;
  // Only the operator chooses the browser (see detectChromeExecutable in
  // executors/chatgpt-web-codex.ts): `explicit` is stored connection data and may only
  // select one of these, never name another program on the host.
  const operatorChoices = [
    env.CHATGPT_WEB_CHROME_PATH,
    env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    ...(env.PROGRAMFILES
      ? [join(env.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe")]
      : []),
    ...(env["PROGRAMFILES(X86)"]
      ? [join(env["PROGRAMFILES(X86)"], "Google", "Chrome", "Application", "chrome.exe")]
      : []),
    ...(env.LOCALAPPDATA
      ? [join(env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe")]
      : []),
  ]
    .map((candidate) => candidate?.trim())
    .filter((candidate): candidate is string => Boolean(candidate));
  const preferred = explicit?.trim();
  const candidates =
    preferred && operatorChoices.includes(preferred)
      ? [preferred, ...operatorChoices]
      : operatorChoices;
  return candidates.find((candidate) => exists(candidate));
}

/**
 * ChatGPT Web runs on servers without a display, where a headed Chromium either
 * cannot start or leaves a visible window on the operator's desktop. Headless is
 * therefore the default; set `CHATGPT_WEB_HEADLESS=0` to force a windowed browser
 * for accounts whose first-party challenge rejects headless mode.
 */
export function resolveChatGptWebHeadless(env: NodeJS.ProcessEnv = process.env): boolean {
  const raw = env.CHATGPT_WEB_HEADLESS;
  if (raw === undefined || raw.trim() === "") return true;
  return !/^(?:0|false|no|off|headed)$/i.test(raw.trim());
}

/**
 * Bound browser acquisition. A launch/warmup that never settles must not consume
 * the request-queue execution deadline (600s by default) — the client would get an
 * opaque 504 with no completion. This keeps the failure local, fast and classifiable.
 */
export function resolveChatGptWebBrowserAcquireTimeoutMs(
  env: NodeJS.ProcessEnv = process.env
): number {
  return positiveTimeout(env.CHATGPT_WEB_BROWSER_ACQUIRE_TIMEOUT_MS, 45_000);
}

interface ChatGptWebSessionHandle {
  session: ChatGptWebBrowserSession;
  close(): Promise<void>;
}

async function acquireSessionPage(
  input: ChatGptWebSessionFactoryInput,
  digest: string,
  headless: boolean
): Promise<ChatGptWebSessionHandle> {
  const timeoutMs = resolveChatGptWebBrowserAcquireTimeoutMs();
  let timer: NodeJS.Timeout | undefined;
  try {
    const acquire = (async () => {
      const pooled = await acquireBrowserContext(`chatgpt-web-cleanroom:${digest}`, {
        cookieDomain: "chatgpt.com",
        storageState: input.storageState,
        userAgent: input.userAgent,
        locale: input.locale,
        timezone: input.timezone,
        proxyProviderKey: "chatgpt-web",
        warmupUrl: CHATGPT_WEB_PAGE_URL,
        headless,
        executablePath: input.chromeExecutablePath,
      });
      // A dedicated page per turn. Reusing one page across turns raced with the SPA's own
      // navigation between turns, which destroyed in-flight `page.evaluate` calls
      // ("Execution context was destroyed, most likely because of a navigation") and left the
      // composer unable to accept text. The pooled *context* still keeps cookies and warm state.
      return openPage(pooled);
    })();
    const timeout = new Promise<never>((_, reject) => {
      // Deliberately NOT unref'd: this bound must fire even when the pending browser
      // work holds no active libuv handle — an unresolved CDP call settles nothing,
      // so an unref'd timer lets the process exit silently instead of surfacing it.
      timer = setTimeout(() => {
        // A late page has no request to own its cleanup.
        void acquire.then((page) => page.close()).catch(() => {});
        reject(
          new Error(
            `ChatGPT Web browser launch timed out after ${timeoutMs}ms ` +
              `(headless=${headless}). The browser could not be started or reach chatgpt.com.`
          )
        );
      }, timeoutMs);
    });
    const page = await Promise.race([acquire, timeout]);
    const session = new PlaywrightChatGptWebBrowserSession(page, {
      pageUrl: CHATGPT_WEB_PAGE_URL,
      selection: input.selection,
    });
    return { session, close: () => page.close().catch(() => {}) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function acquireTurnSession(
  input: ChatGptWebSessionFactoryInput,
  digest: string,
  createSession: ChatGptWebExecutorAdapterDeps["createSession"]
): Promise<ChatGptWebSessionHandle> {
  if (createSession) return { session: await createSession(input), async close() {} };
  return acquireSessionPage(input, digest, resolveChatGptWebHeadless());
}

const SESSION_COOKIE = /^__Secure-next-auth\.session-token(?:\.\d+)?$/;
const MAX_RENEWED_LOGINS = 200;
/** Digest of a renewed login -> digest its browser context was opened under. */
const renewedLogins = new Map<string, string>();

function sessionCookieValues(cookies: { name: string; value: string }[]): string {
  return cookies
    .filter(({ name }) => SESSION_COOKIE.test(name))
    .map(({ name, value }) => `${name}=${value}`)
    .sort()
    .join(";");
}

/** The login the connection is expected to hold now: the one this turn opened or last saved. */
type StoredLogin = { apiKey: string } | { providerSpecificData: Record<string, unknown> };

function openedStoredLogin(credentials: ExecuteInput["credentials"]): StoredLogin {
  const providerData = credentials.providerSpecificData;
  return providerData?.storageState
    ? { providerSpecificData: providerData }
    : { apiKey: credentials.apiKey ?? "" };
}

/**
 * ChatGPT renews the session cookie while its page is used. Save the renewed login: reopening the
 * original one again and again ends with ChatGPT signing the account out. Never fails the turn.
 * The save is fenced by the login the connection is expected to hold, so it cannot replace one
 * saved by someone else meanwhile. Returns the renewed login, or null when nothing was renewed.
 */
async function persistRenewedLogin(
  session: ChatGptWebBrowserSession,
  opened: ChatGptWebSessionFactoryInput,
  stored: StoredLogin,
  poolDigest: string,
  input: Pick<ExecuteInput, "onCredentialsRefreshed">
): Promise<ChatGptWebStorageState | null> {
  if (!input.onCredentialsRefreshed || !session.readCookies) return null;
  try {
    const cookies = (await session.readCookies())?.filter(({ domain }) => isFirstPartyHost(domain));
    if (!cookies) return null;
    const renewed = sessionCookieValues(cookies);
    if (!renewed || renewed === sessionCookieValues(opened.storageState.cookies)) return null;
    const state = normalizeChatGptWebStorageState({
      cookies: cookies.map(
        ({ name, value, domain, path, expires, httpOnly, secure, sameSite }) => ({
          name,
          value,
          domain,
          path,
          expires,
          httpOnly,
          secure,
          sameSite,
        })
      ),
      origins: opened.storageState.origins,
    });
    // The next request carries the renewed login; keep it on the context that is already open.
    renewedLogins.set(rawPoolDigest({ ...opened, storageState: state }), poolDigest);
    for (const oldest of renewedLogins.keys()) {
      if (renewedLogins.size <= MAX_RENEWED_LOGINS) break;
      renewedLogins.delete(oldest);
    }
    await input.onCredentialsRefreshed(
      "providerSpecificData" in stored
        ? {
            providerSpecificData: { ...stored.providerSpecificData, storageState: state },
            expectedProviderSpecificData: stored.providerSpecificData,
          }
        : { apiKey: JSON.stringify(state), expectedApiKey: stored.apiKey }
    );
    return state;
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.warn(`[chatgpt-web] renewed login not saved: ${reason}`);
    return null;
  }
}

/** What a turn carries between its attempts so a renewed login opens the next one. */
interface RenewedLoginState {
  sessionInput: ChatGptWebSessionFactoryInput;
  poolDigest: string;
  stored: StoredLogin;
  input: Pick<ExecuteInput, "onCredentialsRefreshed">;
}

/** Save the login the page renewed and make it the one the next attempt opens with. */
async function keepRenewedLogin(
  state: RenewedLoginState,
  session: ChatGptWebBrowserSession
): Promise<void> {
  const renewed = await persistRenewedLogin(
    session,
    state.sessionInput,
    state.stored,
    state.poolDigest,
    state.input
  );
  if (!renewed) return;
  state.sessionInput.storageState = renewed;
  state.stored =
    "providerSpecificData" in state.stored
      ? { providerSpecificData: { ...state.stored.providerSpecificData, storageState: renewed } }
      : { apiKey: JSON.stringify(renewed) };
}

export function chatGptWebPoolDigest(input: ChatGptWebSessionFactoryInput): string {
  const digest = rawPoolDigest(input);
  return renewedLogins.get(digest) ?? digest;
}

function rawPoolDigest(input: ChatGptWebSessionFactoryInput): string {
  return createHash("sha256")
    .update(input.connectionId)
    .update("\0")
    .update(JSON.stringify(input.storageState))
    .digest("hex");
}

/**
 * ChatGPT intermittently answers `/f/conversation` with a redirect to the app root,
 * so the "response" is the ~600KB SPA shell instead of an SSE stream (observed
 * alternating with healthy turns on the same account, seconds apart). A pooled page
 * can stay in that state, so the recovery is a fresh context plus one retry rather
 * than failing the request outright.
 */
export function isRetryableChatGptWebHandshake(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return /non-SSE response|assistant document is incomplete|conversation returned an invalid response|conversation request scope is unavailable|request module was not loaded|bridge did not initialize|sentinel headers are unavailable|assistant response stayed empty|assistant response never started|ChatGPT Web is signed out/i.test(
    message
  );
}

/**
 * The web model sometimes *narrates* the tool flow instead of emitting the envelope —
 * observed live: `finish_reason: "stop"` with "Done. I inspected the workspace, created
 * /tmp/opencode/index.html, and verified …" while no tool ran. The agentic client trusts that
 * text and stops, so the task silently does nothing. Detect that shape and re-issue the turn
 * once with a corrective instruction.
 */
export function shouldRetryWithToolReminder(
  result: Pick<ChatGptWebBrowserTurnResult, "text" | "toolCalls">,
  tools: unknown,
  messages?: unknown
): boolean {
  if (!Array.isArray(tools) || tools.length === 0) return false;
  if (result.toolCalls?.length) return false;
  const text = typeof result.text === "string" ? result.text : "";
  if (!text.trim()) return false;
  // A real envelope is handled by the parser downstream; never nudge on top of one. A closed
  // block is required: prose that merely names the protocol ("I can't emit the required
  // workspace <tool> protocol") is exactly the refusal this predicate must catch.
  if (/<tool>[\s\S]*<\/tool>|<tool_call>[\s\S]*<\/tool_call>/i.test(text)) return false;

  const { hasToolExchange, writeHappened } = summarizeToolHistory(messages);
  if (hasToolExchange && writeHappened) {
    // The work is done: any prose here is a completion summary, and nudging it only costs
    // another tool round trip.
    return false;
  }

  // Any reply that talks ABOUT the client tools (or the tool protocol) instead of emitting an
  // envelope is a miss. Enumerating refusal phrasings was whack-a-mole — two captures alone were
  // "the client-side workspace tool isn't available in my current tool registry" and "I can't
  // emit the required workspace <tool> protocol from this interface". A bare mention is the
  // signal; the post-success guard above still suppresses nudges once a write has landed.
  if (/\btools?\b|tool_call/i.test(text)) return true;

  // A claim of file work that no tool result supports is the miss we must correct.
  if (
    /\b(created|built|wrote|written|saved|updated|added|verified)\b[^.]*\b(file|page|index\.html|html|script)\b/i.test(
      text
    )
  ) {
    return !writeHappened;
  }

  if (isRefusedOrHijackedInvocation(text, hasToolExchange)) return true;

  return mentionsRequestedTool(text, tools);
}

/** Whether the history already holds a tool exchange, and whether a write actually landed. */
function summarizeToolHistory(messages: unknown): {
  hasToolExchange: boolean;
  writeHappened: boolean;
} {
  const history = Array.isArray(messages) ? messages : [];
  const hasToolExchange = history.some(
    (message) =>
      isRecord(message) &&
      (message.role === "tool" ||
        (message.role === "assistant" &&
          Array.isArray(message.tool_calls) &&
          message.tool_calls.length > 0))
  );
  const toolResults = history
    .filter((message) => isRecord(message) && message.role === "tool")
    .map((message) => contentText((message as { content?: unknown }).content));
  // Did a write ACTUALLY land? Without this the model's "Created index.html …" after a merely
  // read-only inspection (glob → "No files found") went uncorrected and the task silently
  // failed; but nudging every claim after a successful write produced a ~25-minute verify-loop.
  const writeHappened = toolResults.some((value) =>
    /updated the following files|applied patch|success.*(created|added|updated|wrote)|(created|added|updated|wrote).*success/i.test(
      value
    )
  );
  return { hasToolExchange, writeHappened };
}

/** A refused/failed invocation, or (before any tool ran) ChatGPT's built-in features taking over. */
function isRefusedOrHijackedInvocation(text: string, hasToolExchange: boolean): boolean {
  if (hasToolExchange) {
    return /\b(not accepted|invocation failed|couldn['’]t complete|could not complete|unable to execute|unable to perform)\b/i.test(
      text
    );
  }
  // Before any tool has run, the remaining misses are a refused invocation and ChatGPT's own
  // built-in features taking over ("Data analysis isn't available right now").
  return (
    /\b(invoke|invoked|invocation|tool call|apply_patch|couldn['’]t complete|cannot complete|unable to complete|unable to execute|unable to perform|not accepted)\b/i.test(
      text
    ) || /\b(data analysis|canvas|browsing|code interpreter)\b/i.test(text)
  );
}

/** True when the reply names one of the client tools it was offered. */
function mentionsRequestedTool(text: string, tools: unknown): boolean {
  const names = (Array.isArray(tools) ? tools : [])
    .map((tool) =>
      typeof (tool as { function?: { name?: unknown } })?.function?.name === "string"
        ? String((tool as { function: { name: string } }).function.name)
        : ""
    )
    .filter(Boolean);
  return names.some((name) => new RegExp(`\\b${name}\\b`, "i").test(text));
}

export const TOOL_REMINDER_PROMPT =
  "\n\nIMPORTANT: your last reply did not contain a <tool>{...}</tool> block. Do not describe " +
  "actions, do not ask whether to proceed, and do not offer or discuss ChatGPT built-in features " +
  "(data analysis, canvas, browsing). Respond now with exactly one <tool>{...}</tool> block for the " +
  "next required action, using only the client tools listed above. Only if no tool is genuinely " +
  "required, answer normally without claiming that any tool ran.";

export function buildChatGptWebOpenAiResponse(
  model: string,
  result: ChatGptWebBrowserTurnResult,
  stream: boolean,
  metadata: { id?: string; created?: number; tools?: unknown[] } = {}
): Response {
  const id = metadata.id ?? `chatcmpl-${randomUUID()}`;
  const created = metadata.created ?? Math.floor(Date.now() / 1000);
  const parsed = parseToolCallsFromText(result.text, id, metadata.tools);
  const toolCalls = result.toolCalls?.length ? result.toolCalls : (parsed.toolCalls ?? []);
  const content = result.toolCalls?.length ? result.text : parsed.content;
  if (!stream) {
    return Response.json({
      id,
      object: "chat.completion",
      created,
      model,
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: toolCalls.length ? null : content,
            ...(toolCalls.length ? { tool_calls: toolCalls } : {}),
          },
          finish_reason: toolCalls.length ? "tool_calls" : "stop",
        },
      ],
    });
  }

  const chunks = [
    {
      id,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }],
    },
    {
      id,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [
        {
          index: 0,
          delta: toolCalls.length
            ? { tool_calls: toolCalls.map((call, index) => ({ ...call, index })) }
            : { content },
          finish_reason: null,
        },
      ],
    },
    {
      id,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [{ index: 0, delta: {}, finish_reason: toolCalls.length ? "tool_calls" : "stop" }],
    },
  ];
  return new Response(
    chunks.map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("") + "data: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream; charset=utf-8" } }
  );
}

/**
 * One ChatGPT Web UI session per pooled browser context. An OpenAI-compatible client (OpenCode)
 * fires its title request alongside the main turn, so two requests opened their own page in the
 * SAME shared context; ChatGPT's SPA navigation then clobbered the sibling's composer. Observed
 * live: whichever request lost the race failed with `ChatGPT Web composer did not accept the
 * prompt` after both insert retries, because the reload-retry raced the sibling too. Turns are
 * therefore serialized per context — and the context may only be dropped by the request holding
 * it, so a retry cannot yank the browser out from under a concurrent turn.
 */
const contextTurnQueues = new Map<string, Promise<void>>();

async function withContextTurnLock<T>(key: string, task: () => Promise<T>): Promise<T> {
  const previous = contextTurnQueues.get(key) ?? Promise.resolve();
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const queued = previous.then(() => gate);
  contextTurnQueues.set(key, queued);
  // A failed predecessor must not poison the queue for everyone behind it.
  await previous.catch(() => {});
  try {
    return await task();
  } finally {
    release();
    if (contextTurnQueues.get(key) === queued) contextTurnQueues.delete(key);
  }
}

function buildSuccessfulTurnResponse(
  input: Pick<ExecuteInput, "model" | "stream">,
  result: ChatGptWebBrowserTurnResult,
  tools: unknown[],
  compacted: boolean | undefined,
  deps: ChatGptWebExecutorAdapterDeps
): Response {
  const response = buildChatGptWebOpenAiResponse(input.model, result, input.stream, {
    id: deps.id?.(),
    created: deps.now ? Math.floor(deps.now() / 1000) : undefined,
    tools,
  });
  if (compacted) response.headers.set(PROMPT_COMPACTED_HEADER, "true");
  return response;
}

/** What a browser session is opened with for one connection and model selection. */
function sessionFactoryInput(
  credentials: ExecuteInput["credentials"],
  selection: ChatGptWebUiSelection
): ChatGptWebSessionFactoryInput {
  const connectionId = optionalString(credentials.connectionId);
  if (!connectionId) throw new Error("ChatGPT Web clean-room adapter requires a connection ID");
  const providerData = credentials.providerSpecificData;
  return {
    connectionId,
    storageState: readStorageState(credentials),
    selection,
    userAgent: optionalString(providerData?.customUserAgent),
    locale: optionalString(providerData?.locale),
    timezone: optionalString(providerData?.timezone),
    chromeExecutablePath: resolveChatGptWebChromeExecutable(
      optionalString(providerData?.chromeExecutablePath)
    ),
  };
}

export async function executeChatGptWebCleanRoom(
  input: Pick<
    ExecuteInput,
    "model" | "body" | "stream" | "credentials" | "signal" | "onCredentialsRefreshed"
  >,
  deps: ChatGptWebExecutorAdapterDeps = {}
): Promise<Response> {
  const prepared = prepareChatGptWebBrowserRequest(input.model, input.body);
  const originalMessages = isRecord(input.body) ? input.body.messages : undefined;
  const attachments = await resolveChatGptWebAttachments(prepared.attachments);
  const sessionInput = sessionFactoryInput(input.credentials, prepared.selection);
  const runTurn = deps.runTurn ?? runChatGptWebBrowserTurn;
  const releaseContext = deps.releaseBrowserContext ?? releaseBrowserContext;

  // One retry on a fresh context: the app-shell redirect is transient and a reused
  // page can otherwise stay wedged in it for the whole request.
  // Two chances: one for a transient handshake failure, and (for tool turns) one corrective
  // retry when the model answered in prose instead of invoking a tool.
  // The pooled context's identity is resolved once: the turn lock, every attempt and the
  // release must use the same one even if a renewed login changes the map while this turn waits.
  const poolDigest = chatGptWebPoolDigest(sessionInput);
  const poolKey = `chatgpt-web-cleanroom:${poolDigest}`;
  const renewedLogin: RenewedLoginState = {
    sessionInput,
    poolDigest,
    stored: openedStoredLogin(input.credentials),
    input,
  };

  // One turn at a time per pooled context (see withContextTurnLock).
  return withContextTurnLock(poolKey, async () => {
    const maxAttempts = 3;
    let lastError: unknown;
    let correctedPrompt: string | null = null;
    let compacted = prepared.compacted;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      const { session, close } = await acquireTurnSession(
        sessionInput,
        poolDigest,
        deps.createSession
      );
      let kept = false;
      try {
        const result = await runTurn(session, {
          prompt: correctedPrompt ?? prepared.prompt,
          attachments,
          tools: prepared.tools,
          timeoutMs: prepared.timeoutMs,
          signal: input.signal,
        });
        if (
          correctedPrompt === null &&
          attempt < maxAttempts &&
          !input.signal?.aborted &&
          shouldRetryWithToolReminder(result, prepared.tools, originalMessages)
        ) {
          // Re-issue once, telling the model that describing work is not doing it. Rebuild with room
          // for the reminder: clamping afterwards cuts the tool contract or the latest message.
          const retry = buildPrompt(
            input.body as JsonRecord,
            prepared.tools,
            resolveChatGptWebMaxPromptChars(),
            TOOL_REMINDER_PROMPT.length
          );
          correctedPrompt = retry.prompt + TOOL_REMINDER_PROMPT;
          compacted ||= retry.compacted;
          continue;
        }
        return buildSuccessfulTurnResponse(input, result, prepared.tools, compacted, deps);
      } catch (error) {
        lastError = error;
        const retryable = isRetryableChatGptWebHandshake(error);
        if (attempt >= maxAttempts || !retryable || input.signal?.aborted) throw error;
        // The renewed login lives in this browser context: save it before the context is
        // released, and open the next attempt with it.
        await keepRenewedLogin(renewedLogin, session);
        kept = true;
        // Drop the pooled context so the retry gets a brand-new page and handshake. Safe while
        // this request holds the turn lock: no sibling turn is using the context.
        await releaseContext(poolKey).catch(() => {});
      } finally {
        if (!kept) await keepRenewedLogin(renewedLogin, session);
        await close();
      }
    }
    throw lastError;
  });
}
