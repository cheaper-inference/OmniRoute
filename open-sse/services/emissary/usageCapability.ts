/**
 * Whether a model can report token usage, judged only by what is known before the call.
 * Emissary's fee depends on the reported usage.
 */
import { getModelTargetFormat } from "../../config/providerModels.ts";
import { isForceStreamProvider } from "../../executors/default/forceStreamBody.ts";
import { resolveClientStreamFlag } from "../../utils/aiSdkCompat.ts";
import { parseModel } from "../model.ts";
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

export function connectionUsageBlock(args: {
  host: Pick<EmissaryHost, "reportsUsage">;
  provider: string;
  modelStr: string;
  connection: { id: string; providerSpecificData?: unknown } | null;
  streaming: boolean;
}): UsageBlockReason | null {
  const { host, modelStr, connection, streaming } = args;
  if (!host.reportsUsage(args.provider)) return "provider_has_no_counts";

  const provider = resolveProviderAlias(args.provider) ?? args.provider;
  const settings = connection?.providerSpecificData as Record<string, unknown> | null | undefined;
  if (!settings?.disableStreamOptions) return null;
  if (!streaming && !isForceStreamProvider(provider)) return null;
  // Mirrors the default executor: it adds stream_options to an OpenAI-format provider only,
  // and never to a Responses-format body.
  if (getTargetFormat(provider, settings) !== "openai") return null;
  const model = parseModel(modelStr).model ?? modelStr;
  return getModelTargetFormat(provider, model) === "openai-responses"
    ? null
    : "stream_usage_disabled";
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
  headers: Headers | Record<string, unknown> | null | undefined
): boolean {
  return resolveClientStreamFlag(body, readHeader(headers, "accept"), detectFormat(body));
}
