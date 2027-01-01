import { getAllOcrModels } from "@omniroute/open-sse/config/ocrRegistry.ts";
import { getSpeechProvider } from "@omniroute/open-sse/config/audioRegistry.ts";
import { parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import {
  getAllSearchProviders,
  getSearchCredentialFallbacks,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { WEB_FETCH_PROVIDERS } from "@omniroute/open-sse/config/webFetchProviders.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { isConnectionMediaKind, isMediaServiceEnabled } from "@/shared/constants/serviceKinds";
import { isProviderNodePrefixReserved } from "@/lib/providerNodePrefixes";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import type { loadCatalogConnections } from "./catalogConnections";

type ServiceScope = {
  connectionsByProvider: Map<
    string,
    Awaited<ReturnType<typeof loadCatalogConnections>>["connections"]
  >;
  providerNodeIdByPrefix: Record<string, string>;
};

function serviceKind(type: unknown, subtype: unknown) {
  if (type !== "audio") return type;
  if (subtype === "speech") return "tts";
  if (subtype === "transcription") return "stt";
  return undefined;
}

/** `builtinRow`: the row comes from a media registry, so a node that keeps the name does not own it. */
function connectionOwner(
  owner: string,
  kind: unknown,
  prefixes: Record<string, string>,
  builtinRow: boolean
) {
  const credentials = kind === "tts" ? getSpeechProvider(owner)?.credentialProviderId : undefined;
  return credentials || (!builtinRow && prefixes[owner]) || owner;
}

function serviceModelIds(owner: string, id: string, root: unknown, kind: unknown) {
  const ids = new Set([id, typeof root === "string" ? root : id.slice(id.indexOf("/") + 1)]);
  if (kind === "image") {
    // A catalog ID such as codex/gpt-6.1-sol-image dispatches as gpt-6.1-sol.
    const target = parseImageModel(id);
    if (target.provider === owner && target.model) {
      ids.add(target.model);
      ids.add(`${owner}/${target.model}`);
    }
  }
  return [...ids];
}

function chatOnly(row: Record<string, unknown>): Record<string, unknown>[] {
  if (row.type !== "image" || !Array.isArray(row.supported_endpoints)) return [];
  const endpoints = row.supported_endpoints.filter((e) => e === "chat" || e === "responses");
  if (!endpoints.length) return [];
  const { supported_sizes: _sizes, media_capabilities: _media, ...model } = row;
  return [{ ...model, type: "chat", supported_endpoints: endpoints, output_modalities: ["text"] }];
}

// Discovery can list an image before the registry row that declares its chat
// endpoint. Dedupe keeps the first row. Fill only missing endpoint metadata
// from an eligible sibling, leaving the shared catalog and default view intact.
function preserveImageEndpoints(rows: Array<Record<string, unknown>>) {
  const key = (row: Record<string, unknown>) => JSON.stringify([row.owned_by, row.id, row.subtype]);
  const endpoints = new Map<string, unknown[]>();
  for (const row of rows) {
    if (row.type === "image" && Array.isArray(row.supported_endpoints)) {
      endpoints.set(key(row), row.supported_endpoints);
    }
  }
  return rows.map((row) => {
    if (row.type !== "image" || row.supported_endpoints != null) return row;
    const supported = endpoints.get(key(row));
    return supported ? { ...row, supported_endpoints: supported } : row;
  });
}

/** A single account must satisfy the key, service switch and model filter.
 * Never combine the permissions of two different connections. */
export function filterProviderServices(
  rows: Array<Record<string, unknown>>,
  { connectionsByProvider, providerNodeIdByPrefix }: ServiceScope,
  allowedIds?: string[] | null
) {
  const scoped = rows.flatMap((row) => {
    const { type, subtype, owned_by, id, root } = row;
    if (
      typeof owned_by !== "string" ||
      typeof id !== "string" ||
      !type ||
      type === "chat" ||
      type === "llm"
    )
      return [row];
    const kind = serviceKind(type, subtype);
    // Rows of a provider's own models name a parent; the registry rows do not.
    const builtinRow = !("parent" in row) && isProviderNodePrefixReserved(owned_by);
    const owner = connectionOwner(owned_by, kind, providerNodeIdByPrefix, builtinRow);
    const accounts = connectionsByProvider.get(owner);
    // The base catalog also contains credential-free providers.
    if (!accounts?.length) return allowedIds?.length ? [] : [row];
    const ids = serviceModelIds(owner, id, root, kind);
    const eligible = accounts.filter(
      (account) =>
        (!allowedIds?.length || allowedIds.includes(account.id)) &&
        !ids.some((model) => isModelExcludedByConnection(model, account.providerSpecificData))
    );
    if (!eligible.length) return [];
    const service = isConnectionMediaKind(kind) ? kind : undefined;
    const enabled = eligible.some(
      ({ providerSpecificData, qoderImageEligible }) =>
        (owner !== "qoder" || kind !== "image" || qoderImageEligible) &&
        isMediaServiceEnabled(providerSpecificData, service)
    );
    return enabled ? [row] : chatOnly(row);
  });
  return preserveImageEndpoints(scoped);
}

/** Extra entries for the grouped provider view. Web endpoints take a provider
 * argument, so keep the operation's provider ID separate from the connection
 * owner (e.g. deepseek-search can use a deepseek connection). */
export function providerServiceRows(
  blocked: Set<string>,
  active: (provider: string) => boolean,
  visible: (owner: string, id: string, kind: string) => boolean
) {
  const rows: Array<Record<string, unknown>> = [];
  for (const { id, name, provider } of getAllOcrModels()) {
    const root = id.slice(provider.length + 1);
    if (active(provider) && visible(provider, root, "ocr")) {
      rows.push({ id, root, name, owned_by: provider, object: "model", type: "ocr" });
    }
  }
  function addWebService(id: string, type: "webSearch" | "webFetch") {
    const shared = type === "webSearch" || id === "deepseek-search";
    for (const owner of [id, ...(shared ? getSearchCredentialFallbacks(id) : [])]) {
      if (!active(owner) || !visible(owner, id, type)) continue;
      rows.push({ id: `${owner}/${id}`, root: id, owned_by: owner, object: "service", type });
    }
  }
  for (const { id } of getAllSearchProviders([...blocked])) addWebService(id, "webSearch");
  for (const id of WEB_FETCH_PROVIDERS) {
    if (!isProviderBlockedByIdOrAlias(id, blocked)) addWebService(id, "webFetch");
  }
  return rows;
}
