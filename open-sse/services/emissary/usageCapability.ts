/**
 * Whether a model can report token usage, judged only by what is known before the call.
 * Emissary's fee depends on the reported usage.
 */
import { isForceStreamProvider } from "../../executors/default/forceStreamBody.ts";
import {
  shouldUseNativeOpenAICompatibleResponsesPassthrough,
  shouldUseNativeXaiResponsesPassthrough,
} from "../../handlers/chatCore/passthroughHelpers.ts";
import { resolveChatCoreTargetFormat } from "../../handlers/chatCore/targetFormat.ts";
import { resolveClientStreamFlag } from "../../utils/aiSdkCompat.ts";
import { parseModel } from "../model.ts";
import { resolveModelAlias } from "../modelDeprecation.ts";
import { detectFormat, getTargetFormat } from "../provider.ts";
import { resolveProviderAlias } from "../providerAlias.ts";
import type { EmissaryHost } from "./host.ts";

export type UsageBlockReason = "stream_usage_disabled" | "provider_has_no_counts";

const DESCRIPTIONS: Record<UsageBlockReason, string> = {
  stream_usage_disabled:
    "usage is turned off on this connection; set disableStreamOptions to false.",
  provider_has_no_counts:
    "this provider doesn't reliably return token counts; map a different model.",
};

export function describeUsageBlock(reason: UsageBlockReason): string {
  return DESCRIPTIONS[reason];
}

/** The format chatCore will translate this request to. */
export function upstreamFormat(args: {
  provider: string;
  modelStr: string;
  settings: Record<string, unknown>;
  sourceFormat: string | null;
  formats?: { apiFormat?: string; targetFormat?: string };
}): string {
  const { provider, settings, formats } = args;
  // A node's raw "vendor/model" is all model; only the step's own prefix is stripped.
  const parsed = parseModel(args.modelStr);
  const model = (parsed.provider === provider && parsed.model) || args.modelStr;
  const sourceFormat = args.sourceFormat ?? undefined;
  const isResponsesRequest = sourceFormat === "openai-responses";
  // The pool has no request path, so a Responses request counts as one sent to /responses.
  const endpointPath = isResponsesRequest ? "/v1/responses" : "";
  const passthrough = { provider, sourceFormat, endpointPath, providerSpecificData: settings };
  return resolveChatCoreTargetFormat({
    provider,
    resolvedModel: resolveModelAlias(model, provider),
    apiFormat: formats?.apiFormat,
    sourceFormat,
    isResponsesRequest,
    customModelTargetFormat: formats?.targetFormat,
    providerSpecificData: settings,
    nativeXaiResponsesPassthrough: shouldUseNativeXaiResponsesPassthrough(passthrough),
    nativeOpenAICompatibleResponsesPassthrough:
      shouldUseNativeOpenAICompatibleResponsesPassthrough(passthrough),
  }).targetFormat;
}

export function connectionUsageBlock(args: {
  host: Pick<EmissaryHost, "reportsUsage">;
  provider: string;
  modelStr: string;
  connection: { id: string; providerSpecificData?: unknown } | null;
  streaming: boolean;
  sourceFormat: string | null;
  formats?: { apiFormat?: string; targetFormat?: string };
}): UsageBlockReason | null {
  const { host, modelStr, connection, streaming, sourceFormat, formats } = args;
  if (!host.reportsUsage(args.provider)) return "provider_has_no_counts";

  const provider = resolveProviderAlias(args.provider) ?? args.provider;
  const settings = connection?.providerSpecificData as Record<string, unknown> | null | undefined;
  if (!settings?.disableStreamOptions) return null;
  if (!streaming && !isForceStreamProvider(provider)) return null;
  // Its format follows the model's declared supportedFormats, which the pool doesn't have.
  if (provider === "dothoosh") return null;
  // The setting only matters where the executor would have added stream_options: an
  // OpenAI-format provider, sending a Chat Completions body.
  if (getTargetFormat(provider, settings) !== "openai") return null;
  const wire = upstreamFormat({ provider, modelStr, settings, sourceFormat, formats });
  return wire === "openai" ? "stream_usage_disabled" : null;
}

function readHeader(
  headers: Headers | Record<string, unknown> | null | undefined,
  name: string
): unknown {
  if (!headers) return undefined;
  if (headers instanceof Headers) return headers.get(name);
  return Object.entries(headers).find(([key]) => key.toLowerCase() === name)?.[1];
}

/** The client-facing stream decision chatCore will make for this request. */
export function isStreamingRequest(
  body: Record<string, unknown>,
  headers: Headers | Record<string, unknown> | null | undefined,
  sourceFormat: string | null
): boolean {
  const format = sourceFormat ?? detectFormat(body);
  return resolveClientStreamFlag(body, readHeader(headers, "accept"), format);
}
