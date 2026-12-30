/**
 * Optional lean-ctx sidecar.
 *
 * POSTs a text-only projection to `{baseUrl}/v1/compress` and copies shorter
 * text back into the original slots. Documents, images, thinking and tool-use
 * blocks never leave the process. Timeout, non-2xx (including 401) and a body
 * without a matching messages[] array leave the request unchanged.
 *
 * Configure the base URL with stepConfig.baseUrl or LEAN_CTX_BASE_URL
 * (default http://127.0.0.1:4444). The Bearer token is stepConfig.apiKey or
 * LEAN_CTX_API_KEY. An empty stepConfig.apiKey sends no Authorization header.
 */

import { createCompressionStats } from "../../stats.ts";
import type { CompressionResult, CompressionStats } from "../../types.ts";
import type {
  CompressionEngine,
  CompressionEngineApplyOptions,
  EngineConfigField,
  EngineValidationResult,
} from "../types.ts";

const ENGINE_ID = "lean-ctx";
const DEFAULT_BASE_URL = "http://127.0.0.1:4444";
const DEFAULT_TIMEOUT_MS = 3000;
const COMPRESS_SUFFIX = "/v1/compress";

const TEXT_BLOCK_TYPES = new Set(["text", "input_text", "output_text"]);

export type LeanCtxFetch = (url: string, init: RequestInit) => Promise<Response>;

interface ProjectedMessage {
  role: string;
  content: string;
  tool_call_id?: string;
}

interface TextSlot {
  owner: Record<string, unknown>;
  key: "content" | "text" | "system";
}

interface Projection {
  messages: ProjectedMessage[];
  slots: TextSlot[];
}

interface SidecarBody extends Record<string, unknown> {
  messages: unknown[];
}

let injectedFetch: LeanCtxFetch | null = null;

/** Test hook. Pass null to restore global fetch. */
export function setLeanCtxFetch(fetchImpl: LeanCtxFetch | null): void {
  injectedFetch = fetchImpl;
}

function passthrough(body: Record<string, unknown>): CompressionResult {
  return { body, compressed: false, stats: null };
}

export function buildLeanCtxEndpoint(raw: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  const path = parsed.pathname.replace(/\/+$/, "");
  parsed.pathname = path.endsWith(COMPRESS_SUFFIX) ? path : `${path}${COMPRESS_SUFFIX}`;
  parsed.hash = "";
  parsed.username = "";
  parsed.password = "";
  return parsed.toString();
}

function readBaseUrl(stepConfig: Record<string, unknown>): string {
  if (typeof stepConfig.baseUrl === "string" && stepConfig.baseUrl.trim()) {
    return stepConfig.baseUrl.trim();
  }
  const fromEnv = process.env.LEAN_CTX_BASE_URL?.trim();
  return fromEnv || DEFAULT_BASE_URL;
}

function readApiKey(stepConfig: Record<string, unknown>): string {
  if (typeof stepConfig.apiKey === "string") return stepConfig.apiKey.trim();
  return process.env.LEAN_CTX_API_KEY?.trim() || "";
}

function readTimeout(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return DEFAULT_TIMEOUT_MS;
  return Math.min(30_000, Math.max(100, Math.floor(value)));
}

function readModel(body: Record<string, unknown>, model: string | undefined): string {
  if (typeof model === "string" && model.trim()) return model;
  return typeof body.model === "string" ? body.model : "";
}

function pushText(
  projection: Projection,
  role: string,
  text: string,
  owner: Record<string, unknown>,
  key: TextSlot["key"],
  toolCallId?: string
): void {
  if (!text.trim()) return;
  const message: ProjectedMessage = { role, content: text };
  if (toolCallId) message.tool_call_id = toolCallId;
  projection.messages.push(message);
  projection.slots.push({ owner, key });
}

function projectStringContent(
  projection: Projection,
  message: Record<string, unknown>,
  role: string,
  content: string
): void {
  const projectedRole = role === "tool" || role === "function" ? "tool" : role;
  const toolCallId = typeof message.tool_call_id === "string" ? message.tool_call_id : undefined;
  pushText(projection, projectedRole, content, message, "content", toolCallId);
}

function projectToolResult(projection: Projection, block: Record<string, unknown>): void {
  const toolCallId = typeof block.tool_use_id === "string" ? block.tool_use_id : undefined;
  if (typeof block.content === "string") {
    pushText(projection, "tool", block.content, block, "content", toolCallId);
    return;
  }
  if (!Array.isArray(block.content)) return;
  for (const part of block.content) {
    if (!part || typeof part !== "object" || Array.isArray(part)) continue;
    const record = part as Record<string, unknown>;
    if (record.type === "text" && typeof record.text === "string") {
      pushText(projection, "tool", record.text, record, "text", toolCallId);
    }
  }
}

function projectBlock(projection: Projection, role: string, block: Record<string, unknown>): void {
  const type = typeof block.type === "string" ? block.type : "";
  if (type === "tool_result") {
    projectToolResult(projection, block);
    return;
  }
  if (TEXT_BLOCK_TYPES.has(type) && typeof block.text === "string") {
    pushText(projection, role, block.text, block, "text");
  }
}

function projectBlocks(projection: Projection, role: string, blocks: unknown[]): void {
  for (const block of blocks) {
    if (!block || typeof block !== "object" || Array.isArray(block)) continue;
    projectBlock(projection, role, block as Record<string, unknown>);
  }
}

function projectSystem(projection: Projection, body: Record<string, unknown>): void {
  if (typeof body.system === "string") {
    pushText(projection, "system", body.system, body, "system");
    return;
  }
  if (Array.isArray(body.system)) projectBlocks(projection, "system", body.system);
}

function projectMessage(
  projection: Projection,
  message: Record<string, unknown>,
  preserveSystem: boolean
): void {
  const role = typeof message.role === "string" ? message.role : "user";
  if (preserveSystem && role === "system") return;
  if (typeof message.content === "string") {
    projectStringContent(projection, message, role, message.content);
    return;
  }
  if (Array.isArray(message.content)) projectBlocks(projection, role, message.content);
}

function projectBody(body: Record<string, unknown>, preserveSystem: boolean): Projection {
  const projection: Projection = { messages: [], slots: [] };
  if (!preserveSystem) projectSystem(projection, body);
  if (!Array.isArray(body.messages)) return projection;
  for (const message of body.messages) {
    if (!message || typeof message !== "object" || Array.isArray(message)) continue;
    projectMessage(projection, message as Record<string, unknown>, preserveSystem);
  }
  return projection;
}

function textFromMessage(message: unknown): string | null {
  if (!message || typeof message !== "object") return null;
  const content = (message as Record<string, unknown>).content;
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return null;
  const parts: string[] = [];
  for (const part of content) {
    if (typeof part === "string") parts.push(part);
    else if (
      part &&
      typeof part === "object" &&
      typeof (part as { text?: unknown }).text === "string"
    ) {
      parts.push((part as { text: string }).text);
    }
  }
  return parts.length > 0 ? parts.join("\n") : null;
}

function acceptedReplacement(
  expected: ProjectedMessage,
  actual: unknown
): string | undefined | null {
  if (!actual || typeof actual !== "object") return null;
  const record = actual as Record<string, unknown>;
  if (record.role !== expected.role) return null;
  if (expected.tool_call_id !== undefined && record.tool_call_id !== expected.tool_call_id) {
    return null;
  }
  const text = textFromMessage(actual);
  if (text === null) return null;
  if (text.length < expected.content.length && text.trim().length > 0) return text;
  return undefined;
}

function stitch(projection: Projection, returned: unknown[]): boolean {
  if (returned.length !== projection.messages.length) return false;
  const updates: Array<{ slot: TextSlot; text: string }> = [];
  for (let i = 0; i < returned.length; i += 1) {
    const text = acceptedReplacement(projection.messages[i], returned[i]);
    if (text === null) return false;
    if (text !== undefined) updates.push({ slot: projection.slots[i], text });
  }
  if (updates.length === 0) return false;
  for (const update of updates) update.slot.owner[update.slot.key] = update.text;
  return true;
}

function finiteCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function readLeanCtxTokenCounts(
  data: Record<string, unknown>
): { before: number; after: number } | null {
  const stats =
    data.stats && typeof data.stats === "object" ? (data.stats as Record<string, unknown>) : {};
  const before =
    finiteCount(data.tokens_before) ??
    finiteCount(stats.original_tokens) ??
    finiteCount(stats.tokens_before);
  const after =
    finiteCount(data.tokens_after) ??
    finiteCount(stats.compressed_tokens) ??
    finiteCount(stats.tokens_after);
  if (before === null || after === null) return null;
  return { before, after };
}

function applyReportedCounts(stats: CompressionStats, data: Record<string, unknown>): void {
  const counts = readLeanCtxTokenCounts(data);
  if (!counts || counts.before <= 0) return;
  stats.originalTokens = counts.before;
  stats.compressedTokens = counts.after;
  stats.savingsPercent = Math.round(((counts.before - counts.after) / counts.before) * 10000) / 100;
}

function leanCtxPayload(
  projection: Projection,
  model: string,
  compressUserMessages: boolean
): Record<string, unknown> {
  const payload: Record<string, unknown> = { messages: projection.messages, model };
  if (compressUserMessages) payload.config = { compress_user_messages: true };
  return payload;
}

async function postCompress(
  endpoint: string,
  payload: Record<string, unknown>,
  apiKey: string,
  timeoutMs: number
): Promise<SidecarBody | null> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const doFetch = injectedFetch ?? fetch;
  try {
    const res = await doFetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
      redirect: "error",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<SidecarBody> | null;
    if (!data || typeof data !== "object" || !Array.isArray(data.messages)) return null;
    return data as SidecarBody;
  } catch {
    return null;
  }
}

function commitSidecarResult(
  body: Record<string, unknown>,
  projection: Projection,
  data: SidecarBody,
  started: number
): CompressionResult {
  let before: Record<string, unknown>;
  try {
    before = structuredClone(body);
  } catch {
    return passthrough(body);
  }
  if (!stitch(projection, data.messages)) return passthrough(body);
  const stats = createCompressionStats(
    before,
    body,
    "stacked",
    ["lean-ctx"],
    ["sidecar-compress"],
    Math.round(performance.now() - started)
  );
  applyReportedCounts(stats, data);
  return { body, compressed: true, stats };
}

const LEAN_CTX_SCHEMA: EngineConfigField[] = [
  { key: "enabled", type: "boolean", label: "Enabled", defaultValue: true },
  {
    key: "baseUrl",
    type: "string",
    label: "Sidecar base URL",
    description: "http(s) origin of the local sidecar. Defaults to LEAN_CTX_BASE_URL or port 4444.",
    defaultValue: DEFAULT_BASE_URL,
  },
  {
    key: "apiKey",
    type: "string",
    label: "Bearer token",
    description:
      "Optional proxy token. Empty uses LEAN_CTX_API_KEY, or sends no Authorization header.",
    defaultValue: "",
  },
  {
    key: "timeoutMs",
    type: "number",
    label: "Timeout (ms)",
    defaultValue: DEFAULT_TIMEOUT_MS,
    min: 100,
    max: 30000,
  },
  {
    key: "compressUserMessages",
    type: "boolean",
    label: "Compress user messages",
    defaultValue: false,
  },
];

function checkBoolean(errors: string[], config: Record<string, unknown>, key: string): void {
  if (config[key] !== undefined && typeof config[key] !== "boolean") {
    errors.push(`${key} must be a boolean`);
  }
}

function checkString(
  errors: string[],
  config: Record<string, unknown>,
  key: string,
  max: number
): void {
  const value = config[key];
  if (value === undefined) return;
  if (typeof value !== "string" || value.length > max) errors.push(`${key} must be a string`);
}

function validateLeanCtxConfig(config: Record<string, unknown>): EngineValidationResult {
  const errors: string[] = [];
  checkBoolean(errors, config, "enabled");
  checkBoolean(errors, config, "compressUserMessages");
  checkString(errors, config, "apiKey", 4096);
  if (
    config.baseUrl !== undefined &&
    (typeof config.baseUrl !== "string" || !buildLeanCtxEndpoint(config.baseUrl))
  ) {
    errors.push("baseUrl must be an http(s) URL");
  }
  if (config.timeoutMs !== undefined) {
    const timeout = config.timeoutMs;
    if (
      typeof timeout !== "number" ||
      !Number.isFinite(timeout) ||
      timeout < 100 ||
      timeout > 30_000
    ) {
      errors.push("timeoutMs must be a number between 100 and 30000");
    }
  }
  return { valid: errors.length === 0, errors };
}

export const leanCtxEngine: CompressionEngine = {
  id: ENGINE_ID,
  name: "lean-ctx",
  description:
    "Optional local sidecar that compresses tool output and history through POST /v1/compress. " +
    "Documents, images, thinking and tool-use blocks stay on the original request. " +
    "Fails open on timeout, auth failure, or an invalid reply.",
  icon: "compress",
  targets: ["messages", "tool_results"],
  stackable: true,
  stackPriority: 36,
  metadata: {
    id: ENGINE_ID,
    name: "lean-ctx",
    description:
      "External messages-in/messages-out compressor. Text leaves are projected; structured blocks are not sent.",
    inputScope: "mixed",
    targetLatencyMs: 500,
    supportsPreview: false,
    stable: false,
  },

  apply(body: Record<string, unknown>): CompressionResult {
    return passthrough(body);
  },

  async applyAsync(
    body: Record<string, unknown>,
    options?: CompressionEngineApplyOptions
  ): Promise<CompressionResult> {
    const stepConfig = options?.stepConfig ?? {};
    if (stepConfig.enabled === false) return passthrough(body);
    if (!Array.isArray(body.messages) || body.messages.length === 0) return passthrough(body);
    const endpoint = buildLeanCtxEndpoint(readBaseUrl(stepConfig));
    if (!endpoint) return passthrough(body);
    const preserveSystem = options?.config?.preserveSystemPrompt !== false;
    const projection = projectBody(body, preserveSystem);
    if (projection.messages.length === 0) return passthrough(body);
    const started = performance.now();
    const data = await postCompress(
      endpoint,
      leanCtxPayload(
        projection,
        readModel(body, options?.model),
        stepConfig.compressUserMessages === true
      ),
      readApiKey(stepConfig),
      readTimeout(stepConfig.timeoutMs)
    );
    if (!data) return passthrough(body);
    return commitSidecarResult(body, projection, data, started);
  },

  compress(body: Record<string, unknown>, config?: Record<string, unknown>): CompressionResult {
    return this.apply(body, { stepConfig: config ?? {} });
  },

  getConfigSchema(): EngineConfigField[] {
    return LEAN_CTX_SCHEMA;
  },

  validateConfig(config: Record<string, unknown>): EngineValidationResult {
    return validateLeanCtxConfig(config);
  },
};
