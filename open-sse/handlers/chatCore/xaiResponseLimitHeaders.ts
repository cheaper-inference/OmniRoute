/**
 * XAI_RESPONSE_LIMIT_HEADERS_ENABLED (opt-in): Grok Build reads `x-grok-context-window` and
 * `x-grok-max-completion-tokens` from every response to raise its model limits and to decide
 * when to compact (xai-grok-sampler client.rs `extract_model_metadata`). Set them from the limits
 * OmniRoute resolved for the model that answered. A limit the catalog does not know is left out.
 */
import { getExplicitModelOutputCap } from "../../services/modelCapabilities.ts";
import { getSourcedTokenLimit } from "../../services/contextManager.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { getHeaderValueCaseInsensitive } from "./headers.ts";

export const XAI_RESPONSE_LIMIT_HEADERS_FLAG = "XAI_RESPONSE_LIMIT_HEADERS_ENABLED";
const CONTEXT_WINDOW_HEADER = "x-grok-context-window";
const MAX_COMPLETION_HEADER = "x-grok-max-completion-tokens";
const GROK_BUILD_CLIENT_HEADER = "x-grok-client-identifier";
const XAI_PROVIDERS = new Set(["xai", "xai-oauth", "grok-cli"]);

function setIfAbsent(headers: Record<string, string>, name: string, value: number | null): void {
  if (value === null || !Number.isSafeInteger(value) || value <= 0) return;
  if (Object.keys(headers).some((key) => key.toLowerCase() === name)) return;
  headers[name] = String(value);
}

/** Mutates the response header map in place; does nothing with the flag off. */
export function applyXaiResponseLimitHeaders(
  headers: Record<string, string>,
  args: {
    provider: string | null | undefined;
    model: string | null | undefined;
    clientHeaders: Record<string, unknown> | Headers | null | undefined;
  }
): void {
  const { provider, model } = args;
  if (!provider || !model || !isRegisteredFeatureFlagEnabled(XAI_RESPONSE_LIMIT_HEADERS_FLAG)) {
    return;
  }
  const grokBuildCaller = !!getHeaderValueCaseInsensitive(
    args.clientHeaders,
    GROK_BUILD_CLIENT_HEADER
  );
  if (!grokBuildCaller && !XAI_PROVIDERS.has(provider)) return;
  setIfAbsent(headers, CONTEXT_WINDOW_HEADER, getSourcedTokenLimit(provider, model) ?? null);
  setIfAbsent(headers, MAX_COMPLETION_HEADER, getExplicitModelOutputCap({ provider, model }));
}
