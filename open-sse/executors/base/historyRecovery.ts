// One-shot resend for three history faults that otherwise fail every later request of a long
// conversation. The first two are for Claude-format targets only (`claude`, `anthropic`,
// `anthropic-compatible-*`), the third for Responses input. Any other refusal goes back to the client
// as it came:
//   - images: 400 "Too much media", "Too many images", the gateway's "unprocessable ... too many or
//     oversized images", or a 413 -> the older images become text; the newest half stays (or the
//     maximum the error names, when that is lower);
//   - web search: 400 "invalid encrypted_content in search_result block", "invalid encrypted_index in
//     text block", "failed to decrypt web search result content" -> the search calls, their results
//     and the citations are removed;
//   - reasoning: 400 `invalid_encrypted_content` -> the reasoning that another account encrypted is
//     removed. Codex has its own resend (codex/reasoningReplayRejection.ts).
// Each is done once per execute(); `dropped` keeps it applied to a re-run or fallback URL.
// Extracted from BaseExecutor.execute() (base.ts), like advisorRecovery.ts, for the file-size cap.
import { readErrorBodyText } from "../../utils/error.ts";
import { redactUrlQuerySecrets } from "../../utils/errorSanitization.ts";
import {
  CODEX_REASONING_REPLAY_ERROR_CODE,
  matchesReasoningReplayRejectionMessage,
  stripUndecryptableReasoning,
} from "../codex/reasoningReplayRejection.ts";

type Body = Record<string, unknown>;

const IMAGE_PLACEHOLDER = "[Older image removed: the conversation held too many images]";
const SEARCH_PLACEHOLDER = "[Web search removed]";
const IMAGES_KEY = "images:";
const SEARCH_KEY = "web_search";
const REASONING_KEY = "encrypted_reasoning";
const MEDIA_WORDING_RE =
  /too much media|too many images|unprocessable by the model \(too many or oversized images/i;
const LIMIT_RE = /(?:maximum allowed is|>)\s*(\d+)/i;
const SEARCH_WORDING_RE =
  /invalid encrypted_content in search_result block|invalid encrypted_index in text block|failed to decrypt web search result content/;

const asRecord = (value: unknown): Body | null =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Body) : null;

const IMAGE_TYPES = new Set(["image", "image_url", "input_image"]);

type PartSlot = { parts: unknown[]; index: number };

/**
 * Every content part of the body in document order (messages, then `input`): a part's own
 * nested content (a tool_result's images) comes right after the part, before the parts that
 * follow it.
 */
function* walkParts(content: unknown): Generator<PartSlot> {
  if (!Array.isArray(content)) return;
  for (let index = 0; index < content.length; index++) {
    yield { parts: content, index };
    yield* walkParts(asRecord(content[index])?.content);
  }
}

function* walkBodyParts(body: Body): Generator<PartSlot> {
  for (const list of [body.messages, body.input]) {
    for (const entry of Array.isArray(list) ? list : []) yield* walkParts(asRecord(entry)?.content);
  }
}

const isImage = (part: unknown) => IMAGE_TYPES.has(String(asRecord(part)?.type));

function countImages(body: Body): number {
  let total = 0;
  for (const { parts, index } of walkBodyParts(body)) if (isImage(parts[index])) total++;
  return total;
}

/** The reverse tool-name map is non-enumerable: a clone or spread copy loses it unless it is carried over. */
function withToolNameMap(copy: Body, source: Body): Body {
  const toolNameMap = source._toolNameMap;
  if (toolNameMap instanceof Map) {
    Object.defineProperty(copy, "_toolNameMap", {
      value: toolNameMap,
      enumerable: false,
      configurable: true,
      writable: true,
    });
  }
  return copy;
}

/** A copy of the body whose oldest images beyond the newest `keep` are text. Null when none go. */
function keepNewestImages(body: Body, keep: number): Body | null {
  const total = countImages(body);
  if (total <= keep) return null;
  const next = structuredClone(body);
  let toRemove = total - keep;
  for (const { parts, index } of walkBodyParts(next)) {
    if (toRemove <= 0) break;
    const part = asRecord(parts[index]);
    if (!part || !isImage(part)) continue;
    parts[index] = {
      type: part.type === "input_image" ? "input_text" : "text",
      text: IMAGE_PLACEHOLDER,
    };
    toRemove--;
  }
  return withToolNameMap(next, body);
}

/** The text part without web-search citations; the same object when it had none. */
function withoutCitations(part: unknown): unknown {
  const text = asRecord(part);
  if (text?.type !== "text" || !Array.isArray(text.citations)) return part;
  const kept = text.citations.filter((c) => asRecord(c)?.type !== "web_search_result_location");
  if (kept.length === text.citations.length) return part;
  const { citations: _removed, ...rest } = text;
  return kept.length > 0 ? { ...rest, citations: kept } : rest;
}

const isSearchBlock = (part: unknown) => {
  const block = asRecord(part);
  return (
    block?.type === "web_search_tool_result" ||
    (block?.type === "server_tool_use" && block.name === "web_search")
  );
};

/** The message without web-search blocks and citations; null when it had none. */
function withoutSearch(message: unknown): unknown {
  const record = asRecord(message);
  if (!record || !Array.isArray(record.content)) return null;
  const parts: unknown[] = record.content;
  const kept = parts.filter((part) => !isSearchBlock(part)).map(withoutCitations);
  const unchanged = kept.length === parts.length && kept.every((part, i) => part === parts[i]);
  if (unchanged) return null;
  const content = kept.length > 0 ? kept : [{ type: "text", text: SEARCH_PLACEHOLDER }];
  return { ...record, content };
}

function stripWebSearch(body: Body): Body | null {
  if (!Array.isArray(body.messages)) return null;
  let changed = false;
  const messages = body.messages.map((message) => {
    const stripped = withoutSearch(message);
    if (stripped) changed = true;
    return stripped ?? message;
  });
  return changed ? withToolNameMap({ ...body, messages }, body) : null;
}

function stripReasoning(body: Body): Body | null {
  const { body: next, removed } = stripUndecryptableReasoning(body);
  return removed > 0 ? withToolNameMap(next as Body, body) : null;
}

function stripByKey(body: Body, key: string): Body | null {
  if (key === SEARCH_KEY) return stripWebSearch(body);
  if (key === REASONING_KEY) return stripReasoning(body);
  return keepNewestImages(body, Number(key.slice(IMAGES_KEY.length)));
}

/** Keep a freshly built body (re-run, fallback URL) free of what an earlier 400 removed. */
export function reapplyDroppedHistory(body: unknown, dropped: Set<string>): unknown {
  const record = asRecord(body);
  if (!record || dropped.size === 0) return body;
  let next: Body = record;
  for (const key of dropped) next = stripByKey(next, key) ?? next;
  return next;
}

export interface HistoryRecoveryParams {
  response: Response;
  url: string;
  provider: string;
  body: unknown;
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
  /** Serializes (and, for Claude Code protocol, signs) the body before retrying. */
  serializeBody: (body: unknown) => string | Promise<string>;
  /** What was already removed in this execute() (mutated). */
  dropped: Set<string>;
  log?: { info?: (tag: string, message: string) => void } | null;
}

const isClaudeShape = (provider: string) =>
  provider === "claude" || provider === "anthropic" || provider.startsWith("anthropic-compatible-");

function mediaKeep(errText: string, total: number): number {
  const named = Number(LIMIT_RE.exec(errText)?.[1]);
  const half = Math.max(1, Math.floor(total / 2));
  return Number.isFinite(named) && named > 0 ? Math.min(named, half) : half;
}

async function resendWithout(
  params: HistoryRecoveryParams,
  next: Body,
  key: string
): Promise<{ response: Response; body: unknown }> {
  const { response } = params;
  params.dropped.add(key);
  params.log?.info?.(
    "HISTORY_RETRY",
    `Upstream ${response.status} refused ${key} on ${redactUrlQuerySecrets(params.url)}, retrying once without it`
  );
  const retryBody = await params.serializeBody(next);
  // The refused response is replaced: release its body, in parallel with the resend, as the
  // executor's own retries do. Reading a clone does not release the original branch.
  void response.body?.cancel().catch(() => undefined);
  return {
    response: await params.fetchFn(params.url, { ...params.fetchOptions, body: retryBody }),
    body: next,
  };
}

/** The body without reasoning the upstream could not decrypt. Null when that was not the refusal. */
async function withoutRefusedReasoning(
  { response, provider, dropped }: HistoryRecoveryParams,
  body: Body
): Promise<Body | null> {
  if (response.status !== 400 || provider === "codex" || dropped.has(REASONING_KEY)) return null;
  const next = stripReasoning(body);
  if (!next) return null;
  const errText = await readErrorBodyText(response.clone()).catch(() => "");
  const refused =
    errText.includes(CODEX_REASONING_REPLAY_ERROR_CODE) ||
    matchesReasoningReplayRejectionMessage(errText);
  return refused ? next : null;
}

export async function applyHistoryRecovery(
  params: HistoryRecoveryParams
): Promise<{ response: Response; body: unknown }> {
  const { response, body, dropped } = params;
  const record = asRecord(body);
  const status = response.status;
  const unchanged = { response, body };
  if (!record || ![400, 413, 422].includes(status)) return unchanged;
  if (!isClaudeShape(params.provider)) {
    const withoutReasoning = await withoutRefusedReasoning(params, record);
    return withoutReasoning ? resendWithout(params, withoutReasoning, REASONING_KEY) : unchanged;
  }

  const errText = await readErrorBodyText(response.clone()).catch(() => "");
  const imagesRefused =
    !dropped.size || ![...dropped].some((key) => key.startsWith(IMAGES_KEY))
      ? status === 413 || MEDIA_WORDING_RE.test(errText)
      : false;
  let next: Body | null = null;
  let key = "";
  if (imagesRefused) {
    const keep = mediaKeep(errText, countImages(record));
    next = keepNewestImages(record, keep);
    key = IMAGES_KEY + keep;
  } else if (!dropped.has(SEARCH_KEY) && status === 400) {
    if (SEARCH_WORDING_RE.test(errText.toLowerCase().replaceAll("`", ""))) {
      next = stripWebSearch(record);
      key = SEARCH_KEY;
    }
  }
  return next ? resendWithout(params, next, key) : unchanged;
}
