import {
  BaseGuardrail,
  type GuardrailContext,
  type GuardrailExecutionResult,
  type GuardrailResult,
  type GuardrailToolCall,
} from "./base";
import { InboundToolGuard } from "./inboundToolGuard/guardrail";
import { currentInboundScope, nativeInboundMode } from "./inboundToolGuard/mode";
import { PIIMaskerGuardrail } from "./piiMasker";
import { resolveInjectionMode } from "./injectionMode";
import { PromptInjectionGuardrail } from "./promptInjection";
import { VisionBridgeGuardrail } from "./visionBridge";
import { AudioBridgeGuardrail } from "./audioBridge";
import { VideoBridgeGuardrail } from "./videoBridge";
import { CredentialMaskerGuardrail } from "./credentialMasker";
import { AgentGuardGuardrail } from "./agentGuard/guardrail";

/**
 * `preCall`/`postCall` may legitimately return nothing — that is the documented
 * "no change" signal, alongside `{}` and `{ block: false }`
 * (`docs/security/GUARDRAILS.md`), and `CredentialMaskerGuardrail` still declares
 * the `| void` arm.
 *
 * `void` is not a value the checker lets us inspect, so neither `result?.block`
 * nor a truthiness test compiles against `GuardrailResult | void`. Funnel the
 * return through `unknown` once, here, and hand the dispatch loops a plain
 * optional. Runtime behavior is unchanged: a guardrail that returns nothing
 * still yields `undefined` and is still treated as "passed".
 */
function asGuardrailResult(raw: unknown): GuardrailResult<unknown> | undefined {
  return raw && typeof raw === "object" ? (raw as GuardrailResult<unknown>) : undefined;
}

type HeadersLike = Headers | Record<string, unknown> | null | undefined;

function isHeaderStore(headers: HeadersLike): headers is Headers {
  return Boolean(headers && typeof (headers as Headers).get === "function");
}

function getHeaderValue(headers: HeadersLike, name: string) {
  if (!headers) return null;
  if (isHeaderStore(headers)) return headers.get(name);

  const lowered = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() !== lowered || typeof value !== "string") continue;
    return value;
  }

  return null;
}

function normalizeGuardrailName(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");
}

function coerceDisabledGuardrails(value: unknown) {
  if (typeof value === "string") {
    return value
      .split(",")
      .map((entry) => normalizeGuardrailName(entry))
      .filter(Boolean);
  }

  if (!Array.isArray(value)) return [];

  return value
    .filter((entry): entry is string => typeof entry === "string")
    .map((entry) => normalizeGuardrailName(entry))
    .filter(Boolean);
}

function getGuardrailLogger(context: GuardrailContext) {
  return context.log || console;
}

function guardrailLogMetadata(meta: Record<string, unknown> | null) {
  if (!meta || (!("videoBridgeLogRedaction" in meta) && !("videoDrilldownHandles" in meta))) {
    return meta ?? undefined;
  }
  // Retain transcript shadows and private drill-down handles for runtime use,
  // but never emit either to diagnostic transports.
  const diagnostic = { ...meta };
  delete diagnostic.videoBridgeLogRedaction;
  delete diagnostic.videoDrilldownHandles;
  return diagnostic;
}

export function resolveDisabledGuardrails({
  apiKeyInfo,
  body,
  headers,
}: {
  apiKeyInfo?: Record<string, unknown> | null;
  body?: unknown;
  headers?: HeadersLike;
}): string[] {
  const bodyRecord = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const metadata =
    bodyRecord?.metadata && typeof bodyRecord.metadata === "object"
      ? (bodyRecord.metadata as Record<string, unknown>)
      : null;
  const apiKeyDisabled =
    apiKeyInfo && typeof apiKeyInfo === "object"
      ? (apiKeyInfo as Record<string, unknown>).disabledGuardrails
      : undefined;
  const headerDisabled = getHeaderValue(headers, "x-omniroute-disabled-guardrails");
  const legacyHeaderDisabled = getHeaderValue(headers, "x-disabled-guardrails");

  const requestDisabled = [
    bodyRecord?.disabledGuardrails,
    metadata?.disabledGuardrails,
    headerDisabled,
    legacyHeaderDisabled,
  ].flatMap(coerceDisabledGuardrails);
  // Block mode is the operator's choice, so the request itself cannot opt out of it (#16413).
  const allowed =
    requestDisabled.includes("prompt-injection") && resolveInjectionMode() === "block"
      ? requestDisabled.filter((name) => name !== "prompt-injection")
      : requestDisabled;

  return [...new Set([...coerceDisabledGuardrails(apiKeyDisabled), ...allowed])];
}

export class GuardrailRegistry {
  private guardrails: BaseGuardrail[] = [];

  register(guardrail: BaseGuardrail) {
    if (!(guardrail instanceof BaseGuardrail)) {
      throw new Error("Guardrail must extend BaseGuardrail");
    }

    this.guardrails = this.guardrails.filter(
      (existing) => normalizeGuardrailName(existing.name) !== normalizeGuardrailName(guardrail.name)
    );
    this.guardrails.push(guardrail);
    this.guardrails.sort((left, right) => left.priority - right.priority);
    return guardrail;
  }

  clear() {
    this.guardrails = [];
  }

  list() {
    return [...this.guardrails];
  }

  private isDisabled(guardrail: BaseGuardrail, context: GuardrailContext) {
    const disabled = new Set(
      (context.disabledGuardrails || []).map((entry) => normalizeGuardrailName(entry))
    );
    return disabled.has(normalizeGuardrailName(guardrail.name));
  }

  async runPreCallHooks<TPayload = unknown>(payload: TPayload, context: GuardrailContext = {}) {
    let currentPayload = payload;
    const outcome = await this.runHooks("pre", context, async (guardrail, prepared) => {
      const result = asGuardrailResult(await guardrail.preCall(currentPayload, prepared));
      const modified = result?.modifiedPayload !== undefined;
      if (modified) currentPayload = result?.modifiedPayload as TPayload;
      return { result, modified };
    });
    return { ...outcome, payload: currentPayload };
  }

  async runPostCallHooks<TResponse = unknown>(response: TResponse, context: GuardrailContext = {}) {
    let currentResponse = response;
    const outcome = await this.runHooks("post", context, async (guardrail, prepared) => {
      const result = asGuardrailResult(await guardrail.postCall(currentResponse, prepared));
      const modified = result?.modifiedResponse !== undefined;
      if (modified) currentResponse = result?.modifiedResponse as TResponse;
      return { result, modified };
    });
    return { ...outcome, response: currentResponse };
  }

  runToolCallHooks(calls: readonly GuardrailToolCall[], context: GuardrailContext = {}) {
    return this.runHooks("tool", context, async (guardrail, prepared) => ({
      result: asGuardrailResult(await guardrail.onToolCall(calls, prepared)),
      modified: false,
    }));
  }

  private async runHooks(
    stage: GuardrailExecutionResult["stage"],
    context: GuardrailContext,
    invoke: (
      guardrail: BaseGuardrail,
      prepared: GuardrailContext
    ) => Promise<{ result: GuardrailResult | undefined; modified: boolean }>
  ) {
    const results: GuardrailExecutionResult[] = [];
    const scope = currentInboundScope();
    const prepared: GuardrailContext = {
      ...context,
      inboundGuardPipeline: scope
        ? scope.snapshot.pipeline
        : (context.inboundGuardPipeline ?? "direct"),
      inboundGuardMode: scope
        ? scope.snapshot.mode
        : (context.inboundGuardMode ?? nativeInboundMode(context.disabledGuardrails ?? [])),
    };
    const label = stage === "tool" ? "tool-call" : `${stage}-call`;
    for (const guardrail of this.guardrails) {
      const name = guardrail.name;
      const skipped = !guardrail.enabled || this.isDisabled(guardrail, context);
      const entry: GuardrailExecutionResult = {
        blocked: false,
        guardrail: name,
        modified: false,
        skipped,
        stage,
      };
      results.push(entry);
      if (skipped) continue;

      try {
        const { result, modified } = await invoke(guardrail, prepared);
        entry.blocked = result?.block === true;
        entry.message = result?.message;
        entry.meta = result?.meta || null;
        entry.modified = modified;
      } catch (error) {
        if (context.signal?.aborted) throw new Error("Guardrail processing aborted");
        let closed = true;
        try {
          closed = guardrail.getFailureMode(prepared) !== "open";
        } catch {
          closed = true;
        }
        entry.blocked = closed;
        entry.error = closed
          ? "INSPECTION_FAILURE"
          : error instanceof Error
            ? error.message
            : String(error);
        if (closed) entry.message = "Tool call inspection failed";
      }
      if (entry.error !== undefined) {
        // Reporting a failure must not replace the failure's own verdict when a sink throws.
        try {
          getGuardrailLogger(context).warn?.(
            "GUARDRAIL",
            `${name} ${label} failed ${entry.blocked ? "closed" : "open"}`,
            { error: entry.error }
          );
        } catch {
          // Diagnostics are best effort.
        }
      } else {
        getGuardrailLogger(context).debug?.(
          "GUARDRAIL",
          `${name} ${label} ${entry.blocked ? "blocked" : entry.modified ? "modified" : "passed"}`,
          guardrailLogMetadata(entry.meta ?? null)
        );
      }
      if (entry.blocked) return { blocked: true, guardrail: name, message: entry.message, results };
    }
    return { blocked: false, results };
  }
}

export const guardrailRegistry = new GuardrailRegistry();

let defaultGuardrailsRegistered = false;

export function registerDefaultGuardrails() {
  if (defaultGuardrailsRegistered) return guardrailRegistry;

  guardrailRegistry.register(new AgentGuardGuardrail());
  guardrailRegistry.register(new VisionBridgeGuardrail());
  guardrailRegistry.register(new AudioBridgeGuardrail());
  guardrailRegistry.register(new VideoBridgeGuardrail());
  guardrailRegistry.register(new InboundToolGuard());
  guardrailRegistry.register(new PIIMaskerGuardrail());
  guardrailRegistry.register(new CredentialMaskerGuardrail());
  guardrailRegistry.register(new PromptInjectionGuardrail());
  defaultGuardrailsRegistered = true;

  return guardrailRegistry;
}

export function resetGuardrailsForTests({ registerDefaults = true } = {}) {
  guardrailRegistry.clear();
  defaultGuardrailsRegistered = false;
  if (registerDefaults) {
    registerDefaultGuardrails();
  }
}

registerDefaultGuardrails();
