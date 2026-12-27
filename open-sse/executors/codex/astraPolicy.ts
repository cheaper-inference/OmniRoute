import {
  GPT_6_3_ASTRA,
  GPT_6_3_ASTRA_EFFORTS,
  isAstraSlug,
  splitCodexGptReasoningSelector,
} from "../../config/gpt62Models.ts";
import {
  compareDottedTriple,
  getCodexVersionTriple,
  resolveCodexAdvertisedVersion,
} from "../../config/codexClient.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { normalizeHeaders } from "../../utils/headers.ts";
import { getForcedReasoningEffort } from "../../utils/reasoningRuleContext.ts";
import type { ExecuteInput } from "../base.ts";
import { applyCodexReasoningSelection } from "./reasoningPolicy.ts";
import { getResponsesSubpath } from "./responsesSubpath.ts";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

export function isAstraRequest(model: string) {
  return (
    isAstraSlug(model) ||
    /^gpt-6\.3-astra(?:-(?:none|minimal|ultra|persistent|ultrafast)|\s*\((?:none|minimal|ultra|persistent|ultrafast)\))$/i.test(
      model
    )
  );
}

function checkClientVersion(input: ExecuteInput, minimum?: string) {
  const advertised = getCodexVersionTriple(resolveCodexAdvertisedVersion(input.clientHeaders));
  const triple = /^\d+\.\d+\.\d+$/;
  if (!advertised || (minimum !== undefined && !triple.test(minimum)))
    return "GPT-6.3 Astra requires a valid Codex client version.";
  if (minimum && compareDottedTriple(advertised, minimum) < 0)
    return "The selected Codex client is too old for GPT-6.3 Astra.";
  return null;
}

function serviceTier(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() || undefined : undefined;
}

function checkServiceTier(
  body: Record<string, unknown>,
  fast: boolean,
  apiKeyTier?: string | null,
  connectionTier?: string
) {
  const tier =
    serviceTier(apiKeyTier) ?? serviceTier(body.service_tier) ?? serviceTier(connectionTier);
  if (tier === "ultrafast" || serviceTier(body.serviceTier) === "ultrafast")
    return "Ultrafast is unavailable for GPT-6.3 Astra.";
  if (!fast && (tier === "priority" || tier === "fast"))
    return "Fast requires an account catalog that lists GPT-6.3 Astra with Fast service.";
  return null;
}

// Codex resolves the local Persistent selection to "disabled" for ordinary inference
// https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/protocol/src/openai_models/reasoning_effort.rs#L36-L37
// This is distinct from an explicit Persistent API request, guarded in CodexExecutor.
function isCliPersistentTurn(
  input: ExecuteInput,
  metadata: Record<string, unknown>,
  levels: readonly string[]
) {
  const body = record(input.body);
  const reasoning = record(body.reasoning);
  const headers = normalizeHeaders(input.clientHeaders);
  return (
    input.model === GPT_6_3_ASTRA &&
    levels.includes("persistent") &&
    metadata.requestedThinkingEffort === "disabled" &&
    getResponsesSubpath(input.credentials.requestEndpointPath) === "" &&
    headers["x-openai-internal-codex-responses-lite"] === "true" &&
    (headers.originator === "codex-tui" || headers.originator === "codex_exec") &&
    input.stream &&
    body.stream === true &&
    Array.isArray(body.input) &&
    reasoning.context === "all_turns" &&
    reasoning.experimental == null &&
    body.reasoning_effort == null &&
    body.background !== true
  );
}

function checkEffort(
  input: ExecuteInput,
  metadata: Record<string, unknown>,
  levels: readonly string[],
  connectionDefault?: string
) {
  const { model, credentials } = input;
  const body = record(input.body);
  const preview = { ...body, reasoning: { ...record(body.reasoning) } };
  const defaults = getThinkingBudgetConfig().mode === ThinkingMode.PASSTHROUGH;
  applyCodexReasoningSelection(
    model,
    preview,
    metadata,
    defaults ? connectionDefault : undefined,
    defaults,
    getForcedReasoningEffort(credentials)
  );
  const effort = record(preview.reasoning).effort;
  if (effort === "disabled" && isCliPersistentTurn(input, metadata, levels)) return null;
  if (
    effort !== undefined &&
    !GPT_6_3_ASTRA_EFFORTS.some((value) => value === effort && levels.includes(value))
  ) {
    return "This account does not offer the requested GPT-6.3 Astra effort. Select a supported fixed level.";
  }
  return null;
}

/** Check the selected connection before any network I/O, including remote image loading. */
export function validateAstraRequest(
  input: ExecuteInput,
  appServer: boolean,
  apiKeyTier: string | undefined | null,
  connectionDefault?: string,
  connectionTier?: string
): string | null {
  if (appServer) return "GPT-6.3 Astra requires the Codex OAuth Responses transport.";
  const { credentials, model } = input;
  const metadata = record(credentials.providerSpecificData?._omnirouteCodexThinking);
  const literal = metadata.model === model && Array.isArray(metadata.supportedThinkingEfforts);
  const target = literal ? model : (splitCodexGptReasoningSelector(model)?.baseModel ?? model);
  if (target !== GPT_6_3_ASTRA && !literal) return "Select a supported GPT-6.3 Astra effort.";
  const catalog = credentials.astraCatalog;
  if (!catalog || catalog.id !== target || catalog.status !== "available") {
    return "GPT-6.3 Astra is unavailable on this connection. Refresh its catalog.";
  }
  return (
    checkClientVersion(input, catalog.minimalClientVersion) ??
    checkServiceTier(record(input.body), catalog.fast, apiKeyTier, connectionTier) ??
    checkEffort(input, metadata, catalog.efforts ?? [], connectionDefault)
  );
}
