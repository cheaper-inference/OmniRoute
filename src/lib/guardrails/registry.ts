import {
  BaseGuardrail,
  type GuardrailContext,
  type GuardrailExecutionResult,
  type GuardrailResult,
} from "./base";
import { PIIMaskerGuardrail } from "./piiMasker";
import { resolveInjectionMode } from "./injectionMode";
import { currentHardwareScope } from "@omniroute/open-sse/utils/hardwareScope.ts";
import {
  installHardwarePolicy,
  readHardwarePolicy,
  requestHardwareGuard,
  type HardwarePolicy,
} from "./hardwareDispatch";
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

function hasHardwareMaskingRequirement(guardrail: BaseGuardrail): boolean {
  return (guardrail as { requiresHardwareMasking?: unknown }).requiresHardwareMasking === true;
}

function handlePreCallHookError(
  guardrail: BaseGuardrail,
  error: unknown,
  context: GuardrailContext,
  results: GuardrailExecutionResult[],
  logger: ReturnType<typeof getGuardrailLogger>
) {
  if (context.signal?.aborted) {
    throw new Error("Guardrail processing aborted");
  }
  const message = error instanceof Error ? error.message : String(error);
  const failedClosed = guardrail.getFailureMode() === "closed";
  results.push({
    blocked: failedClosed,
    error: message,
    guardrail: guardrail.name,
    modified: false,
    skipped: false,
    stage: "pre",
  });
  logger.warn?.(
    "GUARDRAIL",
    `${guardrail.name} pre-call ${failedClosed ? "failed closed" : "failed open"}`,
    { error: message }
  );
  return failedClosed;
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
    const logger = getGuardrailLogger(context);
    const results: GuardrailExecutionResult[] = [];
    currentHardwareScope()?.bind(context.apiKeyInfo?.id, context.clientSessionId);
    let currentPayload = payload;

    const pinned = this === guardrailRegistry ? requestHardwareGuard() : undefined;
    for (const registered of this.guardrails) {
      const guardrail = pinned && registered.name === "pii-masker" ? pinned : registered;
      // A caller's PII opt-out does not disable server-required hardware masking.
      // Structural property check works across duplicated module copies (instanceof does not).
      const required = hasHardwareMaskingRequirement(guardrail);
      if (!guardrail.enabled || (!required && this.isDisabled(guardrail, context))) {
        results.push({
          blocked: false,
          guardrail: guardrail.name,
          modified: false,
          skipped: true,
          stage: "pre",
        });
        continue;
      }

      try {
        const result = asGuardrailResult(await guardrail.preCall(currentPayload, context));
        const modified = result?.modifiedPayload !== undefined;
        const meta = result?.meta || null;

        if (modified) {
          currentPayload = result?.modifiedPayload as TPayload;
        }

        const execution: GuardrailExecutionResult = {
          blocked: result?.block === true,
          guardrail: guardrail.name,
          message: result?.message,
          meta,
          modified,
          skipped: false,
          stage: "pre",
        };
        results.push(execution);

        logger.debug?.(
          "GUARDRAIL",
          `${guardrail.name} pre-call ${execution.blocked ? "blocked" : modified ? "modified" : "passed"}`,
          guardrailLogMetadata(meta)
        );

        if (execution.blocked) {
          return {
            blocked: true,
            guardrail: guardrail.name,
            message: result?.message,
            payload: currentPayload,
            results,
          };
        }
      } catch (error) {
        if (!handlePreCallHookError(guardrail, error, context, results, logger)) continue;
        return {
          blocked: true,
          guardrail: guardrail.name,
          message: "Hardware privacy guard failed",
          payload: currentPayload,
          results,
        };
      }
    }

    return {
      blocked: false,
      payload: currentPayload,
      results,
    };
  }

  async runPostCallHooks<TResponse = unknown>(response: TResponse, context: GuardrailContext = {}) {
    const logger = getGuardrailLogger(context);
    const results: GuardrailExecutionResult[] = [];
    let currentResponse = response;

    for (const guardrail of this.guardrails) {
      if (!guardrail.enabled || this.isDisabled(guardrail, context)) {
        results.push({
          blocked: false,
          guardrail: guardrail.name,
          modified: false,
          skipped: true,
          stage: "post",
        });
        continue;
      }

      try {
        const result = asGuardrailResult(await guardrail.postCall(currentResponse, context));
        const modified = result?.modifiedResponse !== undefined;
        const meta = result?.meta || null;

        if (modified) {
          currentResponse = result?.modifiedResponse as TResponse;
        }

        const execution: GuardrailExecutionResult = {
          blocked: result?.block === true,
          guardrail: guardrail.name,
          message: result?.message,
          meta,
          modified,
          skipped: false,
          stage: "post",
        };
        results.push(execution);

        logger.debug?.(
          "GUARDRAIL",
          `${guardrail.name} post-call ${execution.blocked ? "blocked" : modified ? "modified" : "passed"}`,
          guardrailLogMetadata(meta)
        );

        if (execution.blocked) {
          return {
            blocked: true,
            guardrail: guardrail.name,
            message: result?.message,
            response: currentResponse,
            results,
          };
        }
      } catch (error) {
        if (context.signal?.aborted) {
          throw new Error("Guardrail processing aborted");
        }
        const message = error instanceof Error ? error.message : String(error);
        results.push({
          blocked: false,
          error: message,
          guardrail: guardrail.name,
          modified: false,
          skipped: false,
          stage: "post",
        });
        logger.warn?.("GUARDRAIL", `${guardrail.name} post-call failed open`, { error: message });
      }
    }

    return {
      blocked: false,
      response: currentResponse,
      results,
    };
  }
}

export const guardrailRegistry = new GuardrailRegistry();

/** Install only validated server-owned rules. An invalid replacement leaves the active guard intact. */
export function configureHardwarePrivacy(hardware: HardwarePolicy | null) {
  installHardwarePolicy(hardware, (guard) => guardrailRegistry.register(guard));
}

let defaultGuardrailsRegistered = false;

export function registerDefaultGuardrails() {
  if (defaultGuardrailsRegistered) return guardrailRegistry;

  // Validate and stage hardware guard before mutating the shared registry list, so an
  // invalid or insecure policy file cannot leave a partially populated default registry.
  const path = process.env.OMNI_HARDWARE_POLICY_FILE;
  const staged: { guard: PIIMaskerGuardrail | null } = { guard: null };
  installHardwarePolicy(path ? readHardwarePolicy(path) : null, (guard) => {
    staged.guard = guard;
  });

  guardrailRegistry.register(new AgentGuardGuardrail());
  guardrailRegistry.register(new VisionBridgeGuardrail());
  guardrailRegistry.register(new AudioBridgeGuardrail());
  guardrailRegistry.register(new VideoBridgeGuardrail());
  guardrailRegistry.register(staged.guard ?? new PIIMaskerGuardrail());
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
