import { DefaultExecutor } from "../default.ts";
import type { ExecuteInput, ExecutorExecuteResult, ProviderCredentials } from "../base.ts";
import { normalizeCodeBuddyResult } from "./sseNormalize.ts";
import {
  fitTools,
  alignTurnOrder,
  SENSITIVE_CONTENT_REJECTION,
  LARGE_TOOL_METADATA_BYTES,
  NEUTRAL_PROMPT,
  AGENT_PATTERN,
  SYSTEM_PROMPT_MAX_LEN_ENV,
  type SystemPromptRule,
  resolveSystemPromptMaxLen,
  classifySystemPrompt,
  sanitizeSystemPrompt,
  neutralizeKeptSystemPrompts,
  compactToolDescriptions,
  isSensitiveContentRejection,
  flattenContent,
} from "../../utils/workbuddyGateway.ts";

export {
  SENSITIVE_CONTENT_REJECTION,
  LARGE_TOOL_METADATA_BYTES,
  NEUTRAL_PROMPT,
  AGENT_PATTERN,
  SYSTEM_PROMPT_MAX_LEN_ENV,
  type SystemPromptRule,
  resolveSystemPromptMaxLen,
  classifySystemPrompt,
  neutralizeKeptSystemPrompts,
  compactToolDescriptions,
  isSensitiveContentRejection,
  flattenContent,
};
import { asReasoningRecord, getReadableReasoningValue } from "../../utils/reasoningFields.ts";
import { writeHeader } from "./conversationHeaders.ts";
import {
  buildCodeBuddyApiKeyHeaders,
  buildCodeBuddyOAuthHeaders,
  getCodeBuddyApiKey,
  type CodeBuddyGateway,
} from "./credentials.ts";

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
