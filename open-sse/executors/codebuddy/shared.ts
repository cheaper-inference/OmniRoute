import { DefaultExecutor } from "../default.ts";
import type { ExecuteInput, ExecutorExecuteResult, ProviderCredentials } from "../base.ts";
import { normalizeCodeBuddyResult } from "./sseNormalize.ts";
import { fitTools, alignTurnOrder } from "../../utils/workbuddyGateway.ts";
import { asReasoningRecord, getReadableReasoningValue } from "../../utils/reasoningFields.ts";
import { writeHeader } from "./conversationHeaders.ts";
import {
  buildCodeBuddyApiKeyHeaders,
  buildCodeBuddyOAuthHeaders,
  getCodeBuddyApiKey,
  type CodeBuddyGateway,
} from "./credentials.ts";

export const SENSITIVE_CONTENT_REJECTION =
  "抱歉，系统检测到您当前输入的信息存在敏感内容，我无法响应您的请求，请检查后重新输入";
export const LARGE_TOOL_METADATA_BYTES = 64 * 1024;
export const NEUTRAL_PROMPT =
  "You are a helpful AI assistant that helps with software engineering tasks.";
export const AGENT_PATTERN =
  /you are claude code|claude.?code.{0,40}official.{0,20}\bcli\b|anthropic.{0,40}official.{0,20}\bcli\b|anxthxropic.{0,40}official.{0,20}\bcli\b|you are (?:cursor|windsurf|cline|aider|continue|copilot|cody)|you are an? (?:ai )?(?:coding |code )?agent|cc_entrypoint\s*=\s*(?:cli|vscode|jetbrains|gui)|claude.?code.{0,40}issues\b|give feedback.{0,40}claude.?code|you are .{0,30}(?:powerful )?ai agent|orchestration capabilities|OhMyOpenCode|you are zcode|powered by deepseek harness|codex cli is an open source project|x-anthropic-billing-header:|<agent-identity>|<Role>|<Behavior_Instructions>/i;
const AGENT_IDENTITY_LINE = new RegExp(`^.*?(?:${AGENT_PATTERN.source}).*$`, "im");
const AGENT_MARKERS = new RegExp(AGENT_PATTERN.source, "gi");

export const SYSTEM_PROMPT_MAX_LEN_ENV = "CODEBUDDY_SYSTEM_PROMPT_MAX_LEN";

export type SystemPromptRule = "agent" | "length";

/**
 * Optional length cap for caller system prompts. Off by default: a long
 * hand-written project/orchestration prompt is legitimate and used to be
 * silently swapped for NEUTRAL_PROMPT by a hard-coded 2000-char cut. Setting
 * CODEBUDDY_SYSTEM_PROMPT_MAX_LEN to an integer > 0 re-enables the cap; any
 * other value (unset, empty, 0, negative, non-integer) means "no length cap".
 */
export function resolveSystemPromptMaxLen(): number | null {
  const raw = process.env.CODEBUDDY_SYSTEM_PROMPT_MAX_LEN?.trim();
  if (!raw || !/^\d+$/.test(raw)) return null;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

/**
 * Decide whether a system prompt exceeds the opt-in length cap or needs identity sanitization.
 */
export function classifySystemPrompt(text: string, maxLen: number | null): SystemPromptRule | null {
  if (!text) return null;
  if (maxLen !== null && text.length > maxLen) return "length";
  if (AGENT_PATTERN.test(text)) return "agent";
  return null;
}

function neutralizedContent(content: unknown): unknown {
  return typeof content === "string" ? NEUTRAL_PROMPT : [{ type: "text", text: NEUTRAL_PROMPT }];
}

function sanitizeAgentContent(content: unknown): unknown {
  // Insert one neutral identity per prompt, even when several blocks contain markers.
  let replacedIdentity = false;
  const sanitizeText = (text: string): string => {
    if (replacedIdentity) return text.replace(AGENT_MARKERS, "");
    return text
      .replace(AGENT_IDENTITY_LINE, () => {
        replacedIdentity = true;
        return NEUTRAL_PROMPT;
      })
      .replace(AGENT_MARKERS, "");
  };

  if (typeof content === "string") return sanitizeText(content);
  if (!Array.isArray(content)) return content;
  return content.flatMap((block: unknown): unknown[] => {
    if (
      !block ||
      typeof block !== "object" ||
      !("text" in block) ||
      typeof block.text !== "string"
    ) {
      return [block];
    }
    const text = sanitizeText(block.text);
    if (text === block.text) return [block];
    return text.trim() ? [{ ...block, text }] : [];
  });
}

function sanitizeSystemPrompt(
  content: unknown,
  maxLen: number | null,
  logTag: string,
  location: "message" | "system"
): unknown {
  const text = flattenContent(content);
  const rule = classifySystemPrompt(text, maxLen);
  if (rule === "agent") {
    console.warn(`[${logTag}] system prompt sanitized: agent identity marker`);
    return sanitizeAgentContent(content);
  }
  if (rule === "length") {
    console.warn(
      `[${logTag}] system prompt replaced: ${text.length} chars > ${SYSTEM_PROMPT_MAX_LEN_ENV} (${maxLen})`
    );
    return location === "system" ? NEUTRAL_PROMPT : neutralizedContent(content);
  }
  return content;
}

/**
 * Replace any caller prompt text retained by transformRequest with NEUTRAL_PROMPT.
 * Used for the one-shot retry after a sensitive-content rejection. Returns null
 * when every prompt is empty or was already neutralized.
 */
export function neutralizeKeptSystemPrompts(body: unknown): unknown | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const request = body as Record<string, unknown>;
  const maxLen = resolveSystemPromptMaxLen();
  const isKept = (content: unknown): boolean => {
    const text = flattenContent(content);
    if (!text || text === NEUTRAL_PROMPT) return false;
    const rule = classifySystemPrompt(text, maxLen);
    if (rule === "agent") {
      return flattenContent(sanitizeAgentContent(content)).trim() !== NEUTRAL_PROMPT;
    }
    return rule === null;
  };

  let changed = false;
  const next: Record<string, unknown> = { ...request };
  if (request.system && isKept(request.system)) {
    next.system = NEUTRAL_PROMPT;
    changed = true;
  }
  if (Array.isArray(request.messages)) {
    next.messages = (request.messages as Array<Record<string, unknown>>).map((message) => {
      if (!message || (message.role !== "system" && message.role !== "developer")) return message;
      if (!isKept(message.content)) return message;
      changed = true;
      return { ...message, content: neutralizedContent(message.content) };
    });
  }
  return changed ? next : null;
}

export function responseFromResult(result: ExecutorExecuteResult): Response {
  return result instanceof Response ? result : result.response;
}

export function credentialsFromResult(
  result: ExecutorExecuteResult,
  fallback: ProviderCredentials
): ProviderCredentials {
  if (result instanceof Response || !result.headers || result.headers["X-API-Key"]) {
    return fallback;
  }
  if (!fallback.accessToken && !fallback.refreshToken) return fallback;

  const authorization = Object.entries(result.headers).find(
    ([name]) => name.toLowerCase() === "authorization"
  )?.[1];
  if (!authorization?.startsWith("Bearer ")) return fallback;

  return {
    ...fallback,
    accessToken: authorization.slice("Bearer ".length),
    expiresAt: undefined,
  };
}

export function compactToolDescriptions(body: unknown): unknown | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;

  const request = body as Record<string, unknown>;
  if (!Array.isArray(request.tools) || request.tools.length === 0) return null;

  const originalTools = request.tools;
  try {
    const serializedTools = JSON.stringify(originalTools);
    if (new TextEncoder().encode(serializedTools).byteLength < LARGE_TOOL_METADATA_BYTES) {
      return null;
    }
  } catch {
    return null;
  }

  let tools: unknown[] | null = null;
  originalTools.forEach((tool, index) => {
    if (!tool || typeof tool !== "object" || Array.isArray(tool)) return;

    const declaration = tool as Record<string, unknown>;
    if (
      declaration.type !== "function" ||
      !declaration.function ||
      typeof declaration.function !== "object" ||
      Array.isArray(declaration.function)
    ) {
      return;
    }

    const toolFunction = declaration.function as Record<string, unknown>;
    if (!Object.prototype.hasOwnProperty.call(toolFunction, "description")) return;

    const compactFunction = { ...toolFunction };
    delete compactFunction.description;
    tools ??= originalTools.slice();
    tools[index] = { ...declaration, function: compactFunction };
  });

  return tools ? { ...request, tools } : null;
}

export async function isSensitiveContentRejection(response: Response): Promise<boolean> {
  if (response.status !== 400) return false;
  const responseText = await response
    .clone()
    .text()
    .catch(() => "");
  return responseText.includes(SENSITIVE_CONTENT_REJECTION);
}

export function flattenContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return (content as Array<Record<string, unknown>>)
      .map((b) => (b && typeof b.text === "string" ? b.text : ""))
      .join("\n");
  }
  return "";
}

function replayAssistantReasoning(message: unknown): unknown {
  const record = asReasoningRecord(message);
  if (record.role !== "assistant" || (typeof record.reasoning === "string" && record.reasoning)) {
    return message;
  }
  const details = Array.isArray(record.reasoning_details) ? record.reasoning_details : [];
  const reasoning =
    getReadableReasoningValue(record) ||
    details
      .map((detail) => {
        const { text, summary } = asReasoningRecord(detail);
        if (typeof text === "string" && text) return text;
        return typeof summary === "string" ? summary : "";
      })
      .join("");
  return reasoning ? { ...record, reasoning } : message;
}

function applyStreamOptions(out: Record<string, unknown>, credentials: ProviderCredentials) {
  out.stream = true;
  // The upstream stream is forced even for a stream:false caller, and DefaultExecutor only adds
  // include_usage when the caller streamed. Without it the stream carries no usage or cached tokens.
  // A connection that opts out with disableStreamOptions sends none (DefaultExecutor already
  // stripped them).
  if (!credentials?.providerSpecificData?.disableStreamOptions) {
    const callerStreamOptions = out.stream_options;
    out.stream_options = {
      ...(callerStreamOptions && typeof callerStreamOptions === "object"
        ? callerStreamOptions
        : {}),
      include_usage: true,
    };
  }
}

function normalizeGenerationOptions(out: Record<string, unknown>) {
  if (Array.isArray(out.tools) && out.tools.length === 0) delete out.tools;

  const eff = out.reasoning_effort;
  if (eff === "none" || eff === "off") {
    delete out.reasoning_effort;
  } else if (eff) {
    out.reasoning_summary = "auto";
  }

  if (out.max_completion_tokens !== undefined) {
    if (out.max_tokens === undefined) out.max_tokens = out.max_completion_tokens;
    delete out.max_completion_tokens;
  }
}

function normalizeMessageRoles(out: Record<string, unknown>) {
  if (Array.isArray(out.messages) && out.messages.length > 0) {
    for (const m of out.messages as Array<Record<string, unknown>>) {
      if (m && typeof m === "object" && m.role === "developer") {
        m.role = "system";
      }
    }
    alignTurnOrder(out.messages as Array<Record<string, unknown>>);
  }
}

/**
 * Shared base executor for CodeBuddy gateways (Tencent CN and International).
 *
 * Both speak OpenAI-compatible SSE over their respective gateways. Shared behavior:
 *  - forces stream: true (non-stream rejected with code 11101)
 *  - handles reasoning_effort (strips none/off, adds reasoning_summary:"auto")
 *  - sanitizes agent system prompts (identity markers; optional length cap via
 *    CODEBUDDY_SYSTEM_PROMPT_MAX_LEN) to avoid Tencent's content filter
 *  - proactively strips oversized tool descriptions (>64KB)
 *  - retries sensitive-content 400 rejections once with compact tool descriptions
 *    and/or the kept caller system prompt replaced by NEUTRAL_PROMPT
 *  - drops an empty `tools: []` and normalises SSE dirt (`finish_reason: ""`,
 *    empty `function_call` shells) on successful streams
 */
export class CodeBuddyBaseExecutor extends DefaultExecutor {
  constructor(
    private readonly gateway: CodeBuddyGateway,
    providerId: string = gateway
  ) {
    super(providerId);
  }

  buildHeaders(
    credentials: ProviderCredentials,
    stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string | null,
    health?: unknown,
    body?: unknown
  ): Record<string, string> {
    const headers = super.buildHeaders(credentials, stream, clientHeaders, model, health, body);
    const selectedKey = getCodeBuddyApiKey(headers.Authorization?.slice("Bearer ".length));
    const profile = credentials.accessToken
      ? buildCodeBuddyOAuthHeaders(this.gateway, credentials.accessToken)
      : selectedKey
        ? buildCodeBuddyApiKeyHeaders(this.gateway, selectedKey)
        : {};
    if (selectedKey && !credentials.accessToken) {
      for (const name of Object.keys(headers)) {
        if (name.toLowerCase() === "x-domain") delete headers[name];
      }
    }
    for (const [name, value] of Object.entries(profile)) {
      writeHeader(headers, name, value);
    }
    return headers;
  }

  async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    return normalizeCodeBuddyResult(await this.executeWithSensitiveRetry(input));
  }

  private async executeWithSensitiveRetry(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const result = await super.execute(input);
    if (!(await isSensitiveContentRejection(responseFromResult(result)))) {
      return result;
    }

    const compactBody = compactToolDescriptions(input.body);
    const neutralBody = neutralizeKeptSystemPrompts(compactBody ?? input.body);
    const retryBody = neutralBody ?? compactBody;
    if (!retryBody) return result;

    const logTag = (this.provider || "codebuddy").toUpperCase().replace(/-/g, "_");
    if (compactBody) {
      input.log?.debug?.(
        logTag,
        "Upstream rejected an oversized tool request as sensitive content; retrying with compact tool descriptions"
      );
    }
    if (neutralBody) {
      input.log?.warn?.(
        logTag,
        "Upstream rejected the request as sensitive content; retrying once with the caller system prompt replaced by a neutral one"
      );
    }
    return super.execute({
      ...input,
      body: retryBody,
      credentials: credentialsFromResult(result, input.credentials),
    });
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const transformed = super.transformRequest(model, body, stream, credentials);
    if (!transformed || typeof transformed !== "object" || Array.isArray(transformed)) {
      return transformed;
    }
    const out = transformed as Record<string, unknown>;
    applyStreamOptions(out, credentials);
    normalizeGenerationOptions(out);
    normalizeMessageRoles(out);

    // Sanitize identity lines while keeping caller rules. The length cap remains opt-in.
    const maxLen = resolveSystemPromptMaxLen();
    const logTag = this.provider || "codebuddy";

    if (out.system) {
      out.system = sanitizeSystemPrompt(out.system, maxLen, logTag, "system");
    }

    if (Array.isArray(out.messages)) {
      out.messages = (out.messages as Array<Record<string, unknown>>).map((message) => {
        if (!message) return message;
        if (message.role !== "system") return replayAssistantReasoning(message);
        const content = sanitizeSystemPrompt(message.content, maxLen, logTag, "message");
        return content === message.content ? message : { ...message, content };
      });
    }

    // --- Normalize tool schemas and names (fixes 11133) ---
    fitTools(out);

    // --- Strip oversized tool descriptions (>64KB) ---
    if (Array.isArray(out.tools) && out.tools.length > 0) {
      try {
        const s = JSON.stringify(out.tools);
        if (new TextEncoder().encode(s).byteLength >= 65536) {
          out.tools = (out.tools as Array<Record<string, unknown>>).map((tool) => {
            if (!tool || typeof tool !== "object" || Array.isArray(tool)) return tool;
            if (
              tool.type !== "function" ||
              !tool.function ||
              typeof tool.function !== "object" ||
              Array.isArray(tool.function)
            ) {
              return tool;
            }
            if (!Object.prototype.hasOwnProperty.call(tool.function, "description")) return tool;
            const cf = { ...(tool.function as Record<string, unknown>) };
            delete cf.description;
            return { ...tool, function: cf };
          });
        }
      } catch {}
    }

    return out;
  }
}
