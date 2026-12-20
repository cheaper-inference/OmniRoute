/**
 * chatCore upstream request-parameter normalization (chatCore god-file decomposition, slice 2).
 *
 * Extracted byte-identically from handleChatCore, after the tool-calling capability check:
 * reconcile `max_tokens` / `max_completion_tokens` with what the model accepts (#1961, #6912),
 * strip `store` where the target rejects it, drop `stream_options` for OpenAI Responses
 * upstreams, and clamp the output-token fields to the provider's API cap (#711). Every step
 * mutates the translated body in place, exactly as the inline block did. The handler evaluates
 * supportsMaxTokens() (src/lib/modelCapabilities) at the same point and passes the answer in, so
 * this engine leaf takes no new open-sse → src import edge.
 */

import { PROVIDER_MAX_TOKENS } from "../../config/constants.ts";
import { FORMATS } from "../../translator/formats.ts";
import { clientMaxTokens } from "../../translator/helpers/maxTokensHelper.ts";
import {
  foldMaxOutputTokensIntoMaxTokens,
  foldResponsesOutputLimit,
} from "../../translator/helpers/outputLimitFields.ts";
import { stripStore } from "./agentRouterProtocol.ts";

type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;

const OUTPUT_LIMIT_FIELDS = ["max_tokens", "max_completion_tokens", "max_output_tokens"] as const;

/** Keep the output-limit field the target model accepts (#1961, #6912). Mutates the body. */
function reconcileOutputLimitFields(
  translatedBody: Record<string, unknown>,
  modelSupportsMaxTokens: boolean,
  targetFormat: string,
  model: string,
  log?: LoggerLike
): void {
  // Anthropic Messages requires max_tokens regardless of model capability metadata.
  // Rename only for other targets when max_tokens is unsupported (#1961).
  if (!modelSupportsMaxTokens && targetFormat !== FORMATS.CLAUDE) {
    if (translatedBody.max_tokens !== undefined) {
      if (translatedBody.max_completion_tokens === undefined) {
        translatedBody.max_completion_tokens = translatedBody.max_tokens;
      }
      delete translatedBody.max_tokens;
      log?.debug?.("PARAMS", `Renamed max_tokens to max_completion_tokens for ${model}`);
    }
  } else if (
    (modelSupportsMaxTokens || targetFormat === FORMATS.CLAUDE) &&
    translatedBody.max_completion_tokens !== undefined
  ) {
    // Symmetric case (#6912): some providers/models (e.g. Volcengine Ark /
    // DeepSeek) only document the legacy `max_tokens` field and silently
    // ignore an unrecognized `max_completion_tokens`, so a client sending the
    // newer field alone would have it dropped upstream with no cap applied.
    if (translatedBody.max_tokens === undefined) {
      translatedBody.max_tokens = translatedBody.max_completion_tokens;
    }
    delete translatedBody.max_completion_tokens;
    log?.debug?.("PARAMS", `Renamed max_completion_tokens to max_tokens for ${model}`);
  }
}

/**
 * Provider-specific max_tokens caps (#711)
 * Some providers reject requests when max_tokens exceeds their API limit.
 * Cap before sending to avoid upstream HTTP 400 errors.
 */
function capProviderOutputLimits(
  translatedBody: Record<string, unknown>,
  provider: string,
  log?: LoggerLike
): void {
  const providerCap = PROVIDER_MAX_TOKENS[provider];
  if (providerCap) {
    for (const field of ["max_tokens", "max_completion_tokens"] as const) {
      if (typeof translatedBody[field] === "number" && translatedBody[field] > providerCap) {
        log?.debug?.(
          "PARAMS",
          `Capping ${field} from ${translatedBody[field]} to ${providerCap} for ${provider}`
        );
        translatedBody[field] = providerCap;
      }
    }
  }
}

function positiveLimit(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

/**
 * The output limit the request is forwarded with (#21987), for the adaptive context budget:
 * the field each target reads, through the same steps the forwarding takes. A Responses target
 * keeps max_output_tokens first; an OpenAI target folds max_output_tokens into max_tokens and
 * keeps the field the model accepts (#1961, #6912); Claude and the other translated targets
 * read max_tokens first. The provider cap (#711) applies where the forwarded body carries
 * max_tokens / max_completion_tokens (OpenAI and Claude). Null when the client set no limit.
 * The smallest-of-every-name rule (explicitClientOutputLimit) belongs to stream continuation.
 */
export function forwardedOutputLimit(
  body: unknown,
  {
    targetFormat,
    modelSupportsMaxTokens,
    provider,
  }: { targetFormat: string; modelSupportsMaxTokens: boolean; provider: string | null | undefined }
): number | null {
  if (!body || typeof body !== "object") return null;
  const probe: Record<string, unknown> = {};
  for (const field of OUTPUT_LIMIT_FIELDS) {
    const value = (body as Record<string, unknown>)[field];
    if (value !== undefined) probe[field] = value;
  }
  if (targetFormat === FORMATS.OPENAI_RESPONSES) {
    foldResponsesOutputLimit(probe);
    return positiveLimit(probe.max_output_tokens);
  }
  if (targetFormat !== FORMATS.OPENAI && targetFormat !== FORMATS.CLAUDE) {
    return positiveLimit(clientMaxTokens(probe));
  }
  if (targetFormat === FORMATS.OPENAI) foldMaxOutputTokensIntoMaxTokens(probe);
  else probe.max_tokens = clientMaxTokens(probe);
  reconcileOutputLimitFields(probe, modelSupportsMaxTokens, targetFormat, "");
  if (provider) capProviderOutputLimits(probe, provider);
  return positiveLimit(probe.max_tokens ?? probe.max_completion_tokens);
}

export function normalizeUpstreamRequestParams({
  translatedBody,
  modelSupportsMaxTokens,
  provider,
  model,
  targetFormat,
  providerSpecificData,
  log,
}: {
  translatedBody: Record<string, unknown>;
  modelSupportsMaxTokens: boolean;
  provider: string;
  model: string;
  targetFormat: string;
  providerSpecificData: Record<string, unknown> | null | undefined;
  log?: LoggerLike;
}): void {
  reconcileOutputLimitFields(translatedBody, modelSupportsMaxTokens, targetFormat, model, log);

  stripStore(translatedBody, provider, targetFormat, providerSpecificData);

  // Chat clients may send stream_options.include_usage, but OpenAI Responses
  // upstreams (including Azure AI Foundry /responses) reject stream_options.
  if (
    provider !== "codex" &&
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    "stream_options" in translatedBody
  ) {
    delete translatedBody.stream_options;
  }

  capProviderOutputLimits(translatedBody, provider, log);
}
