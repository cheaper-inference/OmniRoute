import { z } from "zod";

import {
  DOTHOOSH_ANTHROPIC_VERSION,
  DOTHOOSH_API,
  DOTHOOSH_MIRROR,
  preferredDotHooshFormat,
  readDotHooshFormats,
} from "@omniroute/open-sse/config/providers/registry/dothoosh/index.ts";
import type { DotHooshFormat } from "@omniroute/open-sse/config/providers/registry/dothoosh/index.ts";
import { getSyncedAvailableModelsForConnection } from "@/lib/db/models";
import { toDiscoveryFailure, type DiscoveryFailure } from "@/shared/discovery/degradedCause";
import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { registerDotHooshModelResolver } from "@omniroute/open-sse/utils/registeredDotHooshModelResolver.ts";

const POSITIVE_LIMIT = z.number().int().positive().optional().catch(undefined);
const MODEL = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(1).optional().catch(undefined),
  display_name: z.string().trim().min(1).optional().catch(undefined),
  protocols: z.array(z.union([z.string(), z.object({ protocol: z.string() })])).optional(),
  architecture: z
    .object({ input_modalities: z.array(z.string()).optional() })
    .optional()
    .catch(undefined),
  context_length: POSITIVE_LIMIT,
  max_output_tokens: POSITIVE_LIMIT,
  top_provider: z
    .object({
      context_length: POSITIVE_LIMIT,
      max_completion_tokens: POSITIVE_LIMIT,
    })
    .optional()
    .catch(undefined),
});
const LISTING = z.object({ data: z.array(MODEL), has_more: z.literal(false).optional() });
type ListingRow = z.infer<typeof MODEL>;
type FetchListing = (url: string, init: RequestInit) => Promise<Response>;
type ListingResult =
  | { rows: ListingRow[]; failure?: never }
  | {
      rows?: never;
      failure: DiscoveryFailure;
    };

const PROTOCOL_FORMATS = new Map<string, DotHooshFormat>([
  ["openai-chat-completions", "openai"],
  ["openai-responses", "openai-responses"],
  ["anthropic-messages", "claude"],
]);

export function dotHooshAuthHeaders(
  format: DotHooshFormat,
  apiKey: string
): Record<string, string> {
  return format === "claude"
    ? { "x-api-key": apiKey, "anthropic-version": DOTHOOSH_ANTHROPIC_VERSION }
    : { Authorization: `Bearer ${apiKey}` };
}

async function readListing(
  fetchListing: FetchListing,
  baseUrl: string,
  path: string,
  headers?: Record<string, string>
): Promise<ListingResult> {
  try {
    const response = await fetchListing(baseUrl + path, { headers });
    if (!response.ok) return { failure: { status: response.status } };
    const listing = LISTING.safeParse(await response.json().catch(() => null));
    if (!listing.success) return { failure: { code: "INVALID_RESPONSE" } };
    if (listing.data.data.length === 0) return { failure: { code: "EMPTY_CATALOG" } };
    return { rows: listing.data.data };
  } catch (error) {
    return { failure: toDiscoveryFailure(error) };
  }
}

function fetchListings(fetchListing: FetchListing, apiKey?: string) {
  const baseUrl = apiKey ? DOTHOOSH_API : DOTHOOSH_MIRROR;
  return Promise.all([
    readListing(
      fetchListing,
      baseUrl,
      "/v1/models",
      apiKey && dotHooshAuthHeaders("openai", apiKey)
    ),
    readListing(
      fetchListing,
      baseUrl,
      "/anthropic/v1/models",
      apiKey && dotHooshAuthHeaders("claude", apiKey)
    ),
  ]);
}

function openAiFormats(row: ListingRow): DotHooshFormat[] {
  if (!row.protocols?.length) return ["openai"];
  return row.protocols.flatMap((entry) => {
    const format = PROTOCOL_FORMATS.get(typeof entry === "string" ? entry : entry.protocol);
    return format ? [format] : [];
  });
}

function readModelLimits(row?: ListingRow) {
  return {
    contextWindow: row?.top_provider?.context_length ?? row?.context_length,
    outputTokenLimit: row?.top_provider?.max_completion_tokens ?? row?.max_output_tokens,
  };
}

function projectModel(row: ListingRow, supportedFormats: DotHooshFormat[], secondary?: ListingRow) {
  const primaryLimits = readModelLimits(row);
  const secondaryLimits = readModelLimits(secondary);
  const contextWindow = primaryLimits.contextWindow ?? secondaryLimits.contextWindow;
  const output = primaryLimits.outputTokenLimit ?? secondaryLimits.outputTokenLimit;
  const modalities =
    row.architecture?.input_modalities ?? secondary?.architecture?.input_modalities;
  return {
    id: row.id,
    name: row.name ?? row.display_name ?? row.id,
    supportedFormats,
    targetFormat: preferredDotHooshFormat(supportedFormats),
    supportedEndpoints: [
      ...(supportedFormats.some((format) => format !== "openai-responses") ? ["chat"] : []),
      ...(supportedFormats.includes("openai-responses") ? ["responses"] : []),
    ],
    endpointCapabilitySource: "declared" as const,
    contextWindow,
    outputTokenLimit: output === undefined ? undefined : Math.min(output, contextWindow ?? output),
    supportsVision: modalities?.includes("image"),
  };
}

function mergeListings(openai: ListingRow[] = [], anthropic: ListingRow[] = []) {
  const chat = new Map(openai.map((row) => [row.id, row]));
  const messages = new Map(anthropic.map((row) => [row.id, row]));
  return [...new Set([...chat.keys(), ...messages.keys()])].flatMap((id) => {
    const openAiRow = chat.get(id);
    const anthropicRow = messages.get(id);
    const row = openAiRow ?? anthropicRow!;
    const formats = readDotHooshFormats([
      ...(openAiRow ? openAiFormats(openAiRow) : []),
      ...(anthropicRow ? ["claude"] : []),
    ]);
    return formats.length ? [projectModel(row, formats, anthropicRow)] : [];
  });
}

export async function discoverDotHooshConnection(apiKey: string, fetchListing: FetchListing) {
  const [openai, anthropic] = await fetchListings(fetchListing, apiKey);
  return {
    models: mergeListings(openai.rows, anthropic.rows),
    failure: openai.failure ?? anthropic.failure,
  };
}

const PUBLIC_CATALOG_TTL_MS = 15 * 60 * 1000;
let lastOpenAi: ListingRow[] | undefined;
let lastAnthropic: ListingRow[] | undefined;
let publicCatalog:
  | {
      models: ReturnType<typeof mergeListings>;
      failure?: DiscoveryFailure;
    }
  | undefined;
let expiresAt = 0;
let refreshInFlight: Promise<NonNullable<typeof publicCatalog>> | undefined;

async function refreshPublicCatalog() {
  const [openai, anthropic] = await fetchListings((url, init) =>
    safeOutboundFetch(url, {
      ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
      guard: getProviderOutboundGuard(),
      ...init,
    })
  );
  lastOpenAi = openai.rows ?? lastOpenAi;
  lastAnthropic = anthropic.rows ?? lastAnthropic;
  publicCatalog = {
    models: mergeListings(lastOpenAi, lastAnthropic),
    failure: openai.failure ?? anthropic.failure,
  };
  expiresAt = Date.now() + PUBLIC_CATALOG_TTL_MS;
  return publicCatalog;
}

export async function getDotHooshPublicCatalog(refresh = false) {
  if (!refresh && publicCatalog && Date.now() < expiresAt) return publicCatalog;
  refreshInFlight ??= refreshPublicCatalog().finally(() => {
    refreshInFlight = undefined;
  });
  return refreshInFlight;
}

export async function resolveDotHooshRequestModel(model: string, connectionId: string | null) {
  const accountCatalog = connectionId
    ? await getSyncedAvailableModelsForConnection("dothoosh", connectionId)
    : [];
  const accountModel = accountCatalog.find((row) => row.id === model);
  if (accountModel?.supportedFormats?.length) return accountModel;
  const catalog = await getDotHooshPublicCatalog();
  return catalog.models.find((row) => row.id === model);
}

// chatCore (open-sse) reads DotHoosh model rows through this registration (boundary ratchet).
registerDotHooshModelResolver(resolveDotHooshRequestModel);
