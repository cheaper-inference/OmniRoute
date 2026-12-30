import { getAllOcrModels } from "@omniroute/open-sse/config/ocrRegistry.ts";
import { getSpeechProvider } from "@omniroute/open-sse/config/audioRegistry.ts";
import {
  getAllSearchProviders,
  getSearchCredentialFallbacks,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { WEB_FETCH_PROVIDERS } from "@omniroute/open-sse/config/webFetchProviders.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { isConnectionMediaKind, isMediaServiceEnabled } from "@/shared/constants/serviceKinds";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import type { loadCatalogConnections } from "./catalogConnections";

type ServiceScope = {
  connectionsByProvider: Map<
    string,
    Awaited<ReturnType<typeof loadCatalogConnections>>["connections"]
  >;
  providerNodeIdByPrefix: Record<string, string>;
};

/** A single account must satisfy the key, service switch and model filter.
 * Never combine the permissions of two different connections. */
export function filterProviderServices(
  rows: Array<Record<string, unknown>>,
  { connectionsByProvider, providerNodeIdByPrefix }: ServiceScope,
  allowedIds?: string[] | null
) {
  return rows.filter(({ type, subtype, owned_by, id, root }) => {
    if (
      typeof owned_by !== "string" ||
      typeof id !== "string" ||
      !type ||
      type === "chat" ||
      type === "llm"
    )
      return true;
    const kind =
      type !== "audio"
        ? type
        : subtype === "speech"
          ? "tts"
          : subtype === "transcription"
            ? "stt"
            : undefined;
    const credentials =
      kind === "tts" ? getSpeechProvider(owned_by)?.credentialProviderId : undefined;
    const owner = credentials || providerNodeIdByPrefix[owned_by] || owned_by;
    const accounts = connectionsByProvider.get(owner);
    // The base catalog also contains credential-free providers.
    if (!accounts?.length) return !allowedIds?.length;
    const bare = typeof root === "string" ? root : id.slice(id.indexOf("/") + 1);
    return accounts.some(
      ({ id: connectionId, providerSpecificData, qoderImageEligible }) =>
        (!allowedIds?.length || allowedIds.includes(connectionId)) &&
        (owner !== "qoder" || kind !== "image" || qoderImageEligible) &&
        isMediaServiceEnabled(
          providerSpecificData,
          isConnectionMediaKind(kind) ? kind : undefined
        ) &&
        !isModelExcludedByConnection(id, providerSpecificData) &&
        !isModelExcludedByConnection(bare, providerSpecificData)
    );
  });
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
