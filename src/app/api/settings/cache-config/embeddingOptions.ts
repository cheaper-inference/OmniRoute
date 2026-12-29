import { getProviderConnections } from "@/lib/db/providers";
import { getSyncedAvailableModels, getCustomModels } from "@/lib/db/models";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import { inferKnownEmbeddingDimensions } from "@/lib/providerModels/modelDiscovery";
import {
  EMBEDDING_PROVIDERS,
  getEmbeddingProvider,
} from "@omniroute/open-sse/config/embeddingRegistry.ts";

export interface AvailableEmbeddingModelOption {
  id: string;
  rawId: string;
  name: string;
  dimensions?: number;
  maxTokens?: number;
  supportedInputTypes: string[];
}

export interface EmbeddingProviderOption {
  id: string;
  name: string;
  hasConnection: boolean;
  baseUrl?: string;
  models: AvailableEmbeddingModelOption[];
}

function getProviderBaseUrl(providerSpecificData: unknown): string | undefined {
  if (providerSpecificData && typeof providerSpecificData === "object") {
    const data = providerSpecificData as Record<string, unknown>;
    if (typeof data.baseUrl === "string" && data.baseUrl.trim().length > 0) {
      return data.baseUrl.trim();
    }
  }
  return undefined;
}

interface OptionModelRow {
  id: string;
  name?: string;
  source?: string;
  modelType?: string;
  apiFormat?: string;
  supportedEndpoints?: unknown;
  endpointCapabilitySource?: string;
  dimensions?: number;
  inputTokenLimit?: number;
  supportedInputTypes?: string[];
}

function hasOperatorNonEmbeddingOverride(row: OptionModelRow): boolean {
  const isOperatorOverride =
    row.endpointCapabilitySource === "operator" || row.source === "endpoint-override";
  if (!isOperatorOverride) return false;
  if (Array.isArray(row.supportedEndpoints)) {
    return !row.supportedEndpoints.includes("embeddings");
  }
  return (
    (typeof row.modelType === "string" && row.modelType !== "embedding") ||
    (typeof row.apiFormat === "string" && row.apiFormat !== "embeddings")
  );
}

function isEmbeddingModelRow(row: OptionModelRow, existing: boolean): boolean {
  if (row.endpointCapabilitySource === "operator" && Array.isArray(row.supportedEndpoints)) {
    return row.supportedEndpoints.includes("embeddings");
  }
  if (existing) return true;
  if (row.modelType === "embedding" || row.apiFormat === "embeddings") return true;
  return Array.isArray(row.supportedEndpoints) && row.supportedEndpoints.includes("embeddings");
}

function mergeEmbeddingModelRows(
  modelsMap: Map<string, AvailableEmbeddingModelOption>,
  providerId: string,
  rows: OptionModelRow[]
): void {
  for (const row of rows) {
    if (hasOperatorNonEmbeddingOverride(row)) {
      modelsMap.delete(row.id);
      continue;
    }
    const existing = modelsMap.get(row.id);
    if (!isEmbeddingModelRow(row, !!existing)) continue;
    modelsMap.set(row.id, {
      id: `${providerId}/${row.id}`,
      rawId: row.id,
      name: row.name || existing?.name || row.id,
      dimensions: row.dimensions || existing?.dimensions || inferKnownEmbeddingDimensions(row.id),
      maxTokens: row.inputTokenLimit || existing?.maxTokens,
      supportedInputTypes: row.supportedInputTypes || existing?.supportedInputTypes || ["text"],
    });
  }
}

async function readSafeModels(loader: () => Promise<OptionModelRow[]>): Promise<OptionModelRow[]> {
  try {
    const rows = await loader();
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

async function buildNodeBaseUrlMap(): Promise<Map<string, string>> {
  const providerNodes = (await getCachedProviderNodes().catch(() => [])) as Array<{
    id?: string;
    baseUrl?: string;
  }>;
  const nodeBaseUrlById = new Map<string, string>();
  for (const node of providerNodes) {
    if (
      typeof node?.id === "string" &&
      typeof node?.baseUrl === "string" &&
      node.baseUrl.trim().length > 0
    ) {
      nodeBaseUrlById.set(node.id, node.baseUrl.trim());
    }
  }
  return nodeBaseUrlById;
}

export async function getEmbeddingOptions(): Promise<EmbeddingProviderOption[]> {
  const [connections, nodeBaseUrlById] = await Promise.all([
    getProviderConnections().catch(() => []),
    buildNodeBaseUrlMap(),
  ]);
  const connectionsByProvider = new Map<string, typeof connections>();

  for (const conn of connections) {
    const p = conn.provider;
    if (!p) continue;
    const list = connectionsByProvider.get(p) || [];
    list.push(conn);
    connectionsByProvider.set(p, list);
  }

  // Collect all candidate providers: configured connections + curated EMBEDDING_PROVIDERS
  const candidateProviders = new Set<string>([
    ...Object.keys(EMBEDDING_PROVIDERS),
    ...connectionsByProvider.keys(),
  ]);

  const providerOptions: EmbeddingProviderOption[] = [];

  for (const providerId of candidateProviders) {
    const conns = connectionsByProvider.get(providerId) || [];
    const activeConn = conns.find((c) => c.isActive !== false) || conns[0];
    const hasConnection = conns.length > 0;

    const curated = getEmbeddingProvider(providerId);
    // Native-invoke providers (Bedrock) have a URL template, not an
    // OpenAI-compatible endpoint; the semantic-cache generator can only speak
    // `/v1/embeddings`, so offering them here would produce a broken URL.
    if (curated?.nativeInvokeProtocol) continue;
    const configuredBaseUrl = activeConn
      ? getProviderBaseUrl(activeConn.providerSpecificData)
      : undefined;
    const baseUrl = configuredBaseUrl || nodeBaseUrlById.get(providerId) || curated?.baseUrl;

    // Collect models for this provider
    const modelsMap = new Map<string, AvailableEmbeddingModelOption>();

    if (curated?.models) {
      for (const m of curated.models) {
        modelsMap.set(m.id, {
          id: `${providerId}/${m.id}`,
          rawId: m.id,
          name: m.name || m.id,
          dimensions: m.dimensions,
          maxTokens: undefined,
          supportedInputTypes: (m.modalities as string[]) || ["text"],
        });
      }
    }

    const synced = await readSafeModels(
      () => getSyncedAvailableModels(providerId) as Promise<OptionModelRow[]>
    );
    mergeEmbeddingModelRows(modelsMap, providerId, synced);

    const custom = await readSafeModels(
      () => getCustomModels(providerId) as Promise<OptionModelRow[]>
    );
    mergeEmbeddingModelRows(modelsMap, providerId, custom);

    if (modelsMap.size > 0 || curated !== undefined) {
      providerOptions.push({
        id: providerId,
        name: activeConn?.name || providerId,
        hasConnection,
        baseUrl,
        models: Array.from(modelsMap.values()),
      });
    }
  }

  providerOptions.sort((a, b) => {
    if (a.hasConnection !== b.hasConnection) {
      return a.hasConnection ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return providerOptions;
}
