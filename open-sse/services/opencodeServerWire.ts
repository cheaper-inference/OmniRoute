// Pure wire translation for the opencode-server executor
// (executors/opencodeServer.ts): OpenAI chat/Responses requests in, opencode
// session/parts out, and the opencode events/parts back into OpenAI chat or
// Responses payloads and SSE frames. Nothing here does I/O, so every piece can be
// tested without a fake server.
import { randomUUID } from "node:crypto";
import { posix, win32 } from "node:path";

import type {
  EventLike,
  EventProperties,
  OpencodeMessageInfo,
  OpencodePart,
} from "./opencodeServerEventBus.ts";
import { isForwardableFileUrl } from "./opencodeServerSafety.ts";

export type OpencodeServerModel = {
  providerID: string;
  modelID: string;
  name: string;
  isFree: boolean;
  contextLength: number;
  outputLimit: number;
  toolCalling: boolean;
  reasoning: boolean;
  image: boolean;
  synthetic?: boolean;
};

export type OpencodeUsage = {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  prompt_tokens_details: { cached_tokens: number };
  completion_tokens_details: { reasoning_tokens: number };
};

export type ToolCall = {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

export type FilePart = { url: string; mime: string };

export type Turn = { role: string; text: string; files: FilePart[] };

export type NormalizedTools = {
  tools: Array<{ name: string; description: string; parameters: unknown }>;
  choice: unknown;
};

/** A failed turn: the opencode error name and the HTTP status to answer with. */
export type TurnError = { name: string; status: number };

export type TurnResult = {
  info: OpencodeMessageInfo;
  text: string;
  reasoning: string;
  error?: TurnError | null;
};

/**
 * The opencode error of a failed turn — v1 `{ name, data: { statusCode? } }`
 * (assistant message or `session.error` event) or v2 StructuredError
 * `{ type, status? }` — or null. Only the error name/type and an upstream HTTP
 * status are kept: the message text can carry local paths or credentials and
 * never reaches the client (Hard Rule 12).
 */
export function turnErrorOf(error: unknown): TurnError | null {
  if (!error || typeof error !== "object") return null;
  const record = error as {
    name?: unknown;
    type?: unknown;
    data?: { statusCode?: unknown };
    status?: unknown;
  };
  const rawName =
    typeof record.name === "string"
      ? record.name
      : typeof record.type === "string"
        ? record.type
        : "";
  const name = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(rawName) ? rawName : "UnknownError";
  const statusCode = Number(record.data?.statusCode ?? record.status);
  const status =
    Number.isInteger(statusCode) && statusCode >= 400 && statusCode <= 599 ? statusCode : 502;
  return { name, status };
}

export type WireFormat = "chat" | "responses";

const TOOL_PROTOCOL = [
  "You have access to the following functions, but you CANNOT execute them yourself; the caller executes them and sends the result back.",
  "If a function must be called, reply with a single JSON object and nothing else:",
  '{"tool_calls":[{"name":"<exact function name>","arguments":{...}}]}',
  "Rules: use exact function names; arguments must be a JSON object; emit no prose, no markdown fence, no extra keys.",
  "If no function is needed, answer normally as plain text.",
].join("\n");

const ROLE_LABEL: Record<string, string> = {
  user: "[user]",
  assistant: "[assistant]",
  tool: "[tool]",
  system: "[system]",
  developer: "[system]",
};

export function newId(prefix: string): string {
  return `${prefix}${randomUUID().replace(/-/g, "")}`;
}

function isReasoningType(type: unknown): boolean {
  return type === "reasoning" || type === "thinking";
}

// ── CLI binary lookup ────────────────────────────────────────────────────────

/**
 * Known install locations of the opencode CLI for a platform, in lookup order,
 * plus the bare command used when none of them exists (resolved through PATH).
 * Mirrors executors/auggie.ts; the explicit OPENCODE_SERVER_BIN override is
 * handled by the caller.
 */
export function opencodeBinaryCandidates(
  platform: string,
  env: Record<string, string | undefined>
): { candidates: string[]; fallback: string } {
  const home = env.HOME || env.USERPROFILE || "";
  // Explicit posix/win32 joins: the candidate list must not depend on the host
  // the module happens to run on (a Windows dev box still reasons about linux
  // install paths, and vice versa).
  if (platform === "win32") {
    const localAppData = env.LOCALAPPDATA || "";
    return {
      candidates: [
        localAppData ? win32.join(localAppData, "opencode", "bin", "opencode.exe") : "",
        win32.join(home, "AppData", "Roaming", "npm", "opencode.cmd"),
        win32.join(
          home,
          ".bun",
          "install",
          "global",
          "node_modules",
          "opencode-ai",
          "bin",
          "opencode.exe"
        ),
        win32.join(home, ".bun", "bin", "opencode.exe"),
      ].filter(Boolean),
      fallback: "opencode.cmd",
    };
  }
  return {
    candidates: [
      posix.join(home, ".bun", "bin", "opencode"),
      "/usr/local/bin/opencode",
      "/opt/homebrew/bin/opencode",
    ],
    fallback: "opencode",
  };
}

/** First candidate for which `exists` holds; a throwing probe just moves on. */
export function firstExistingPath(
  candidates: string[],
  exists: (candidate: string) => boolean
): string | null {
  for (const candidate of candidates) {
    try {
      if (exists(candidate)) return candidate;
    } catch {
      /* keep looking */
    }
  }
  return null;
}

// ── Model catalog (/config/providers) ────────────────────────────────────────

export type RawCatalogModel = Partial<OpencodeServerModel> & {
  cost?: Record<string, number>;
  limit?: Record<string, number>;
  capabilities?: Record<string, unknown>;
};

export type CatalogPayload = {
  providers?: Array<{ id: string; models?: Record<string, RawCatalogModel> }>;
  default?: Record<string, string>;
};

function isFreeModel(cost: Record<string, number> | undefined): boolean {
  return Number(cost?.input ?? 0) === 0 && Number(cost?.output ?? 0) === 0;
}

function modelLimits(limit: Record<string, number> | undefined): {
  contextLength: number;
  outputLimit: number;
} {
  return {
    contextLength: Number(limit?.context ?? 0),
    outputLimit: Number(limit?.output ?? 0),
  };
}

function modelCapabilities(capabilities: Record<string, unknown> | undefined): {
  toolCalling: boolean;
  reasoning: boolean;
  image: boolean;
} {
  return {
    toolCalling: Boolean(capabilities?.toolcall),
    reasoning: Boolean(capabilities?.reasoning),
    image: Boolean((capabilities?.input as { image?: boolean } | undefined)?.image),
  };
}

export function catalogModelFromRaw(
  providerID: string,
  modelID: string,
  raw: RawCatalogModel | undefined
): OpencodeServerModel {
  return {
    providerID,
    modelID,
    name: raw?.name || modelID,
    isFree: isFreeModel(raw?.cost),
    ...modelLimits(raw?.limit),
    ...modelCapabilities(raw?.capabilities),
  };
}

function pickDefaultProvider(defaults: Record<string, string> | undefined): string {
  if (defaults?.opencode) return "opencode";
  return Object.keys(defaults || {})[0] || "opencode";
}

/** Indexes /config/providers by bare model id; the first provider listing a model wins. */
export function parseCatalog(payload: CatalogPayload | null | undefined): {
  byModel: Map<string, OpencodeServerModel>;
  defaultProvider: string;
} {
  const byModel = new Map<string, OpencodeServerModel>();
  for (const provider of payload?.providers || []) {
    for (const [modelID, raw] of Object.entries(provider.models || {})) {
      if (!byModel.has(modelID))
        byModel.set(modelID, catalogModelFromRaw(provider.id, modelID, raw));
    }
  }
  return { byModel, defaultProvider: pickDefaultProvider(payload?.default) };
}

// ── Model catalog (v2 GET /api/model) ───────────────────────────────────────

export type V2CatalogModel = {
  id?: unknown;
  modelID?: unknown;
  providerID?: unknown;
  name?: unknown;
  type?: unknown;
  enabled?: unknown;
  capabilities?: {
    tools?: unknown;
    input?: unknown;
    output?: unknown;
  };
  cost?: unknown;
  limit?: { context?: unknown; output?: unknown };
};

export type V2CatalogPayload = { data?: unknown };

function v2CostIsFree(cost: unknown): boolean {
  if (!Array.isArray(cost)) return true;
  return cost.every((entry) => {
    if (!entry || typeof entry !== "object") return true;
    const record = entry as { input?: unknown; output?: unknown };
    return Number(record.input ?? 0) === 0 && Number(record.output ?? 0) === 0;
  });
}

function stringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function trimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** The original string when it has non-whitespace content (untrimmed), else null. */
function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function v2ModelFromRaw(id: string, providerID: string, raw: V2CatalogModel): OpencodeServerModel {
  const capabilities =
    raw.capabilities && typeof raw.capabilities === "object" ? raw.capabilities : {};
  const inputs = stringList(capabilities.input);
  const outputs = stringList(capabilities.output);
  const limit = raw.limit && typeof raw.limit === "object" ? raw.limit : {};
  return {
    providerID,
    modelID: id,
    name: nonEmptyString(raw.name) ?? id,
    isFree: v2CostIsFree(raw.cost),
    contextLength: Number(limit.context ?? 0),
    outputLimit: Number(limit.output ?? 0),
    toolCalling: Boolean(capabilities.tools),
    reasoning: outputs.includes("reasoning") || outputs.includes("thinking"),
    image: inputs.includes("image"),
  };
}

type V2CatalogEntry = {
  id: string;
  providerID: string;
  upstreamID: string;
  model: OpencodeServerModel;
};

/** One enabled chat entry of the v2 catalog, or null for anything not exposed. */
function v2CatalogEntry(entry: unknown): V2CatalogEntry | null {
  if (!entry || typeof entry !== "object") return null;
  const raw = entry as V2CatalogModel;
  if (raw.enabled === false) return null;
  const type = typeof raw.type === "string" ? raw.type : "chat";
  if (type !== "chat") return null;
  const id = trimmedString(raw.id);
  const providerID = trimmedString(raw.providerID);
  if (!id || !providerID) return null;
  return {
    id,
    providerID,
    upstreamID: trimmedString(raw.modelID),
    model: v2ModelFromRaw(id, providerID, raw),
  };
}

/**
 * Indexes the v2 catalog (`{ data: Model.Info[] }`). Only enabled chat models
 * are exposed; each is keyed by its reference id (`Model.Ref.id`) and by its
 * upstream `modelID` when the two differ. Session model refs use `id`, so the
 * catalog entry stores that id as `modelID`.
 */
export function parseV2Catalog(payload: V2CatalogPayload | null | undefined): {
  byModel: Map<string, OpencodeServerModel>;
  defaultProvider: string;
} {
  const byModel = new Map<string, OpencodeServerModel>();
  const aliases: Array<[string, OpencodeServerModel]> = [];
  let defaultProvider = "opencode";
  let hasProvider = false;
  const list = Array.isArray(payload?.data) ? payload.data : [];
  for (const entry of list) {
    const parsed = v2CatalogEntry(entry);
    if (!parsed) continue;
    if (!hasProvider) {
      defaultProvider = parsed.providerID;
      hasProvider = true;
    }
    if (!byModel.has(parsed.id)) byModel.set(parsed.id, parsed.model);
    if (parsed.upstreamID && parsed.upstreamID !== parsed.id) {
      aliases.push([parsed.upstreamID, parsed.model]);
    }
  }
  // Canonical reference ids always win over another model's upstream alias.
  for (const [alias, model] of aliases) {
    if (!byModel.has(alias)) byModel.set(alias, model);
  }
  return { byModel, defaultProvider };
}

// ── Request: OpenAI messages → opencode parts ────────────────────────────────

export function textOf(content: unknown): string {
  if (content == null) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (!part || typeof part !== "object") return "";
        const type = (part as { type?: string }).type;
        if (type !== "text" && type !== "input_text" && type !== "output_text") return "";
        return String((part as { text?: unknown }).text || "");
      })
      .filter(Boolean)
      .join("\n");
  }
  if (typeof content === "object" && typeof (content as { text?: unknown }).text === "string") {
    return String((content as { text: string }).text);
  }
  return "";
}

export function mimeFromUrl(url: string): string {
  const dataMatch = /^data:([^;,]+)/.exec(url);
  if (dataMatch) return dataMatch[1];
  const ext = url.split("?")[0].split(".").pop()?.toLowerCase();
  const map: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    pdf: "application/pdf",
  };
  return map[ext || ""] || "application/octet-stream";
}

function mimeExtension(mime: string): string {
  const map: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/gif": "gif",
    "image/webp": "webp",
    "application/pdf": "pdf",
  };
  return map[mime] || "bin";
}

type PartRecord = Record<string, unknown>;

// Only https/data URLs on public hosts are forwarded (see opencodeServerSafety.ts);
// an explicit mime wins over the one guessed from the URL.
function forwardableFile(url: string | undefined, explicitMime: unknown): FilePart | null {
  if (!isForwardableFileUrl(url)) return null;
  return { url, mime: explicitMime ? String(explicitMime) : mimeFromUrl(url) };
}

function imageUrlFile(record: PartRecord): FilePart | null {
  const imageUrl = record.image_url as { url?: string; mime?: string } | string | undefined;
  if (typeof imageUrl === "string") return forwardableFile(imageUrl, undefined);
  return forwardableFile(imageUrl?.url, imageUrl?.mime);
}

function inputImageFile(record: PartRecord): FilePart | null {
  const imageUrl = record.image_url as string | { url?: string } | undefined;
  const url =
    typeof imageUrl === "string" ? imageUrl : imageUrl?.url || (record.url as string | undefined);
  return forwardableFile(url, record.mime_type);
}

function inputFileFile(record: PartRecord): FilePart | null {
  const url = (record.file_url as string | undefined) || (record.url as string | undefined);
  return forwardableFile(url, record.mime_type);
}

/** Chat Completions `file` part: the data URL is inside `file`. */
function chatFileFile(record: PartRecord): FilePart | null {
  const file = record.file as { file_data?: string; mime_type?: string } | undefined;
  return forwardableFile(file?.file_data, file?.mime_type);
}

function inputAudioFile(record: PartRecord): FilePart | null {
  const audio = record.input_audio as { data?: string; format?: string } | undefined;
  if (!audio?.data) return null;
  const subtype = audio.format === "mp3" ? "mpeg" : audio.format || "wav";
  return forwardableFile(`data:audio/${subtype};base64,${audio.data}`, undefined);
}

function videoUrlFile(record: PartRecord): FilePart | null {
  const video = record.video_url as { url?: string } | string | undefined;
  return forwardableFile(typeof video === "string" ? video : video?.url, undefined);
}

const FILE_PART_READERS = new Map<string, (record: PartRecord) => FilePart | null>([
  ["image_url", imageUrlFile],
  ["input_image", inputImageFile],
  ["input_file", inputFileFile],
  ["file", chatFileFile],
  ["input_audio", inputAudioFile],
  ["video_url", videoUrlFile],
]);

export function collectFiles(content: unknown): FilePart[] {
  if (!Array.isArray(content)) return [];
  const files: FilePart[] = [];
  for (const part of content) {
    if (!part || typeof part !== "object") continue;
    const record = part as PartRecord;
    const read = FILE_PART_READERS.get(String(record.type || ""));
    const file = read ? read(record) : null;
    if (file) files.push(file);
  }
  return files;
}

function rawMessages(body: Record<string, unknown>): unknown[] {
  if (Array.isArray(body.messages)) return body.messages as unknown[];
  if (Array.isArray(body.input)) return body.input as unknown[];
  if (typeof body.input === "string" && body.input.trim()) {
    return [{ role: "user", content: body.input }];
  }
  return [];
}

function toTurn(record: PartRecord, role: string, text: string): Turn {
  if (typeof record.type === "string" && record.type.startsWith("function_")) {
    return { role: "tool", text: `${String(record.name || "function")} -> ${text}`, files: [] };
  }
  return { role, text, files: collectFiles(record.content) };
}

type ChatToolCall = { id?: unknown; function?: { name?: unknown; arguments?: unknown } };

// Chat Completions `arguments` is a JSON string; the envelope the model is told to
// emit carries an object, so a parseable string is replayed as one.
function replayedArguments(value: unknown): unknown {
  if (typeof value !== "string") return value ?? {};
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

// An assistant turn that called tools usually has `content: null`. Its calls are
// replayed in the same envelope the model was told to emit (see TOOL_PROTOCOL),
// otherwise the next turn shows a bare tool result with no record of the call.
function assistantToolCallTurn(
  record: PartRecord,
  text: string,
  toolNames: Map<string, string>
): Turn | null {
  if (!Array.isArray(record.tool_calls) || record.tool_calls.length === 0) return null;
  const calls = (record.tool_calls as ChatToolCall[]).map((call) => {
    const name = String(call?.function?.name || "");
    if (call?.id !== undefined && name) toolNames.set(String(call.id), name);
    return { name, arguments: replayedArguments(call?.function?.arguments) };
  });
  const envelope = JSON.stringify({ tool_calls: calls });
  return { role: "assistant", text: text ? `${text}\n${envelope}` : envelope, files: [] };
}

// A Chat Completions tool result names its call only by `tool_call_id`; label it
// with the function name, like a Responses function output.
function toolResultTurn(record: PartRecord, text: string, toolNames: Map<string, string>): Turn {
  const name = toolNames.get(String(record.tool_call_id ?? "")) || record.name;
  return { role: "tool", text: name ? `${String(name)} -> ${text}` : text, files: [] };
}

// opencode's message API carries a single role per message, and the executor is
// stateless (the client replays history, exactly like the OpenAI API). Turns are
// therefore flattened into one user message with explicit role labels.
export function buildTurns(body: Record<string, unknown>): {
  systemChunks: string[];
  turns: Turn[];
} {
  const systemChunks: string[] = [];
  const turns: Turn[] = [];
  const toolNames = new Map<string, string>();
  for (const message of rawMessages(body)) {
    if (!message || typeof message !== "object") continue;
    const record = message as PartRecord;
    const role = String(record.role || "user");
    const text = textOf(record.content);
    if (role === "system" || role === "developer") {
      if (text) systemChunks.push(text);
      continue;
    }
    const callTurn = role === "assistant" ? assistantToolCallTurn(record, text, toolNames) : null;
    if (callTurn) turns.push(callTurn);
    else if (role === "tool") turns.push(toolResultTurn(record, text, toolNames));
    else turns.push(toTurn(record, role, text));
  }
  return { systemChunks, turns };
}

export function buildParts(turns: Turn[]): OpencodePart[] {
  const parts: OpencodePart[] = [];
  const lines: string[] = [];
  for (const turn of turns) {
    if (turn.text) lines.push(`${ROLE_LABEL[turn.role] || `[${turn.role}]`} ${turn.text}`);
    for (const file of turn.files) {
      if (!file.url) continue;
      parts.push({
        type: "file",
        mime: file.mime || "application/octet-stream",
        filename: `attachment.${mimeExtension(file.mime)}`,
        url: file.url,
      } as unknown as OpencodePart);
      lines.push(`${ROLE_LABEL[turn.role] || "[user]"} [attachment: ${file.mime || "file"}]`);
    }
  }
  const text = lines.join("\n\n").trim();
  if (text) parts.unshift({ type: "text", text });
  if (!parts.length) parts.push({ type: "text", text: "" });
  return parts;
}

export type V2Prompt = {
  text: string;
  files: Array<{ uri: string; name?: string }>;
};

/**
 * v2 session-wide rule applied after the agent's own rules (last match wins):
 * deny every tool action, so a request can never execute commands/files even
 * though v2 has no per-request `tools: {}` override.
 */
export const V2_DENY_ALL_PERMISSIONS = [{ action: "*", resource: "*", effect: "deny" }] as const;

/**
 * Builds a v2 prompt (`POST /api/session/:id/prompt` takes flat text + file
 * attachments; there is no per-request system/tools override). System chunks
 * and the tool protocol therefore go into the prompt text, and only `data:`
 * attachments are forwarded: v2 accepts `file:`/`data:`/`media:` URIs, and a
 * client-supplied `file:` URL would read arbitrary files on the server.
 */
export function buildV2Prompt(body: Record<string, unknown>, extraSystem = ""): V2Prompt {
  const { systemChunks, turns } = buildTurns(body);
  const lines: string[] = [];
  for (const chunk of [...systemChunks, extraSystem]) {
    if (chunk && chunk.trim()) lines.push(`[system] ${chunk}`);
  }
  const files: V2Prompt["files"] = [];
  for (const turn of turns) {
    if (turn.text) lines.push(`${ROLE_LABEL[turn.role] || `[${turn.role}]`} ${turn.text}`);
    for (const file of turn.files) {
      if (!file.url || !file.url.startsWith("data:")) continue;
      files.push({ uri: file.url, name: `attachment.${mimeExtension(file.mime)}` });
      lines.push(`${ROLE_LABEL[turn.role] || "[user]"} [attachment: ${file.mime || "file"}]`);
    }
  }
  return { text: lines.join("\n\n").trim(), files };
}

// ── Tools ────────────────────────────────────────────────────────────────────

export function normalizeTools(body: Record<string, unknown>): NormalizedTools {
  const list = Array.isArray(body.tools) ? (body.tools as unknown[]) : [];
  const tools = list
    .map((entry) => {
      const record = (entry || {}) as Record<string, unknown>;
      const fn = (record.function || record) as Record<string, unknown>;
      if (!fn || typeof fn.name !== "string") return null;
      return {
        name: fn.name,
        description: String(fn.description || ""),
        parameters: fn.parameters ?? { type: "object", properties: {} },
      };
    })
    .filter(
      (tool): tool is { name: string; description: string; parameters: unknown } => tool !== null
    );

  let choice: unknown = body.tool_choice;
  if (choice && typeof choice === "object") {
    const record = choice as Record<string, unknown>;
    if (record.type === "function") {
      const fn = record.function as Record<string, unknown> | undefined;
      choice = { type: "function", name: fn?.name || record.name };
    } else {
      choice = record.type || null;
    }
  }
  return { tools, choice: choice ?? "auto" };
}

export function toolInstruction({ tools, choice }: NormalizedTools): string {
  if (!tools.length || choice === "none") return "";
  const listing = tools.map((tool) => `- ${tool.name}: ${tool.description}`).join("\n");
  let head = TOOL_PROTOCOL;
  if (choice === "required") head += "\nYou MUST reply with the tool_calls JSON object.";
  if (choice && typeof choice === "object") {
    const named = choice as { type?: string; name?: string };
    if (named.type === "function" && named.name) {
      head += `\nYou MUST call exactly "${named.name}" and nothing else.`;
    }
  }
  return `${head}\n\nAvailable functions:\n${listing}`;
}

type RawToolCall = { name?: string; arguments?: unknown };

/** The `{...}` object of a reply, unwrapped from a ```json fence when present. */
function extractEnvelope(text: string): { tool_calls?: RawToolCall[] } | null {
  const trimmed = text.trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(trimmed);
  const candidate = (fenced ? fenced[1] : trimmed).trim();
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1));
  } catch {
    return null;
  }
}

function toToolCall(call: RawToolCall | null, allowed: Set<string>): ToolCall | null {
  const name = call && typeof call === "object" ? call.name : null;
  if (!name || (allowed.size > 0 && !allowed.has(name))) return null;
  const args = call.arguments;
  return {
    id: newId("call_"),
    type: "function",
    function: {
      name: String(name),
      arguments: typeof args === "string" ? args : JSON.stringify(args ?? {}),
    },
  };
}

// The opencode server is agentic: it would execute the tool itself and only return
// prose. That breaks OpenAI semantics, where the client owns tool execution, so
// tools are surfaced as an instruction and the envelope is translated back into
// OpenAI tool_calls. One unknown or nameless call rejects the whole envelope.
export function parseToolEnvelope(
  text: string,
  tools: NormalizedTools["tools"]
): ToolCall[] | null {
  if (!text) return null;
  const parsed = extractEnvelope(text);
  const calls = Array.isArray(parsed?.tool_calls) ? parsed.tool_calls : null;
  if (!calls || !calls.length) return null;
  const allowed = new Set(tools.map((tool) => tool.name));
  const out: ToolCall[] = [];
  for (const call of calls) {
    const toolCall = toToolCall(call, allowed);
    if (!toolCall) return null;
    out.push(toolCall);
  }
  return out;
}

// ── Response: opencode turn → OpenAI chat / Responses ────────────────────────

export function usageFromTokens(tokens: OpencodeMessageInfo["tokens"]): OpencodeUsage {
  const input = Number(tokens?.input ?? 0);
  const output = Number(tokens?.output ?? 0);
  const reasoning = Number(tokens?.reasoning ?? 0);
  const cacheRead = Number(tokens?.cache?.read ?? 0);
  return {
    prompt_tokens: input + cacheRead,
    completion_tokens: output,
    total_tokens: input + output + reasoning + cacheRead,
    prompt_tokens_details: { cached_tokens: cacheRead },
    completion_tokens_details: { reasoning_tokens: reasoning },
  };
}

export function finishReason(info: OpencodeMessageInfo | null, hasToolCalls: boolean): string {
  if (hasToolCalls) return "tool_calls";
  const finish = String(info?.finish || "stop");
  if (finish === "length" || finish === "max_tokens") return "length";
  return "stop";
}

export function sseLine(payload: unknown): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

export function chunkEnvelope(args: {
  id: string;
  created: number;
  model: string;
  delta: Record<string, unknown>;
  finishReason?: string | null;
}): Record<string, unknown> {
  return {
    id: args.id,
    object: "chat.completion.chunk",
    created: args.created,
    model: args.model,
    choices: [{ index: 0, delta: args.delta, finish_reason: args.finishReason ?? null }],
  };
}

/** Result of a blocking `POST /session/:id/message` turn. */
export function turnResultFromParts(
  info: OpencodeMessageInfo | undefined,
  parts: OpencodePart[] | undefined
): TurnResult {
  const list = parts || [];
  const error = turnErrorOf(info?.error);
  const joinText = (keep: (part: OpencodePart) => boolean): string =>
    list
      .filter(keep)
      .map((part) => part.text || "")
      .join("");
  return {
    info: info || {},
    text: joinText((part) => part.type === "text"),
    reasoning: joinText((part) => isReasoningType(part.type)),
    ...(error ? { error } : {}),
  };
}

type V2Message = {
  id?: unknown;
  type?: unknown;
  finish?: unknown;
  error?: unknown;
  tokens?: unknown;
  content?: unknown;
};

function emptyTokenUsage(): NonNullable<OpencodeMessageInfo["tokens"]> {
  return { input: 0, output: 0, reasoning: 0, cache: { read: 0, write: 0 } };
}

function addTokenUsage(
  target: NonNullable<OpencodeMessageInfo["tokens"]>,
  source: unknown
): boolean {
  if (!source || typeof source !== "object") return false;
  const record = source as {
    input?: unknown;
    output?: unknown;
    reasoning?: unknown;
    cache?: { read?: unknown; write?: unknown };
  };
  const num = (value: unknown): number => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  };
  target.input = (target.input || 0) + num(record.input);
  target.output = (target.output || 0) + num(record.output);
  target.reasoning = (target.reasoning || 0) + num(record.reasoning);
  target.cache = target.cache || { read: 0, write: 0 };
  target.cache.read = (target.cache.read || 0) + num(record.cache?.read);
  target.cache.write = (target.cache.write || 0) + num(record.cache?.write);
  return true;
}

type V2TurnState = {
  sawAssistant: boolean;
  sawTokens: boolean;
  id?: string;
  finish?: string;
  error: unknown;
  idleError: unknown;
};

/** `{ data: [...] }` or a bare list; anything else is an empty turn. */
function v2MessageList(messages: unknown): unknown[] {
  if (Array.isArray(messages)) return messages;
  const data = (messages as { data?: unknown } | null)?.data;
  return Array.isArray(data) ? data : [];
}

function appendV2Content(content: unknown, texts: string[], reasonings: string[]): void {
  if (!Array.isArray(content)) return;
  for (const part of content) {
    if (!part || typeof part !== "object") continue;
    const contentPart = part as { type?: unknown; text?: unknown };
    if (typeof contentPart.text !== "string") continue;
    if (contentPart.type === "text") texts.push(contentPart.text);
    else if (isReasoningType(contentPart.type)) reasonings.push(contentPart.text);
  }
}

/** Folds one assistant or idle message-list entry into the turn state. */
function foldV2Message(
  entry: unknown,
  state: V2TurnState,
  texts: string[],
  reasonings: string[],
  tokens: NonNullable<OpencodeMessageInfo["tokens"]>
): void {
  if (!entry || typeof entry !== "object") return;
  const record = entry as V2Message;
  if (record.type === "idle") {
    if (record.error) state.idleError = record.error;
    return;
  }
  if (record.type !== "assistant") return;
  foldV2Assistant(record, state, texts, reasonings, tokens);
}

/** Folds one assistant message into the turn state (id, finish, error, tokens). */
function foldV2Assistant(
  record: V2Message,
  state: V2TurnState,
  texts: string[],
  reasonings: string[],
  tokens: NonNullable<OpencodeMessageInfo["tokens"]>
): void {
  state.sawAssistant = true;
  if (typeof record.id === "string") state.id = record.id;
  if (typeof record.finish === "string") state.finish = record.finish;
  if (record.error) state.error = record.error;
  appendV2Content(record.content, texts, reasonings);
  if (addTokenUsage(tokens, record.tokens)) state.sawTokens = true;
}

function v2TurnInfo(
  state: V2TurnState,
  tokens: NonNullable<OpencodeMessageInfo["tokens"]>
): OpencodeMessageInfo {
  if (!state.sawAssistant) return {};
  return {
    role: "assistant",
    ...(state.id ? { id: state.id } : {}),
    ...(state.finish ? { finish: state.finish } : {}),
    ...(state.sawTokens ? { tokens } : {}),
    ...(state.error ? { error: state.error } : {}),
  };
}

/**
 * Result of a v2 `GET /api/session/:id/message` response (`{ data: Session.Message.Info[] }`).
 * A fresh session holds only this turn's messages; assistant content parts are
 * joined per type (like v1 parts) and tokens are summed across assistant steps.
 */
export function turnResultFromV2Messages(messages: unknown): TurnResult {
  const texts: string[] = [];
  const reasonings: string[] = [];
  const tokens = emptyTokenUsage();
  const state: V2TurnState = {
    sawAssistant: false,
    sawTokens: false,
    error: null,
    idleError: null,
  };
  for (const entry of v2MessageList(messages)) {
    foldV2Message(entry, state, texts, reasonings, tokens);
  }
  const turnError = turnErrorOf(state.error || state.idleError);
  return {
    info: v2TurnInfo(state, tokens),
    text: texts.join(""),
    reasoning: reasonings.join(""),
    ...(turnError ? { error: turnError } : {}),
  };
}

export function buildChatCompletion(args: {
  id: string;
  created: number;
  model: string;
  text: string;
  reasoning: string;
  toolCalls: ToolCall[] | null;
  info: OpencodeMessageInfo | null;
}): Record<string, unknown> {
  const message: Record<string, unknown> = { role: "assistant", content: args.text || null };
  if (args.reasoning) message.reasoning_content = args.reasoning;
  if (args.toolCalls && args.toolCalls.length) message.tool_calls = args.toolCalls;
  return {
    id: args.id,
    object: "chat.completion",
    created: args.created,
    model: args.model,
    choices: [
      {
        index: 0,
        message,
        finish_reason: finishReason(args.info, !!(args.toolCalls && args.toolCalls.length)),
      },
    ],
    usage: usageFromTokens(args.info?.tokens),
  };
}

export function buildResponsesPayload(args: {
  id: string;
  created: number;
  model: string;
  text: string;
  toolCalls: ToolCall[] | null;
  info: OpencodeMessageInfo | null;
}): Record<string, unknown> {
  const usage = usageFromTokens(args.info?.tokens);
  const output: Array<Record<string, unknown>> = [];
  if (args.text) {
    output.push({
      type: "message",
      id: newId("msg_"),
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: args.text, annotations: [] }],
    });
  }
  for (const call of args.toolCalls || []) {
    output.push({
      type: "function_call",
      id: newId("fc_"),
      call_id: call.id,
      name: call.function.name,
      arguments: call.function.arguments,
      status: "completed",
    });
  }
  return {
    id: args.id,
    object: "response",
    created_at: args.created,
    status: "completed",
    model: args.model,
    output,
    output_text: args.text || "",
    parallel_tool_calls: false,
    tool_choice: args.toolCalls && args.toolCalls.length ? "required" : "none",
    usage: {
      input_tokens: usage.prompt_tokens,
      output_tokens: usage.completion_tokens,
      total_tokens: usage.total_tokens,
      output_tokens_details: { reasoning_tokens: usage.completion_tokens_details.reasoning_tokens },
      input_tokens_details: { cached_tokens: usage.prompt_tokens_details.cached_tokens },
    },
  };
}

export function detectWireFormat(
  body: Record<string, unknown>,
  clientHeaders?: Record<string, string> | null
): WireFormat {
  const explicit =
    clientHeaders?.["x-omniroute-opencode-format"] || clientHeaders?.["x-opencode-wire"];
  if (explicit) return String(explicit).includes("response") ? "responses" : "chat";
  if (Array.isArray(body.input) && !Array.isArray(body.messages)) return "responses";
  if (typeof body.input === "string" && !body.messages) return "responses";
  return "chat";
}

// ── Streaming turn: /event frames → text/reasoning deltas ────────────────────

/**
 * What a `message.part.updated` frame adds on top of what was already forwarded
 * for that part. Models that never emit `message.part.delta` still stream: the
 * growing part.text is diffed against what was sent. `null` = nothing new;
 * `chunk: null` = record the text but forward nothing; `countsAsDelta: false` =
 * the part was rewritten (not appended), so it is forwarded but kept out of the
 * delta transcript.
 */
export function partTextEmission(
  seen: string | undefined,
  text: string
): { chunk: string | null; countsAsDelta: boolean } | null {
  if (seen === undefined) return { chunk: text || null, countsAsDelta: true };
  if (text.startsWith(seen) && text.length > seen.length) {
    return { chunk: text.slice(seen.length), countsAsDelta: true };
  }
  if (text !== seen) return { chunk: text, countsAsDelta: false };
  return null;
}

export type TurnSinks = {
  onText?: (delta: string) => void;
  onReasoning?: (delta: string) => void;
};

function appendTo(map: Map<string, string>, key: string, delta: string): void {
  map.set(key, (map.get(key) || "") + delta);
}

/**
 * Folds one session's /event frames into the assistant's text and reasoning,
 * forwarding each new piece to the sinks as it arrives. Frames of the echoed user
 * prompt are ignored: only parts of messages announced as `assistant` count.
 */
export class OpencodeTurnCollector {
  private readonly textParts = new Map<string, string>();
  private readonly reasoningParts = new Map<string, string>();
  private readonly emittedText = new Map<string, string>();
  private readonly emittedReasoning = new Map<string, string>();
  private readonly deltaText: string[] = [];
  private readonly assistantMessages = new Set<string>();
  private info: OpencodeMessageInfo = {};
  private error: TurnError | null = null;

  constructor(private readonly sinks: TurnSinks = {}) {}

  handle(event: EventLike): void {
    const properties = (event?.properties || {}) as EventProperties;
    if (event.type === "message.updated") this.onMessageUpdated(properties);
    else if (event.type === "message.part.delta") this.onPartDelta(properties);
    else if (event.type === "message.part.updated") this.onPartUpdated(properties);
    else if (event.type === "session.error")
      this.error = turnErrorOf(properties.error) || this.error;
  }

  result(): TurnResult {
    const error = turnErrorOf(this.info.error) || this.error;
    const joined = (map: Map<string, string>): string =>
      [...map.values()].filter((value) => value.length > 0).join("");
    return {
      info: this.info,
      text: joined(this.textParts) || this.deltaText.join(""),
      reasoning: joined(this.reasoningParts),
      ...(error ? { error } : {}),
    };
  }

  private isAssistant(messageID?: string): boolean {
    return !!messageID && this.assistantMessages.size > 0 && this.assistantMessages.has(messageID);
  }

  private onMessageUpdated(properties: EventProperties): void {
    const messageInfo = properties.info as OpencodeMessageInfo | undefined;
    if (messageInfo?.role !== "assistant") return;
    if (messageInfo.id) this.assistantMessages.add(messageInfo.id);
    if (messageInfo.sessionID) this.info = messageInfo;
  }

  private onPartDelta(properties: EventProperties): void {
    const delta = properties.delta;
    if (typeof delta !== "string" || !delta) return;
    if (!this.isAssistant(properties.messageID)) return;
    const field = String(properties.field || "");
    const partId = String(properties.partID || "__stream__");
    if (field === "text") {
      appendTo(this.emittedText, partId, delta);
      this.deltaText.push(delta);
      this.sinks.onText?.(delta);
    } else if (isReasoningType(field)) {
      appendTo(this.emittedReasoning, partId, delta);
      this.sinks.onReasoning?.(delta);
    }
  }

  private onPartUpdated(properties: EventProperties): void {
    const part = (properties.part || {}) as OpencodePart;
    if (!this.isAssistant(part.messageID)) return;
    if (typeof part.text !== "string") return;
    const isReasoning = isReasoningType(part.type);
    const key = String(part.id || part.messageID || "__stream__");
    (isReasoning ? this.reasoningParts : this.textParts).set(key, part.text);
    const emitted = isReasoning ? this.emittedReasoning : this.emittedText;
    const emission = partTextEmission(emitted.get(key), part.text);
    if (!emission) return;
    emitted.set(key, part.text);
    if (emission.chunk === null) return;
    if (emission.countsAsDelta && !isReasoning) this.deltaText.push(emission.chunk);
    (isReasoning ? this.sinks.onReasoning : this.sinks.onText)?.(emission.chunk);
  }
}

function v2SegmentKey(data: Record<string, unknown>): string {
  const messageID = typeof data.assistantMessageID === "string" ? data.assistantMessageID : "";
  const ordinal = Number(data.ordinal);
  return `${messageID}:${Number.isFinite(ordinal) ? ordinal : 0}`;
}

/**
 * Terminal v2 events for a turn on a fresh session. v2 emits both the newer
 * `session.execution.*` lifecycle and the `session.idle` / `session.status`
 * idle markers; any of them means no more deltas will arrive.
 */
export function isV2TerminalEvent(event: EventLike): boolean {
  if (!event?.type) return false;
  if (
    event.type === "session.idle" ||
    event.type === "session.execution.succeeded" ||
    event.type === "session.execution.failed" ||
    event.type === "session.execution.interrupted"
  ) {
    return true;
  }
  if (event.type === "session.status") {
    const status = (event.data || {}).status as { type?: unknown } | undefined;
    return status?.type === "idle";
  }
  return false;
}

/**
 * Folds a v2 session's events (`event.data`, `session.text.delta` /
 * `session.reasoning.delta` and their `.ended` snapshots, `session.step.*`,
 * `session.execution.*`) into the assistant turn. `ended` snapshots are used
 * when their deltas were not seen, and never re-emit text already forwarded.
 */
export class OpencodeV2TurnCollector {
  private readonly textParts = new Map<string, string>();
  private readonly reasoningParts = new Map<string, string>();
  private readonly deltaText: string[] = [];
  private readonly tokens = emptyTokenUsage();
  private info: OpencodeMessageInfo = { role: "assistant" };

  constructor(private readonly sinks: TurnSinks = {}) {}

  handle(event: EventLike): void {
    const data = (event?.data || {}) as Record<string, unknown>;
    if (event.type === "session.text.delta") this.onDelta(data, "text");
    else if (event.type === "session.reasoning.delta") this.onDelta(data, "reasoning");
    else if (event.type === "session.text.ended") this.onEnded(data, "text");
    else if (event.type === "session.reasoning.ended") this.onEnded(data, "reasoning");
    else if (event.type === "session.step.started") this.onStepStarted(data);
    else if (event.type === "session.step.ended") this.onStepEnded(data);
    else if (event.type === "session.step.failed") this.onStepFailed(data);
    else if (event.type === "session.execution.failed") this.onExecutionFailed(data);
    else if (event.type === "session.execution.interrupted") this.onExecutionInterrupted(data);
  }

  result(): TurnResult {
    const joined = (map: Map<string, string>): string =>
      [...map.values()].filter((value) => value.length > 0).join("");
    const text = joined(this.textParts) || this.deltaText.join("");
    const reasoning = joined(this.reasoningParts);
    const error = turnErrorOf(this.info.error);
    return {
      info: { ...this.info },
      text,
      reasoning,
      ...(error ? { error } : {}),
    };
  }

  private tokenSnapshot(): void {
    const cache = this.tokens.cache || { read: 0, write: 0 };
    this.info.tokens = {
      input: this.tokens.input,
      output: this.tokens.output,
      reasoning: this.tokens.reasoning,
      cache: { read: cache.read, write: cache.write },
    };
  }

  private onDelta(data: Record<string, unknown>, kind: "text" | "reasoning"): void {
    const delta = typeof data.delta === "string" ? data.delta : "";
    if (!delta) return;
    const key = v2SegmentKey(data);
    const map = kind === "text" ? this.textParts : this.reasoningParts;
    map.set(key, (map.get(key) || "") + delta);
    if (kind === "text") this.deltaText.push(delta);
    (kind === "text" ? this.sinks.onText : this.sinks.onReasoning)?.(delta);
  }

  private onEnded(data: Record<string, unknown>, kind: "text" | "reasoning"): void {
    const text = typeof data.text === "string" ? data.text : "";
    const key = v2SegmentKey(data);
    const map = kind === "text" ? this.textParts : this.reasoningParts;
    const previous = map.get(key);
    if (previous === text) return;
    map.set(key, text);
    const sink = kind === "text" ? this.sinks.onText : this.sinks.onReasoning;
    if (previous === undefined || previous === "") {
      if (!text) return;
      if (kind === "text") this.deltaText.push(text);
      sink?.(text);
      return;
    }
    if (text.startsWith(previous) && text.length > previous.length) {
      const tail = text.slice(previous.length);
      if (kind === "text") this.deltaText.push(tail);
      sink?.(tail);
    }
  }

  private setAssistantID(data: Record<string, unknown>): void {
    if (typeof data.assistantMessageID === "string") this.info.id = data.assistantMessageID;
    if (typeof data.sessionID === "string") this.info.sessionID = data.sessionID;
    this.info.role = "assistant";
  }

  private onStepStarted(data: Record<string, unknown>): void {
    this.setAssistantID(data);
    delete this.info.error;
  }

  private onStepEnded(data: Record<string, unknown>): void {
    this.setAssistantID(data);
    if (typeof data.finish === "string") this.info.finish = data.finish;
    if (addTokenUsage(this.tokens, data.tokens)) this.tokenSnapshot();
  }

  private onStepFailed(data: Record<string, unknown>): void {
    this.setAssistantID(data);
    if (data.error) this.info.error = data.error;
    if (typeof data.finish === "string") this.info.finish = data.finish;
    else if (!this.info.finish) this.info.finish = "error";
    if (addTokenUsage(this.tokens, data.tokens)) this.tokenSnapshot();
  }

  private onExecutionFailed(data: Record<string, unknown>): void {
    if (data.error) this.info.error = data.error;
  }

  private onExecutionInterrupted(data: Record<string, unknown>): void {
    const reason = typeof data.reason === "string" ? data.reason : "interrupted";
    this.info.error = { type: "Interrupted", message: reason };
  }
}

// ── Streaming response: SSE frames per wire format ───────────────────────────

export type StreamIdentity = { id: string; created: number; model: string };

export type StreamOutcome = {
  text: string;
  toolCalls: ToolCall[] | null;
  info: OpencodeMessageInfo | null;
};

export type StreamFrames = {
  created: () => string;
  text: (delta: string) => string;
  reasoning: (delta: string) => string;
  toolCall: (call: ToolCall) => string;
  completed: (outcome: StreamOutcome) => string;
  error: (error: unknown) => string;
};

function responsesFrames({ id, created, model }: StreamIdentity): StreamFrames {
  return {
    created: () =>
      sseLine({
        type: "response.created",
        response: {
          id,
          object: "response",
          created_at: created,
          status: "in_progress",
          model,
          output: [],
        },
      }),
    text: (delta) =>
      sseLine({ type: "response.output_text.delta", item_id: id, output_index: 0, delta }),
    reasoning: (delta) =>
      sseLine({ type: "response.reasoning_summary_text.delta", item_id: id, delta }),
    toolCall: (call) =>
      sseLine({
        type: "response.output_item.done",
        output_index: 1,
        item: {
          type: "function_call",
          id: newId("fc_"),
          call_id: call.id,
          name: call.function.name,
          arguments: call.function.arguments,
          status: "completed",
        },
      }),
    completed: (outcome) =>
      sseLine({
        type: "response.completed",
        response: buildResponsesPayload({ id, created, model, ...outcome }),
      }),
    error: (error) => sseLine({ type: "error", error }),
  };
}

function chatFrames({ id, created, model }: StreamIdentity): StreamFrames {
  const chunk = (delta: Record<string, unknown>, reason?: string | null) =>
    chunkEnvelope({ id, created, model, delta, finishReason: reason });
  return {
    created: () => sseLine(chunk({ role: "assistant", content: "" })),
    text: (delta) => sseLine(chunk({ content: delta })),
    reasoning: (delta) => sseLine(chunk({ reasoning_content: delta })),
    toolCall: (call) =>
      sseLine(
        chunk({
          tool_calls: [
            {
              index: 0,
              id: call.id,
              type: "function",
              function: { name: call.function.name, arguments: call.function.arguments },
            },
          ],
        })
      ),
    completed: ({ toolCalls, info }) =>
      sseLine({
        ...chunk({}, finishReason(info, !!(toolCalls && toolCalls.length))),
        usage: usageFromTokens(info?.tokens),
      }),
    error: (error) => sseLine({ error }),
  };
}

export function createStreamFrames(wireFormat: WireFormat, identity: StreamIdentity): StreamFrames {
  return wireFormat === "responses" ? responsesFrames(identity) : chatFrames(identity);
}

/**
 * Frames that close a streamed turn. In tool mode the text deltas were held back
 * (the reply may be a tool_calls envelope, only knowable at the end), so plain
 * prose is sent here in one piece; then the tool calls, the completion frame with
 * usage, and the [DONE] terminator.
 */
export function finalStreamFrames(
  frames: StreamFrames,
  result: TurnResult,
  tools: NormalizedTools["tools"],
  toolMode: boolean
): string[] {
  const toolCalls = toolMode ? parseToolEnvelope(result.text, tools) : null;
  const text = toolCalls ? "" : result.text;
  const out: string[] = [];
  if (toolMode && !toolCalls && text) out.push(frames.text(text));
  for (const call of toolCalls || []) out.push(frames.toolCall(call));
  out.push(frames.completed({ text, toolCalls, info: result.info }));
  out.push("data: [DONE]\n\n");
  return out;
}

/** A ReadableStream plus an emit/close pair that become no-ops once the client leaves. */
export function createSseSink(): {
  stream: ReadableStream<Uint8Array>;
  emit: (text: string) => void;
  close: () => void;
} {
  const encoder = new TextEncoder();
  let controller: ReadableStreamDefaultController<Uint8Array> | null = null;
  let closed = false;
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      controller = c;
    },
    cancel() {
      closed = true;
      controller = null;
    },
  });
  return {
    stream,
    emit(text: string): void {
      if (closed || !text || !controller) return;
      try {
        controller.enqueue(encoder.encode(text));
      } catch {
        /* client already went away */
      }
    },
    close(): void {
      if (closed || !controller) return;
      closed = true;
      try {
        controller.close();
      } catch {
        /* already closed */
      }
    },
  };
}
