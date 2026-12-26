export interface GuardrailLog {
  debug?: (tag: string, message: string, meta?: Record<string, unknown>) => void;
  info?: (tag: string, message: string, meta?: Record<string, unknown>) => void;
  warn?: (tag: string, message: string, meta?: Record<string, unknown>) => void;
  error?: (tag: string, message: string, meta?: Record<string, unknown>) => void;
}

export type InboundGuardMode = "off" | "monitor" | "block" | "neutralize";

export interface GuardrailContext {
  /** Server-owned request state, never bound from wire fields. */
  inboundGuardPipeline?: "native" | "direct";
  inboundGuardMode?: InboundGuardMode;
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  /** Caller lifecycle signal; media bridges treat request abort as a deliberate fail-open exception. */
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
  /**
   * Reversible PII vault of this request (src/lib/pii/tokenVault.ts). Set only by handleChat
   * when PII_REDACTION_ENABLED and PII_REVERSIBLE_VAULT_ENABLED are on; only the pii-masker
   * mints with it. `tokenize` returns null when the vault refuses a value (limits).
   */
  tokenVault?: { tokenize: (type: string, value: string) => string | null } | null;
}

export interface GuardrailToolCall {
  readonly protocol: "chat" | "responses" | "anthropic" | "internal";
  readonly name: string;
  readonly callId?: string;
  readonly encoding: "json" | "text";
  readonly input: unknown;
}

export interface GuardrailResult<TValue = unknown> {
  block?: boolean;
  message?: string;
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue;
  modifiedResponse?: TValue;
}

export interface GuardrailExecutionResult {
  blocked: boolean;
  error?: string;
  guardrail: string;
  message?: string;
  meta?: Record<string, unknown> | null;
  modified: boolean;
  skipped: boolean;
  stage: "pre" | "post" | "tool";
}

export class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options: { enabled?: boolean; priority?: number } = {}) {
    this.name = name;
    this.enabled = options.enabled !== false;
    this.priority = options.priority ?? 100;
  }

  getFailureMode(_context: GuardrailContext): "open" | "closed" {
    return "open";
  }

  async onToolCall(
    _calls: readonly GuardrailToolCall[],
    _context: GuardrailContext
  ): Promise<GuardrailResult<unknown> | void> {
    return { block: false };
  }

  async preCall(
    _payload: unknown,
    _context: GuardrailContext
  ): Promise<GuardrailResult<unknown> | void> {
    return { block: false };
  }

  async postCall(
    _response: unknown,
    _context: GuardrailContext
  ): Promise<GuardrailResult<unknown> | void> {
    return { block: false };
  }
}
