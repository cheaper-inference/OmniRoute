/**
 * chatCore post-call guardrail context builder (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's non-streaming success path: assemble the context object passed to
 * `guardrailRegistry.runPostCallHooks`. Only the server selects the inbound mode. The
 * `disabledGuardrails` field is resolved via `resolveDisabledGuardrails` (injectable for tests).
 * Preserves the previous field mapping and constants while narrowing values from
 * the untyped request boundary to the public guardrail contract.
 */
import {
  guardrailRegistry,
  refusesPiiResponses,
  resolveDisabledGuardrails as defaultResolveDisabled,
  type GuardrailContext,
} from "@/lib/guardrails";
import { nativeInboundMode } from "@/lib/guardrails/inboundToolGuard/mode";

type LoggerLike = GuardrailContext["log"];
type HeadersLike = Headers | Record<string, unknown> | null;

function optionalRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function optionalString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

export function buildPostCallGuardrailContext(
  args: {
    apiKeyInfo: unknown;
    body: unknown;
    clientRawRequest: { headers?: unknown; endpoint?: unknown } | null | undefined;
    log?: LoggerLike;
    model: string | null | undefined;
    provider: string | null | undefined;
    responsePayloadFormat: unknown;
    clientResponseFormat: unknown;
  },
  resolveDisabledGuardrails: typeof defaultResolveDisabled = defaultResolveDisabled
): GuardrailContext {
  const headers = (args.clientRawRequest?.headers as HeadersLike) ?? null;
  const apiKeyInfo = optionalRecord(args.apiKeyInfo);
  const disabledGuardrails = resolveDisabledGuardrails({ apiKeyInfo, body: args.body, headers });
  return {
    apiKeyInfo,
    disabledGuardrails,
    inboundGuardPipeline: "native",
    inboundGuardMode: nativeInboundMode(disabledGuardrails),
    endpoint: optionalString(args.clientRawRequest?.endpoint),
    headers,
    log: args.log,
    method: "POST",
    model: args.model,
    provider: args.provider,
    sourceFormat: optionalString(args.responsePayloadFormat),
    stream: false,
    targetFormat: optionalString(args.clientResponseFormat),
  };
}

/**
 * Whether `block` mode refuses a response that was stored earlier, in another mode or by a
 * request that skipped the filters. Any change by a filter counts too: only the entry as it was
 * stored can be replayed.
 */
export async function isStoredResponseRefused(
  response: unknown,
  args: Parameters<typeof buildPostCallGuardrailContext>[0]
): Promise<boolean> {
  if (!refusesPiiResponses()) return false;
  const context = buildPostCallGuardrailContext(args);
  const result = await guardrailRegistry.runPostCallHooks(response, context);
  return result.blocked || result.response !== response;
}
