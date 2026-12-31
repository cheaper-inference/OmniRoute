import type { HttpAttemptSelection } from "../../../open-sse/utils/providerHttpAttempts.ts";
/**
 * Shared types for the server-owned tool loop.
 * All consumers use `import type` — no runtime imports.
 */

// ─── §5.4 Provider Leg ─────────────────────────────────────────────────────

export interface ProviderLegUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  cached_tokens?: number;
  cache_read_input_tokens?: number;
  cache_creation_input_tokens?: number;
  reasoning_tokens?: number;
  cost_in_usd_ticks?: number;
}

export interface ProviderLegReceipt {
  buyerCostMicro?: number | null;
  index: number;
  connectionId: string;
  provider: string;
  model: string;
  startedAt: string;
  endedAt: string;
  latencyMs: number;
  httpStatus: number;
  errorType: string | null;
  usage: ProviderLegUsage | null;
  serviceTier: string | null;
  computedCostUsd: number | null;
  toolCalls: Array<{ id: string; name: string }>;
  termination: string;
  clientVisible: boolean;
}

export interface ChatCoreErrorResult {
  success: false;
  status: number;
  response: Response;
  error?: string;
  errorCode?: string;
  errorType?: string;
  retryAfterMs?: number;
  /** B12: wait for internal use (cooldown, lockout); capped by the provider ceiling when set. */
  internalRetryAfterMs?: number | null;
  originalError?: unknown;
  rawMessage?: string;
  upstreamHeaders?: Headers;
  /**
   * Raw headers of a streamed failure, for the Claude quota-scope decision only. A separate field:
   * `upstreamHeaders` is read as proof that an upstream answered (customNodeReplayPolicy.ts).
   */
  rawUpstreamHeaders?: Headers;
  upstreamErrorBody?: unknown;
}

export type NonStreamingProviderLegResult =
  | {
      kind: "ok";
      upstreamHttpSelection?: HttpAttemptSelection | null;
      response: Record<string, unknown>;
      responseForMemoryExtraction: Record<string, unknown>;
      providerBody: Record<string, unknown>;
      providerRequest: Record<string, unknown>;
      usage: ProviderLegUsage | null;
      /**
       * Full provider usage extracted before the client translate mutated the body
       * (cost/credit fields, estimate marker included). Billing source of truth.
       */
      billingUsage?: Record<string, unknown> | null;
      buyerCostMicro?: number | null;
      responsePayloadFormat: string;
      looksLikeSSE: boolean;
      connectionId: string;
      headers: Headers;
      requestHeaders?: Record<string, string>;
      requestUrl?: string;
      upstreamResponse?: Response;
      receipt: ProviderLegReceipt;
    }
  | {
      kind: "error";
      buyerCostMicro?: number | null;
      upstreamHttpSelection?: HttpAttemptSelection | null;
      result: ChatCoreErrorResult;
      upstreamDiagnostic?: Record<string, unknown>;
      receipt: ProviderLegReceipt;
      usage: ProviderLegUsage | null;
    };

// ─── §5.5 Tool Loop ────────────────────────────────────────────────────────

export interface ServerOwnedToolLoopOptions {
  initialLeg: NonStreamingProviderLegResult & { kind: "ok" };
  sourceBody: Record<string, unknown>;
  sourceFormat: "openai" | "claude";
  skillsModelId: string;
  executionContext: ExecutionContext;
  abortSignal?: AbortSignal;
  now?: () => number;
  executeServerOwned: (
    calls: ToolCall[],
    context: ExecutionContext
  ) => Promise<ExecutedToolResult[]>;
  resumeUpstream: (
    nextSourceBody: Record<string, unknown>,
    expectedConnectionId: string,
    deadlineAtMs: number
  ) => Promise<NonStreamingProviderLegResult>;
  maxFollowUps?: number;
  maxResultBytes?: number;
  maxTotalResultBytes?: number;
  deadlineAtMs: number;
}

export interface ServerOwnedToolLoopResult {
  upstreamHttpSelection?: HttpAttemptSelection | null;
  kind: "ok" | "error";
  response?: Record<string, unknown>;
  responseForMemoryExtraction?: Record<string, unknown>;
  finalProviderBody?: Record<string, unknown>;
  finalProviderRequest?: Record<string, unknown>;
  errorResult?: ChatCoreErrorResult;
  cumulativeUsage: ProviderLegUsage | null;
  totalCostUsd: number;
  receipts: ProviderLegReceipt[];
  followUps: number;
  termination:
    | "completed"
    | "client_tools"
    | "mixed_tools"
    | "max_followups"
    | "tool_output_budget"
    | "deadline"
    | "client_abort"
    | "provider_error"
    | "connection_mismatch"
    | "execution_in_progress"
    | "execution_unknown"
    | "execution_identity_conflict"
    | "execution_error"
    | "execution_timeout";
}

// ─── §5.1 Shared Context ───────────────────────────────────────────────────

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ExecutionContext {
  /** The memory and skills owner; "local" when the request has no key or opts out of memory. */
  apiKeyId: string;
  /**
   * The API key that sent the request, or null for a keyless request. Unlike apiKeyId it is set
   * even when the request opts out of memory, so hosted search scope and cost follow the key.
   */
  requestApiKeyId?: string | null;
  sessionId: string;
  requestId: string;
  requestIdentity?: string;
  builtinToolNames?: string[];
  injectedCustomSkillNames?: string[];
  customSkillExecutionEnabled?: boolean;
  executionFenceEnabled?: boolean;
  provider?: string;
  model?: string;
}

export interface ExecutedToolResult {
  id: string;
  name: string;
  result: unknown;
  replayed: boolean;
}

// ─── §5.2 Transcript Builder ───────────────────────────────────────────────

export interface BuildFollowUpTranscriptInput {
  sourceBody: Record<string, unknown>;
  previousResponse: Record<string, unknown>;
  toolCalls: ToolCall[];
  results: ExecutedToolResult[];
  sourceFormat: "openai" | "claude";
  maxResultBytes: number;
  maxTotalResultBytes?: number;
  serializedResultTextById?: Map<string, string>;
}

export interface BoundedToolResult {
  text: string;
  truncated: boolean;
  originalBytes: number;
}

// ─── §5.3 Client Translate ─────────────────────────────────────────────────

export interface NonStreamingClientTranslateInput {
  responseBody: Record<string, unknown>;
  responsePayloadFormat: string;
  clientResponseFormat: string;
  sourceFormat: string;
  provider: string;
  model: string;
  requestBody: Record<string, unknown>;
  /**
   * The ORIGINAL client request body (before translation to the provider format).
   * Used to honor client intent that translation drops — e.g. `response_format`
   * is turned into a system instruction for Claude targets, so only the client
   * body still says JSON mode was requested. Falls back to `requestBody`.
   */
  clientRequestBody?: Record<string, unknown> | null;
  /**
   * Transcript used for no-tool_calls reasoning replay (#1628).
   * Must be the client-translated Chat `messages` (parent: `translatedBody.messages`),
   * not `finalBody` — Responses-shaped `finalBody` has `input`, not `messages`. For a
   * Responses-shaped body the parent passes the pivot transcript `translateRequest`
   * reports through `onReasoningReplayHistory` instead.
   */
  historyMessages?: unknown[] | null;
  /** Connection+family scoped Gemini thought-signature namespace (#17912). */
  signatureNamespace?: string | null;
  responseToolNameMap: Map<string, string> | null;
  customToolNames?: ReadonlySet<string>;
  toolSearchToolNames?: ReadonlySet<string>;
  requestToolIdentityMap: Map<string, { namespace?: string; name: string }> | null;
  reasoningCacheScope: string | null;
  /**
   * Canonical requested model used by the read-side translation (before aliases or
   * effort variants change the upstream model). Reasoning replay capture keys and
   * validates entries against this value so writes and reads match. Defaults to `model`.
   */
  reasoningCacheModel?: string;
  /** Never retain reasoning from a response that may echo video transcript cues. */
  videoTranscriptSensitive?: boolean;
  clientHeaders: Headers | Record<string, unknown> | null;
  isClaudeCodeCompatible: boolean;
  /** Serving connection id — the Claude thinking store binds entries on it (#17324). */
  connectionId?: string | null;
  /**
   * The client's explicit thinking intent for THIS request (same value the
   * streaming path threads into the SSE translator). Without it the
   * non-streaming OpenAI→Claude conversion falls back to its legacy
   * "always relay a thinking block" default, so the very same request answered
   * with `stream:false` leaked reasoning that `stream:true` correctly withheld.
   * `undefined` keeps the legacy relay for callers that cannot express intent.
   */
  requestedThinking?: boolean;
  phase: "intermediate" | "final";
}

export interface NonStreamingClientTranslateResult {
  response: Record<string, unknown>;
  responseForMemoryExtraction: Record<string, unknown>;
}
