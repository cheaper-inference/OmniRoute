/**
 * GeminiWebExecutor — Gemini Web Session Provider
 *
 * Routes requests through Google Gemini's web interface using browser
 * cookies + Playwright automation. Translates between OpenAI chat
 * completions format and Gemini's web UI.
 *
 * Auth: Cookie-based (__Secure-1PSID + __Secure-1PSIDTS from gemini.google.com)
 * Method: Playwright browser automation
 *
 * Note: Streaming is pseudo-streaming — waits for full Gemini response then
 * sends as single SSE chunk. Gemini's StreamGenerate endpoint returns complete
 * responses, not chunked streams.
 */

import { BaseExecutor, type ExecuteInput } from "./base.ts";
import { buildErrorBody, sanitizeErrorMessage } from "../utils/error.ts";
import { isMissingBrowserExecutable } from "./browserExecutableCheck.ts";
import {
  abortStatus,
  isBrowserClosedError,
  isSelectorFailure,
  resolveResponseTimeoutMs,
} from "./gemini-web/browserErrors.ts";
import { getStableLauncher } from "./gemini-web/browserLease.ts";
import {
  canReadGeminiDom,
  isGeminiSignedOut,
  snapshotGeminiDom,
  waitForGeminiDomReply,
  waitForGeminiPromptSubmitted,
} from "./gemini-web/domReply.ts";
import { normalizeGeminiCookieInput } from "../utils/geminiCookies.ts";
import { prepareToolMessages } from "../translator/webTools.ts";
import { buildBoundWebToolResult } from "../translator/boundWebToolCalls.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { buildToolModeResponse } from "./chatgptWebTools.ts";
import {
  checkGeminiWebUnsupportedControls,
  GEMINI_WEB_UNSUPPORTED_CONTROL_CODE,
  isForcingToolChoice,
  requestsThinkingBudget,
  resolveGeminiWebThinkingLevel,
  stripGeminiWebThinkingSuffix,
} from "./gemini-web/capabilities.ts";
import {
  describeModeSelectionFailure,
  selectGeminiThinkingLevel,
  selectGeminiModel,
  isGeminiMenuModeReplaced,
} from "./gemini-web/modeSelection.ts";
import {
  attachFilesToGeminiComposer,
  extractGeminiWebAttachments,
  GeminiWebAttachmentError,
  hasGeminiWebAttachmentParts,
  isGeminiWebAttachmentPart,
  resolveGeminiWebAttachments,
  uploadTimeoutMs,
  writeGeminiWebAttachmentFiles,
  type GeminiWebAttachment,
} from "./gemini-web/attachments.ts";

// ─── Constants ──────────────────────────────────────────────────────────────

const GEMINI_URL = "https://gemini.google.com/app";
/** Response-label fallback when no `model` was requested at all (unchanged since pre-#13381). */
const DEFAULT_MODEL_ID = "gemini-2.5-pro";
/** Floor for the response wait when files were attached: Gemini must analyze them first. */
const ATTACHMENT_RESPONSE_TIMEOUT_MS = 120_000;

// Re-exported for backward compatibility: some tests/callers import this classification helper
// from gemini-web.ts, its original home (#3516). The implementation now lives in
// browserExecutableCheck.ts so other browser-backed executors (e.g. zai-web.ts, #13232) can
// share it without importing this whole executor module.
export { isMissingBrowserExecutable } from "./browserExecutableCheck.ts";

const GEMINI_USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36";

// ─── Types ──────────────────────────────────────────────────────────────────

interface GeminiMessage {
  role: string;
  content: string;
}

interface GeminiRequestBody {
  messages: GeminiMessage[];
  model?: string;
  stream?: boolean;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function formatChatCompletion(content: string, model: string, finishReason = "stop") {
  return {
    id: `chatcmpl-${Date.now()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: finishReason }],
    usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
  };
}

function formatStreamChunk(content: string, model: string, finishReason: string | null = null) {
  return {
    id: `chatcmpl-${Date.now()}`,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, delta: content ? { content } : {}, finish_reason: finishReason }],
  };
}

function flattenGeminiTextContent(content: unknown): string | null {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return null;

  const text: string[] = [];
  for (const part of content) {
    if (!part || typeof part !== "object" || Array.isArray(part)) return null;
    const record = part as Record<string, unknown>;
    // Attachment parts are uploaded separately (./gemini-web/attachments.ts).
    if (isGeminiWebAttachmentPart(record)) continue;
    if (record.type !== "text" || typeof record.text !== "string") return null;
    text.push(record.text);
  }
  return text.join("");
}

/**
 * Flatten the OpenAI-style multi-turn `messages[]` into the single plain-text
 * prompt typed into the Gemini web UI (#8371).
 *
 * gemini-web drives a real browser page and captures only the FIRST
 * `StreamGenerate` response, so — unlike claude-web — it has no upstream
 * conversation id to thread across turns. It is therefore a stateless,
 * single-turn provider: the previous code forwarded only the last user message
 * (`messages.filter(m => m.role === "user").pop()`), so follow-up questions
 * lost all prior context ("I am in Berlin" → "What should I wear today?" was
 * answered without Berlin). This implements the issue's accepted fallback (b):
 * flatten the full history into one prompt so the web UI still sees the
 * conversation.
 *
 * Single-turn requests with NO system message are preserved byte-for-byte
 * (only the final user message is returned) — the regression guard for the
 * pre-existing no-tools path. A single-turn request that DOES carry a system
 * message prepends it the same way the multi-turn branch does (#13380 — the
 * old fast path silently dropped the system instruction whenever there was
 * no prior user/assistant turn, e.g. title generation or a one-shot chat
 * completion). Multi-turn requests emit a labeled transcript:
 *
 *   System:
 *   <system text>
 *
 *   Previous conversation:
 *   User: ...
 *   Assistant: ...
 *
 *   Current user message:
 *   <last user message>
 */
export function buildGeminiPrompt(messages: Array<{ role: string; content: unknown }>): string {
  const textMessages: Array<{ role: string; content: string }> = [];
  const lastUserRawIdx = messages.map((m) => m.role).lastIndexOf("user");
  for (const [index, message] of messages.entries()) {
    const content = flattenGeminiTextContent(message.content);
    // An attachment-only final user turn is still the current ask (its files are uploaded).
    const attachmentOnlyAsk =
      index === lastUserRawIdx && content !== null && hasGeminiWebAttachmentParts(message.content);
    if (content?.trim() || attachmentOnlyAsk) {
      textMessages.push({ role: message.role, content: content ?? "" });
    }
  }

  const userMessages = textMessages.filter((m) => m.role === "user");
  const lastUser = userMessages[userMessages.length - 1];
  const lastUserContent = lastUser?.content ?? "";
  const lastUserIdx = lastUser ? textMessages.lastIndexOf(lastUser) : -1;

  // Prior conversation = every user/assistant turn before the final user turn.
  const priorTurns = textMessages.filter(
    (m, i) => i < lastUserIdx && (m.role === "user" || m.role === "assistant")
  );

  const systemText = textMessages
    .filter((m) => m.role === "system")
    .map((m) => m.content)
    .join("\n\n");

  // Single-turn (no earlier user/assistant turns) with no system message:
  // byte-for-byte the original single-message derivation.
  if (priorTurns.length === 0 && !systemText) return lastUserContent;

  // Single-turn with a system message (#13380): prepend it instead of
  // silently dropping it.
  if (priorTurns.length === 0) return `System:\n${systemText}\n\n${lastUserContent}`;

  const historyLines = priorTurns.map(
    (m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`
  );

  const parts: string[] = [];
  if (systemText) parts.push(`System:\n${systemText}`);
  parts.push(`Previous conversation:\n${historyLines.join("\n\n")}`);
  parts.push(`Current user message:\n${lastUserContent}`);
  return parts.join("\n\n");
}

/**
 * Build the plain-text prompt typed into the Gemini web UI when a tool
 * contract is active — every system message (the client's own instruction(s)
 * plus the synthetic tool contract that `prepareToolMessages()` appends last)
 * prepended, in order, to the last user message. gemini-web only ever sends
 * a single flat string (no native message array), so the tool contract and
 * the user's ask are concatenated (#7286).
 *
 * `prepareToolMessages()` (open-sse/translator/webTools.ts) pushes the
 * synthetic tool contract as the LAST system message so it never buries a
 * long client system prompt. Picking only the FIRST system message
 * (`.find()`) therefore dropped the tool contract whenever the client
 * already sent its own system message — #13380. Joining ALL system messages
 * in order keeps the client instruction(s) first and the tool contract last,
 * matching that dual-placement design intent.
 */
export function buildGeminiToolPrompt(
  effectiveMessages: Array<{
    role: string;
    content: unknown;
    tool_calls?: unknown;
    tool_call_id?: unknown;
  }>
): string {
  const toolPrompt = effectiveMessages
    .filter((m) => m.role === "system")
    .map((m) => flattenGeminiTextContent(m.content))
    .filter((content): content is string => content !== null)
    .join("\n\n");
  const lastUserIdx = effectiveMessages.map((m) => m.role).lastIndexOf("user");
  const lastUserMsg = lastUserIdx >= 0 ? effectiveMessages[lastUserIdx] : undefined;
  const userText = flattenGeminiTextContent(lastUserMsg?.content) ?? "";

  // Everything except the current ask has to be rendered: an assistant turn that
  // called a tool and the `role: "tool"` result for it are the only evidence
  // Gemini Web gets that the tool already ran. Dropping them (this function used
  // to keep only system + last user) made the model re-issue the same call with a
  // fresh id, looping until the client's tool limit stopped it (#14368).
  //
  // The boundary must be the current ask itself, not "everything before it": a
  // tool round usually arrives as `system, user, assistant(tool_calls), tool`
  // with NO message after the result, so slicing at `lastUserIdx` threw away the
  // very turns the fix was for (#14374 review).
  const prior: string[] = [];
  for (const [index, m] of effectiveMessages.entries()) {
    if (index === lastUserIdx) continue; // rendered below as the current ask
    const content = flattenGeminiTextContent(m.content);
    if (content?.trim()) {
      if (m.role === "user") prior.push(`User: ${content}`);
      else if (m.role === "assistant") prior.push(`Assistant: ${content}`);
      else if (m.role === "tool") {
        const id = typeof m.tool_call_id === "string" ? m.tool_call_id : "";
        prior.push(id ? `Tool result [${id}]: ${content}` : `Tool result: ${content}`);
      }
    } else if (
      m.role === "tool" &&
      typeof m.content === "string" &&
      typeof m.tool_call_id === "string" &&
      m.tool_call_id.trim()
    ) {
      prior.push(`Tool result [${m.tool_call_id}]: [empty result]`);
    }
    const calls = Array.isArray(m.tool_calls) ? m.tool_calls : [];
    for (const entry of calls) {
      const call = entry as { id?: unknown; function?: { name?: unknown; arguments?: unknown } };
      const name = typeof call.function?.name === "string" ? call.function.name : "tool";
      const args = typeof call.function?.arguments === "string" ? call.function.arguments : "{}";
      const id = typeof call.id === "string" ? ` [${call.id}]` : "";
      prior.push(`Assistant requested tool${id}: ${name}(${args})`);
    }
  }

  // Single-turn: byte-for-byte the shape #7286 pinned.
  if (prior.length === 0) return toolPrompt ? `${toolPrompt}\n\n${userText}` : userText;

  const parts: string[] = [];
  if (toolPrompt) parts.push(toolPrompt);
  parts.push(`Previous conversation:\n${prior.join("\n\n")}`);
  parts.push(`Current user message:\n${userText}`);
  return parts.join("\n\n");
}

/** True when the history holds a tool round: an assistant tool call or a `role: "tool"` result. */
function hasGeminiToolHistory(
  messages: Array<{ role: string; content: unknown; tool_calls?: unknown }>
): boolean {
  return messages.some(
    (m) =>
      m.role === "tool" ||
      (m.role === "assistant" && Array.isArray(m.tool_calls) && m.tool_calls.length > 0)
  );
}

/**
 * Pick the prompt typed into the Gemini web UI. `toolShapedPrompt` is true when the
 * tool-shaped builder ran, which sends only the LAST user turn as the current ask.
 *
 * hasTools === false: flatten the full multi-turn history into the single
 * prompt so gemini-web (a stateless web-cookie provider that captures only
 * the first StreamGenerate response) preserves prior context across turns
 * (#8371). Single-turn requests with no system message stay byte-for-byte
 * identical to the original derivation; a single-turn system message is
 * now prepended instead of silently dropped (#13380).
 *
 * Tools declared with tool_choice "none" also arrive with hasTools === false (no
 * contract, no <tool> parsing), but buildGeminiPrompt() keeps only plain text turns
 * and would drop an earlier tool round. When the history carries one, render it with
 * buildGeminiToolPrompt() on the untouched messages: they hold no contract, so the
 * model sees the call and its result and nothing else (#22167).
 */
function selectGeminiPrompt(
  hasTools: boolean,
  requestedTools: unknown,
  messages: Array<{ role: string; content: unknown }>,
  effectiveMessages: Array<{ role: string; content: unknown }>
): { prompt: string; toolShapedPrompt: boolean } {
  if (hasTools) return { prompt: buildGeminiToolPrompt(effectiveMessages), toolShapedPrompt: true };
  const toolsDeclared = Array.isArray(requestedTools) && requestedTools.length > 0;
  if (toolsDeclared && hasGeminiToolHistory(messages)) {
    return { prompt: buildGeminiToolPrompt(messages), toolShapedPrompt: true };
  }
  return { prompt: buildGeminiPrompt(messages), toolShapedPrompt: false };
}

/**
 * Tool mode: wrap the buffered Gemini response text in the standard OpenAI
 * completion shape, then delegate to the shared `buildToolModeResponse()`
 * (`chatgptWebTools.ts`) — parses `<tool>{...}</tool>` blocks out of the
 * text into `tool_calls` (malformed JSON degrades to ordinary `content`,
 * never throws) and replays either buffered JSON or a terminal SSE chunk
 * depending on `stream` (#7286). Exported standalone so the branching logic
 * is testable without a full Playwright mock.
 */
export async function buildGeminiToolResponse(
  responseText: string,
  requestedTools: unknown,
  stream: boolean,
  model: string,
  cid: string,
  created: number
): Promise<Response> {
  const bufferedJson = Response.json({
    ...formatChatCompletion(responseText, model),
    id: cid,
    created,
  });
  return buildToolModeResponse(bufferedJson, requestedTools, stream, {
    cid,
    created,
    model,
    idSeed: cid,
    // Default off (#22350): the strict, schema-validated parser is opt-in; without the flag
    // the shared parser (buildToolAwareResult) reads the calls.
    readCalls: isRegisteredFeatureFlagEnabled("GEMINI_WEB_STRICT_TOOL_BINDING")
      ? buildBoundWebToolResult
      : undefined,
    preserveText: true,
  });
}

/**
 * Parse cookie string, stripping attributes (Path, Domain, Expires, etc.)
 * Input: full browser cookie string or just "name=value; name2=value2"
 * Output: array of { name, value } pairs
 */
function parseCookies(raw: string): Array<{ name: string; value: string }> {
  return raw
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const eqIdx = part.indexOf("=");
      if (eqIdx === -1) return null;
      const name = part.substring(0, eqIdx).trim();
      const value = part.substring(eqIdx + 1).trim();
      // Skip cookie attributes that aren't name=value pairs
      if (!name || !value) return null;
      const lowerName = name.toLowerCase();
      if (
        ["path", "domain", "expires", "max-age", "secure", "httponly", "samesite"].includes(
          lowerName
        )
      ) {
        return null;
      }
      return { name, value };
    })
    .filter(Boolean) as Array<{ name: string; value: string }>;
}

/**
 * Parse Gemini StreamGenerate response text.
 *
 * Response format:
 *   )]}'
 *   <length>
 *   [["wrb.fr", null, "<JSON string>"]]
 *   <length>
 *   [["wrb.fr", null, "<JSON string>"]]
 *
 * The JSON string contains nested array: inner[4][0][1] = ["text chunks"].
 * Each wrb.fr line is a CUMULATIVE snapshot of the whole answer generated so
 * far (not an independent delta), so we keep only the text from the LAST
 * frame that yields non-empty text instead of concatenating every frame —
 * concatenating would reproduce the same growing text with each snapshot
 * (see #7163).
 */
export function parseStreamResponse(raw: string): string {
  const lines = raw.split("\n");
  let lastText = "";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line === ")]}'" || /^\d+$/.test(line)) continue;
    if (!line.includes("wrb.fr")) continue;
    try {
      const arr = JSON.parse(line);
      if (!Array.isArray(arr) || !Array.isArray(arr[0]) || arr[0][0] !== "wrb.fr") continue;
      const payload = arr[0]?.[2];
      if (typeof payload !== "string") continue;
      const inner = JSON.parse(payload);
      // Defensive: check each level before accessing
      const responseArray = inner?.[4]?.[0]?.[1];
      if (!Array.isArray(responseArray)) continue;
      const text = responseArray.filter((c: unknown) => typeof c === "string").join("");
      if (text) lastText = text;
    } catch {
      // Skip unparseable lines
    }
  }
  // Gemini marks text grounded in attachments with "[cite_start]" / "[cite: 1, 2]"; the web UI
  // renders them as chips, a raw API answer should not carry them.
  return lastText.replace(/\[cite_(?:start|end)\]| ?\[cite: ?[\d, ]+\]/g, "");
}

function readCredentialString(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "";
}

function readProviderSpecificString(
  providerSpecificData: unknown,
  keys: readonly string[]
): string {
  if (
    !providerSpecificData ||
    typeof providerSpecificData !== "object" ||
    Array.isArray(providerSpecificData)
  ) {
    return "";
  }
  const data = providerSpecificData as Record<string, unknown>;
  for (const key of keys) {
    const value = readCredentialString(data[key]);
    if (value) return value;
  }
  return "";
}

/**
 * Cookies a browser keeps host-only on gemini.google.com. Spread to `.google.com`, the
 * gemini OSID reached Gemini's upload host (contribution-*.usercontent.google.com), which
 * answered 401 and broke every attachment upload (checked live 2026-11-20).
 */
const GEMINI_HOST_ONLY_COOKIES = new Set(["OSID", "__Secure-OSID", "COMPASS", "__Secure-BUCKET"]);

export function toGeminiBrowserCookie({ name, value }: { name: string; value: string }) {
  return GEMINI_HOST_ONLY_COOKIES.has(name)
    ? { name, value, url: "https://gemini.google.com" }
    : { name, value, domain: ".google.com", path: "/", secure: true };
}

/**
 * Merge rotated __Secure-1PSID* cookies read back from the live Playwright
 * cookie jar into the original cookie string. Only the three long-lived
 * Gemini auth cookies are considered — pulling in the entire jar would risk
 * treating short-lived Google analytics/consent cookies as credentials
 * (#7676). Cookies the jar didn't return, or that are unchanged, are left
 * untouched in the original string.
 */
export function mergeRotatedGeminiCookies(
  originalCookie: string,
  jarCookies: Array<{ name: string; value: string }>
): string {
  const ROTATABLE_NAMES = ["__Secure-1PSID", "__Secure-1PSIDTS", "__Secure-1PSIDCC"];
  const jarByName = new Map(jarCookies.map((c) => [c.name, c.value]));

  const pairs = parseCookies(originalCookie);
  const seen = new Set<string>();
  const merged = pairs.map(({ name, value }) => {
    seen.add(name);
    if (ROTATABLE_NAMES.includes(name) && jarByName.has(name)) {
      return { name, value: jarByName.get(name) as string };
    }
    return { name, value };
  });

  for (const name of ROTATABLE_NAMES) {
    if (!seen.has(name) && jarByName.has(name)) {
      merged.push({ name, value: jarByName.get(name) as string });
    }
  }

  return merged.map(({ name, value }) => `${name}=${value}`).join("; ");
}

function resolveGeminiWebCookie(credentials: ExecuteInput["credentials"]): string {
  const directCookie =
    readCredentialString(credentials?.apiKey) ||
    readCredentialString((credentials as Record<string, unknown> | undefined)?.cookie);
  if (directCookie) return normalizeGeminiCookieInput(directCookie);

  const providerSpecificData = credentials?.providerSpecificData;
  const cookie = readProviderSpecificString(providerSpecificData, ["cookie"]);
  if (cookie) return normalizeGeminiCookieInput(cookie);

  const psid = readProviderSpecificString(providerSpecificData, ["__Secure-1PSID"]);
  const psidts = readProviderSpecificString(providerSpecificData, ["__Secure-1PSIDTS"]);
  return [
    psid ? normalizeGeminiCookieInput(psid, "__Secure-1PSID") : "",
    psidts ? normalizeGeminiCookieInput(psidts, "__Secure-1PSIDTS") : "",
  ]
    .filter(Boolean)
    .join("; ");
}

// ─── Executor ───────────────────────────────────────────────────────────────

export class GeminiWebExecutor extends BaseExecutor {
  constructor() {
    super("gemini-web", { id: "gemini-web", baseUrl: GEMINI_URL });
  }

  /**
   * testConnection — validates the cookie format without making a network call
   * or launching Playwright. Returns true when the cookie is non-empty and
   * contains at least one name=value pair with a non-empty value. This is a
   * lightweight pre-check before the browser automation path; full session
   * validation is done by validateGeminiWebProvider in the connection test
   * flow (#9407).
   */
  async testConnection(
    credentials: Record<string, unknown>,
    _signal?: AbortSignal
  ): Promise<boolean> {
    try {
      const cookie = resolveGeminiWebCookie(credentials as unknown as ExecuteInput["credentials"]);
      if (!cookie) return false;
      const pairs = parseCookies(cookie);
      return pairs.some((p) => p.value.length > 0);
    } catch {
      return false;
    }
  }

  /**
   * Read the live Playwright cookie jar back after a successful run and, if
   * Google rotated any of the __Secure-1PSID* cookies, forward the merged
   * cookie string through onCredentialsRefreshed so it gets persisted to the
   * encrypted provider_connections.api_key field. Mirrors the rotate-and-
   * persist pattern used by other rotating-session executors. A persistence failure
   * must never fail the user-facing response (#7676).
   */
  private async persistRotatedCookies(
    context: import("playwright").BrowserContext,
    cookie: string,
    credentials: ExecuteInput["credentials"],
    onCredentialsRefreshed: ExecuteInput["onCredentialsRefreshed"],
    log: ExecuteInput["log"]
  ): Promise<void> {
    if (!onCredentialsRefreshed) return;
    try {
      const jarCookies = await context.cookies();
      const mergedCookie = mergeRotatedGeminiCookies(cookie, jarCookies);
      if (mergedCookie && mergedCookie !== cookie) {
        await onCredentialsRefreshed({ ...credentials, apiKey: mergedCookie });
      }
    } catch (err) {
      log?.warn?.(
        "GEMINI-WEB",
        `Failed to persist rotated cookie: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  async execute(input: ExecuteInput) {
    const { model, body, stream, credentials, signal, log, onCredentialsRefreshed } = input;
    const requestBody = body as GeminiRequestBody;

    // #9356: forced tool_choice is a guarantee gemini-web's prompt-emulation shim can
    // never make — no UI control for it exists at all, on any account, so this still
    // fails fast before the credential check and before Playwright launches. See
    // ./gemini-web/capabilities.ts.
    //
    // `reasoning_effort` (Extended Thinking) is different (#13381 follow-up comment,
    // 2026-09-11): eligible Gemini accounts DO expose a real Extended Thinking toggle
    // in the UI, so a blanket "we can never do this" would be the same dishonesty this
    // fix exists to remove. It is no longer rejected here — it is attempted, verified
    // via read-back, and only THEN rejected if it cannot be confirmed. See the in-browser
    // step below and ./gemini-web/modeSelection.ts.
    const rawBody = body as Record<string, unknown>;
    if (isForcingToolChoice(rawBody.tool_choice)) {
      const violation = checkGeminiWebUnsupportedControls({ tool_choice: rawBody.tool_choice });
      log?.warn?.(
        "GEMINI-WEB",
        `Rejected request: "${violation!.param}" is not supported by this provider`
      );
      return {
        response: new Response(
          JSON.stringify(
            buildErrorBody(400, violation!.message, null, {
              type: "invalid_request_error",
              code: GEMINI_WEB_UNSUPPORTED_CONTROL_CODE,
            })
          ),
          { status: 400, headers: { "Content-Type": "application/json" } }
        ),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    }
    const wantsExtendedThinking = requestsThinkingBudget(rawBody.reasoning_effort);
    // #22415: resolve the requested Low/Medium/High level across every effort
    // carrier (and the model-id suffix) BEFORE the browser launches. An
    // unavailable tier (xhigh/max/ultra or anything unrecognized) fails closed
    // here — clamping it to High would silently answer at an unasked level.
    // A suffixed model id names its level, so selection below uses the base id.
    const thinkingResolution = resolveGeminiWebThinkingLevel(rawBody, model);
    const thinkingLevel = thinkingResolution.kind === "level" ? thinkingResolution.level : null;
    const baseModelId = model ? stripGeminiWebThinkingSuffix(model) : undefined;
    if (thinkingResolution.kind === "unavailable") {
      log?.warn?.(
        "GEMINI-WEB",
        `Rejected request: reasoning effort "${thinkingResolution.effort}" has no Gemini Web thinking level`
      );
      return {
        response: new Response(
          JSON.stringify(
            buildErrorBody(
              400,
              `Model provider "gemini-web" cannot honor reasoning effort "${thinkingResolution.effort}": ` +
                "the Gemini web UI offers only Low, Medium and High thinking levels where the " +
                "selected model exposes them, so this tier was rejected instead of being silently " +
                'clamped. Use "low", "medium" or "high", or omit the effort to keep the site default.',
              null,
              { type: "invalid_request_error", code: GEMINI_WEB_UNSUPPORTED_CONTROL_CODE }
            )
          ),
          { status: 400, headers: { "Content-Type": "application/json" } }
        ),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    }

    const cookie = resolveGeminiWebCookie(credentials);
    if (!cookie) {
      return {
        response: new Response(JSON.stringify({ error: "Missing Gemini cookies" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    }

    const messages = requestBody.messages || [];
    const { hasTools, requestedTools, effectiveMessages } = prepareToolMessages(
      body as Record<string, unknown>,
      messages
    );

    const { prompt, toolShapedPrompt } = selectGeminiPrompt(
      hasTools,
      requestedTools,
      messages,
      effectiveMessages
    );

    // A user turn counts when it has readable text or attachments we can upload.
    const isReadableUserContent = (content: unknown) => {
      const text = flattenGeminiTextContent(content);
      return text !== null && (Boolean(text.trim()) || hasGeminiWebAttachmentParts(content));
    };

    // A system-only or unreadable user request must still 400. A system or tool
    // contract makes `prompt` alone an unreliable "no user message" signal.
    const hasUserMessage = messages.some(
      (m: { role: string; content: unknown }) =>
        m.role === "user" && isReadableUserContent(m.content)
    );

    // Tool mode sends only the LAST user turn as the current ask. If that turn is an array
    // with neither readable text nor an attachment, an earlier readable user turn must not
    // let it through. In both modes, an unreadable last array must not upload its
    // attachments under an earlier question.
    const lastUserContent = messages
      .filter((m: { role: string }) => m.role === "user")
      .pop()?.content;
    const unreadableLastUserArray =
      Array.isArray(lastUserContent) &&
      !isReadableUserContent(lastUserContent) &&
      (toolShapedPrompt || hasGeminiWebAttachmentParts(lastUserContent));

    const attachmentError = (error: GeminiWebAttachmentError) => {
      log?.warn?.("GEMINI-WEB", `Rejected attachment: ${error.message}`);
      return {
        response: new Response(
          JSON.stringify(
            buildErrorBody(error.status, error.message, null, {
              type: "invalid_request_error",
              code: error.code,
            })
          ),
          { status: error.status, headers: { "Content-Type": "application/json" } }
        ),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    };

    let attachmentSources: ReturnType<typeof extractGeminiWebAttachments>;
    try {
      attachmentSources = extractGeminiWebAttachments(messages);
    } catch (error) {
      if (error instanceof GeminiWebAttachmentError) return attachmentError(error);
      throw error;
    }

    if ((!prompt && attachmentSources.length === 0) || !hasUserMessage || unreadableLastUserArray) {
      return {
        response: new Response(JSON.stringify({ error: "No user message found" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    }

    let attachments: GeminiWebAttachment[] = [];
    try {
      // Validate every attachment (type, size, video length) before the browser starts.
      attachments = await resolveGeminiWebAttachments(attachmentSources, { signal });
    } catch (error) {
      const abortedStatus = abortStatus(signal);
      if (abortedStatus) {
        return {
          response: new Response(JSON.stringify({ error: "Request aborted" }), {
            status: abortedStatus,
            headers: { "Content-Type": "application/json" },
          }),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }
      if (error instanceof GeminiWebAttachmentError) return attachmentError(error);
      throw error;
    }

    // Resolved up front (#13381) — the pre-fix code only read `model` AFTER the
    // response was already captured, purely to stamp it on the reply. It now also
    // drives the in-browser mode-selection step below, before anything is typed.
    // #22415: a `-low/-medium/-high` suffix named the level, not the model, so
    // selection and the response label use the base id.
    const modelId = baseModelId || DEFAULT_MODEL_ID;

    let browser: any = null;
    let context: import("playwright").BrowserContext | null = null;
    let bridge: import("../utils/socksBridge.ts").SocksBridge | null = null;
    let abortBrowser: (() => void) | null = null;
    let cleanupAttachmentFiles: (() => Promise<void>) | null = null;
    try {
      if (signal?.aborted) {
        throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
      }
      const { chromium } = await import("playwright");
      const launchChromium = getStableLauncher(chromium);
      const { acquireGeminiBrowser } = await import("./gemini-web/browserLease.ts");
      browser = await acquireGeminiBrowser(launchChromium);
      abortBrowser = () => {
        void context?.close().catch(() => {});
      };
      signal?.addEventListener("abort", abortBrowser, { once: true });

      // Proxy setup and the bridge handoff live in proxyContext, so the failure path is
      // testable without launching Chromium. The account's own assignment wins over the
      // provider proxy (#15076), and a dead account pool fails closed.
      const { openGeminiContext } = await import("./gemini-web/proxyContext.ts");
      // Resolving the account proxy awaits the settings DB and the guard, so an abort can
      // land between registering the listener and creating the context. Re-check rather
      // than let newContext run against a browser the listener already released.
      if (signal?.aborted) {
        throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
      }
      const opened = await openGeminiContext(
        browser,
        { userAgent: GEMINI_USER_AGENT },
        credentials.connectionId
      );
      context = opened.context;
      bridge = opened.bridge;
      // The listener above is once-only and closes an already-assigned context, so an
      // abort that lands inside newContext() leaves the new context unowned. Close it
      // here rather than handing back a context nobody will release.
      if (signal?.aborted) {
        await context.close().catch(() => undefined);
        throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
      }

      // Parse cookies — strips attributes like Path, Domain, Expires
      const cookiePairs = parseCookies(cookie);
      await context.addCookies(cookiePairs.map(toGeminiBrowserCookie));

      const page = await context.newPage();

      // Capture first StreamGenerate response
      let responseText = "";
      let captured = false;
      // #19073: remember which endpoints answered while we waited (origin + path only,
      // never the query string), so a "No response" 502 says whether the page posted
      // nowhere, somewhere else, or to StreamGenerate with an unreadable body. Collection
      // starts at submission: the navigation document and page-load assets would otherwise
      // fill the cap and make "the page never posted" impossible to read from the list.
      const seenResponseUrls: string[] = [];
      const MAX_SEEN_RESPONSE_URLS = 20;
      let promptSubmitted = false;
      const responsePromise = new Promise<void>((resolve) => {
        page.on("response", async (resp: any) => {
          try {
            const seen = new URL(resp.url());
            const bare = `${seen.origin}${seen.pathname}`;
            if (
              promptSubmitted &&
              !seenResponseUrls.includes(bare) &&
              seenResponseUrls.length < MAX_SEEN_RESPONSE_URLS
            ) {
              seenResponseUrls.push(bare);
            }
          } catch {} // a non-URL (about:blank, data:) is not worth reporting
          if (!resp.url().includes("StreamGenerate")) return;
          if (captured) return;
          // Resolve even if reading the body throws, so the flow falls through
          // to the "No response from Gemini" 502 instead of burning the full
          // wait window.
          captured = true;
          try {
            const raw = await resp.text();
            responseText = parseStreamResponse(raw);
          } catch {
            /* ignore */
          }
          resolve();
        });
      });

      await page.goto(GEMINI_URL, { waitUntil: "domcontentloaded", timeout: 20000 });
      if (signal?.aborted) {
        throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
      }
      // #13382: the composer selector is the readiness check. A fixed 3s sleep
      // ran even when the editor was already there, and still raced a slow load.
      await page.waitForSelector(".ql-editor, [contenteditable='true']", { timeout: 10000 });

      // #13381 (Option B): verify the requested Gemini UI mode is actually active
      // BEFORE anything is typed. `gemini-3.1-pro` is the mode gemini.google.com/app
      // already opens to (no interaction attempted); every other advertised model is
      // switched to and its active-mode indicator is read back — a confirmed match is
      // required, or the request is rejected instead of silently running the account
      // default under the requested model's label. See ./gemini-web/modeSelection.ts
      // for why the selectors involved are UNVALIDATED and why that is safe here.
      // A signed-out page still has a composer, so the readiness check above passes;
      // without this the mode menu's disabled options read as "locked by the plan".
      // The "Sign in" item lives inside the mode menu, so the menu path also reports
      // `signed_out` once it has opened the menu (live, 2026-11-25).
      const signedOutResult = () => {
        log?.warn?.("GEMINI-WEB", "Rejected request: the Gemini cookie no longer signs in");
        return {
          // Standard error shape, so the gateway keeps the message and the code
          // (a top-level string `error` was read as "upstream error" / invalid_api_key).
          response: new Response(
            JSON.stringify(
              buildErrorBody(
                401,
                "Gemini Web session is signed out: the stored cookie expired or was rotated. " +
                  "Export a fresh cookie from a signed-in browser and update the connection.",
                null,
                { type: "authentication_error", code: "gemini_web_signed_out" }
              )
            ),
            { status: 401, headers: { "Content-Type": "application/json" } }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      };
      if (await isGeminiSignedOut(page)) return signedOutResult();

      if (model) {
        const modelSelection = await selectGeminiModel(page, modelId);
        if (!modelSelection.confirmed && modelSelection.reason === "signed_out") {
          return signedOutResult();
        }
        if (!modelSelection.confirmed) {
          log?.warn?.(
            "GEMINI-WEB",
            `Rejected request: could not confirm Gemini UI mode for "${modelId}" ` +
              `(${modelSelection.reason})`
          );
          return {
            response: new Response(
              JSON.stringify(
                buildErrorBody(
                  400,
                  describeModeSelectionFailure(modelId, modelSelection.reason),
                  null,
                  { type: "invalid_request_error", code: GEMINI_WEB_UNSUPPORTED_CONTROL_CODE }
                )
              ),
              { status: 400, headers: { "Content-Type": "application/json" } }
            ),
            url: GEMINI_URL,
            headers: {},
            transformedBody: body,
          };
        }
      }

      // Thinking level (#22415): same detect-and-verify, fail-closed pattern as
      // model selection above — attempted only when a level was explicitly
      // requested (any carrier, or the model-id suffix), never assumed
      // available, and left untouched when no level was requested. The legacy
      // single Extended Thinking toggle (#13381) is retired: it answered every
      // effort above "minimal" with one binary switch, so Low and High were
      // indistinguishable from the caller's side.
      if (thinkingLevel) {
        const thinkingSelection = await selectGeminiThinkingLevel(page, thinkingLevel);
        if (!thinkingSelection.confirmed && thinkingSelection.reason === "signed_out") {
          return signedOutResult();
        }
        if (!thinkingSelection.confirmed) {
          const levelLabel = `thinking level "${thinkingLevel}"`;
          log?.warn?.(
            "GEMINI-WEB",
            `Rejected request: could not confirm ${levelLabel} is available ` +
              `(${thinkingSelection.reason})`
          );
          return {
            response: new Response(
              JSON.stringify(
                buildErrorBody(
                  400,
                  describeModeSelectionFailure(levelLabel, thinkingSelection.reason),
                  null,
                  { type: "invalid_request_error", code: GEMINI_WEB_UNSUPPORTED_CONTROL_CODE }
                )
              ),
              { status: 400, headers: { "Content-Type": "application/json" } }
            ),
            url: GEMINI_URL,
            headers: {},
            transformedBody: body,
          };
        }
      } else if (wantsExtendedThinking) {
        // Effort above "minimal" that no carrier resolved to a level can only
        // be an unrecognized spelling: fail closed instead of silently
        // running the site default under a thinking label.
        log?.warn?.("GEMINI-WEB", "Rejected request: unrecognized reasoning effort");
        return {
          response: new Response(
            JSON.stringify(
              buildErrorBody(
                400,
                "Model provider \"gemini-web\" could not honor the requested reasoning effort: " +
                  'use "low", "medium" or "high", "none"/"minimal" for the least thinking, or omit ' +
                  "the effort to keep the site default.",
                null,
                { type: "invalid_request_error", code: GEMINI_WEB_UNSUPPORTED_CONTROL_CODE }
              )
            ),
            { status: 400, headers: { "Content-Type": "application/json" } }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }

      if (attachments.length > 0) {
        const files = await writeGeminiWebAttachmentFiles(attachments);
        cleanupAttachmentFiles = files.cleanup;
        const totalBytes = attachments.reduce((sum, a) => sum + a.data.length, 0);
        log?.info?.("GEMINI-WEB", `Uploading ${attachments.length} attachment(s)`);
        await attachFilesToGeminiComposer(
          page,
          files.paths.map((path, i) => ({ path, mimeType: attachments[i].mimeType })),
          uploadTimeoutMs(totalBytes)
        );
        if (signal?.aborted) {
          throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
        }
      }

      // Type and send message. The composer is re-rendered shortly after load
      // (#21116), so a handle taken too early can be detached by the time it is
      // clicked: re-query and retry instead of failing the request.
      for (let attempt = 1; ; attempt++) {
        const inputEl = await page.waitForSelector(".ql-editor, [contenteditable='true']", {
          timeout: 10000,
        });
        try {
          await inputEl.click();
          break;
        } catch (clickError) {
          const msg = clickError instanceof Error ? clickError.message : String(clickError);
          if (attempt >= 3 || !/not attached|detached/i.test(msg)) throw clickError;
          await page.waitForTimeout(500);
        }
      }
      // #21116: remember how many prompts/answers the page already shows, so the
      // DOM fallback below only accepts an answer to THIS prompt.
      const domBaseline = canReadGeminiDom(page) ? await snapshotGeminiDom(page) : null;
      // insertText() dispatches a DOM `input` event atomically instead of a
      // per-character keydown/keypress/keyup sequence (#13380) — an embedded
      // `\n` in `prompt` (produced by the multi-turn transcript format above,
      // or by any multiline system/user text) no longer fires the
      // composer's Enter-submits-the-message handler before this function's
      // own explicit Enter below. It also removes the fixed 10ms/char typing
      // cost that made long prompts race the 30s response-wait timeout.
      if (prompt) await page.keyboard.insertText(prompt);
      await page.waitForTimeout(300);
      promptSubmitted = true;
      await page.keyboard.press("Enter");

      const baseResponseTimeoutMs = resolveResponseTimeoutMs(modelId);
      const responseTimeoutMs =
        attachments.length > 0
          ? Math.max(baseResponseTimeoutMs, ATTACHMENT_RESPONSE_TIMEOUT_MS)
          : baseResponseTimeoutMs;
      let domReplyText = "";
      let domWaitDone = false;
      let domPromise: Promise<void> = new Promise<void>(() => {});
      if (domBaseline) {
        // #21116: an Enter pressed while the composer was still settling is dropped
        // silently. Confirm a new user-query appeared; press Enter once more if not.
        // A StreamGenerate answer already proves the prompt went out: never press
        // Enter again on top of it (that would send the prompt a second time).
        const networkAnswered = () => Boolean(responseText);
        const submitted = await waitForGeminiPromptSubmitted(
          page,
          domBaseline.queries,
          5000,
          250,
          networkAnswered
        );
        if (!submitted && !networkAnswered()) {
          await page.keyboard.press("Enter");
          await waitForGeminiPromptSubmitted(page, domBaseline.queries, 5000, 250, networkAnswered);
        }
        // Read the answer from the rendered page as well: some accounts no longer
        // receive it through a StreamGenerate response (geminiweb-pa processSession).
        domPromise = waitForGeminiDomReply(page, {
          baselineResponses: domBaseline.responses,
          timeoutMs: responseTimeoutMs,
          isCancelled: () => domWaitDone,
        }).then((text) => {
          domReplyText = text;
          // An empty result (timeout) must not win the race against StreamGenerate.
          if (!text) return new Promise<void>(() => {});
        });
      }
      // StreamGenerate wins only when it produced text; a captured-but-unreadable
      // body keeps waiting for the DOM answer instead of failing early.
      const streamPromise = responsePromise.then(() =>
        responseText || !domBaseline ? undefined : new Promise<void>(() => {})
      );
      await Promise.race([streamPromise, domPromise, page.waitForTimeout(responseTimeoutMs)]);
      domWaitDone = true;
      // Fix the answer now: a StreamGenerate body read still in flight could otherwise
      // overwrite it (e.g. with "") while persistRotatedCookies() is awaited below.
      const answerText = responseText || domReplyText;
      if (signal?.aborted) {
        throw signal.reason instanceof Error ? signal.reason : new Error("Request aborted");
      }

      if (!answerText) {
        return {
          response: new Response(
            JSON.stringify({
              error: "No response from Gemini",
              // Distinguish a StreamGenerate body the parser could not read from no
              // StreamGenerate response at all (#19073).
              code: captured ? "gemini_web_unparseable_response" : "gemini_web_no_response",
              seen_response_urls: seenResponseUrls,
            }),
            {
              status: 502,
              headers: { "Content-Type": "application/json" },
            }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }

      await this.persistRotatedCookies(context, cookie, credentials, onCredentialsRefreshed, log);

      // Under heavy demand Gemini answers with another model and switches the menu to
      // it (#20842). Only a confirmed switch (the requested option is listed and no
      // longer checked) discards the answer; an unreadable menu keeps it.
      if (model && (await isGeminiMenuModeReplaced(page, modelId))) {
        log?.warn?.("GEMINI-WEB", `"${modelId}" was replaced by Gemini (high demand)`);
        return {
          response: new Response(
            JSON.stringify(
              buildErrorBody(
                503,
                `Gemini answered with a different model because "${modelId}" is under high ` +
                  "demand right now. The answer was discarded; retry later or use another model.",
                null,
                { type: "server_error", code: "server_is_overloaded" }
              )
            ),
            {
              status: 503,
              headers: {
                "Content-Type": "application/json",
                "X-Omni-Fallback-Hint": "connection_cooldown",
              },
            }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }

      if (hasTools) {
        const cid = `chatcmpl-gwe-${crypto.randomUUID().slice(0, 12)}`;
        const created = Math.floor(Date.now() / 1000);
        const toolResponse = await buildGeminiToolResponse(
          answerText,
          requestedTools,
          Boolean(stream),
          modelId,
          cid,
          created
        );
        return { response: toolResponse, url: GEMINI_URL, headers: {}, transformedBody: body };
      }

      if (stream) {
        // Pseudo-streaming: send complete response as single SSE chunk
        // Gemini's StreamGenerate returns complete responses, not chunked streams
        const encoder = new TextEncoder();
        const readable = new ReadableStream(
          {
            start(controller) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify(formatStreamChunk(answerText, modelId))}\n\n`
                )
              );
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify(formatStreamChunk("", modelId, "stop"))}\n\n`
                )
              );
              controller.enqueue(encoder.encode("data: [DONE]\n\n"));
              controller.close();
            },
          },
          { highWaterMark: 16384 }
        );
        return {
          response: new Response(readable, {
            status: 200,
            headers: {
              "Content-Type": "text/event-stream",
              "Cache-Control": "no-cache",
              Connection: "keep-alive",
            },
          }),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }

      return {
        response: new Response(JSON.stringify(formatChatCompletion(answerText, modelId)), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    } catch (error) {
      if (error instanceof GeminiWebAttachmentError && !abortStatus(signal)) {
        return attachmentError(error);
      }
      const rawMessage = error instanceof Error ? error.message : "Unknown error";
      // #3516: a missing Playwright browser is a host/config problem, not a transient upstream
      // fault. Surface an actionable error and tag it with the connection-cooldown hint so
      // accountFallback skips the provider circuit breaker and applies a short, non-exponential
      // cooldown instead of looping on a retryable 500.
      if (isMissingBrowserExecutable(rawMessage)) {
        return {
          response: new Response(
            JSON.stringify({
              error:
                "Gemini Web requires the Playwright Chromium browser, which is not installed. " +
                "Run `npx playwright install chromium` on the host (or rebuild the Docker image with browsers).",
            }),
            {
              status: 503,
              headers: {
                "Content-Type": "application/json",
                "X-Omni-Fallback-Hint": "connection_cooldown",
              },
            }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }
      // #9407: Playwright selector/click timeout errors are terminal — they indicate
      // the page DOM does not match expectations (e.g. Gemini changed their UI or
      // the session is so expired it lands on a different page). Return 400 so the
      // account-fallback system does NOT retry this request as a transient 5xx.
      const abortedStatus = abortStatus(signal);
      if (abortedStatus || isBrowserClosedError(rawMessage)) {
        return {
          response: new Response(JSON.stringify({ error: sanitizeErrorMessage(rawMessage) }), {
            status: abortedStatus ?? 502,
            headers: { "Content-Type": "application/json" },
          }),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }
      if (error instanceof Error && isSelectorFailure(error)) {
        return {
          response: new Response(
            JSON.stringify({
              error: sanitizeErrorMessage(rawMessage),
            }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          ),
          url: GEMINI_URL,
          headers: {},
          transformedBody: body,
        };
      }
      return {
        response: new Response(
          JSON.stringify({
            error: sanitizeErrorMessage(rawMessage),
          }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        ),
        url: GEMINI_URL,
        headers: {},
        transformedBody: body,
      };
    } finally {
      if (abortBrowser) signal?.removeEventListener("abort", abortBrowser);
      // Attachment temp files never outlive the request, whatever the outcome.
      await cleanupAttachmentFiles?.().catch(() => {});
      // #13382: close this request's context. The Chromium process stays
      // warm until it has been idle.
      try {
        await context?.close();
      } catch {
        /* ignore close errors */
      }
      // If closing the context threw before its close event fired, release the
      // bridge here; the handle ignores a second release.
      await bridge?.close().catch(() => {});
      if (browser) {
        const { releaseGeminiBrowser } = await import("./gemini-web/browserLease.ts");
        await releaseGeminiBrowser(browser);
      }
    }
  }
}
