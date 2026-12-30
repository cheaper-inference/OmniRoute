import { getSpeechProviderForConnection } from "@omniroute/open-sse/config/audioRegistry.ts";
import { MEDIA_KIND_REGISTRIES } from "@omniroute/open-sse/config/mediaServiceKinds.ts";
import { getModerationProvider } from "@omniroute/open-sse/config/moderationRegistry.ts";
import { getModelsByProviderId } from "@omniroute/open-sse/config/providerModels.ts";
import { getRerankProvider } from "@omniroute/open-sse/config/rerankRegistry.ts";
import { isChatSelectableModel } from "@omniroute/open-sse/services/modelEndpointPolicy.ts";
import { hasUnsafeModelIdSyntax } from "@omniroute/open-sse/utils/modelIdSafety.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { getProviderById } from "@/shared/constants/providers";
import { isNoAuthProviderKey } from "@/shared/utils/noAuthProviders";
import { isConnectionMediaKind, isMediaServiceEnabled } from "@/shared/constants/serviceKinds";
import { matchesModelCatalogQuery } from "@/shared/utils/modelCatalogSearch";
import { sortModelsFreeFirst } from "@/shared/utils/freeModels";
import { isModelFreeForProviderPage } from "./[id]/providerModelFreeFilter";
import type { ProviderModel } from "./hooks/useProviderModels";

export const serviceKinds = [
  "image",
  "video",
  "tts",
  "stt",
  "audio",
  "music",
  "embedding",
  "rerank",
  "ocr",
  "moderation",
  "decisions",
  "webSearch",
  "webFetch",
] as const;
export type CatalogKind = (typeof serviceKinds)[number];
export type ServiceConnection = {
  provider?: string;
  isActive?: boolean;
  providerSpecificData?: unknown;
};
type Model = ProviderModel & { supportedEndpoints?: string[]; modelType?: string };
export type ServiceRow = {
  kind: CatalogKind;
  id: string;
  value: string;
  name?: string;
  isFree: boolean;
};

export function serviceKind(model: ProviderModel): CatalogKind | undefined {
  if (model.type === "audio") {
    if (model.subtype === "speech") return "tts";
    if (model.subtype === "transcription") return "stt";
  }
  return serviceKinds.find((kind) => kind === model.type);
}

/** Use registries only to keep imported service IDs out of chat, even during
 * loading or after a service is hidden. Only the scoped gateway response can
 * add a model to the displayed service groups. */
function registeredServiceIds(provider: string) {
  const ids = new Set<string>();
  for (const entry of [
    ...Object.values(MEDIA_KIND_REGISTRIES).map((registry) => registry[provider]),
    getSpeechProviderForConnection(provider),
    getModerationProvider(provider),
    getRerankProvider(provider),
  ]) {
    for (const model of entry?.models ?? []) {
      const { id } = model;
      ids.add(id.startsWith(`${provider}/`) ? id.slice(provider.length + 1) : id);
      if ("catalogId" in model && typeof model.catalogId === "string") ids.add(model.catalogId);
    }
  }
  // Haiper's legacy listing uses gen2-image for the image endpoint's gen2.
  if (provider === "haiper") ids.add("gen2-image");
  return ids;
}

// Some chat models also run image tools or transcribe audio. Require a real
// chat registry entry on an LLM provider: media-only providers have legacy
// display entries there too, and speech engines can appear under a chat key.
function sharedChatIds(provider: string) {
  const ids = new Set<string>();
  const { image, stt } = MEDIA_KIND_REGISTRIES;
  if (
    (!image[provider] && !stt[provider]) ||
    !getProviderById(provider)?.serviceKinds?.includes("llm")
  )
    return ids;
  const chat = new Set(getModelsByProviderId(provider).map((model) => model.id));
  for (const entry of [image[provider], stt[provider]]) {
    for (const { id } of entry?.models ?? []) {
      if (chat.has(id)) ids.add(id);
    }
  }
  return ids;
}

export function buildServiceCatalog(
  provider: string,
  alias: string,
  display: string,
  connections: ServiceConnection[],
  catalog: ProviderModel[],
  strictFree: boolean,
  localModels: Model[] = []
) {
  const owners = new Set([provider, alias, display]);
  const active = connections.filter(
    (c) => c.isActive !== false && c.provider && owners.has(c.provider)
  );
  if (!connections.length && isNoAuthProviderKey(provider)) active.push({ provider });
  const local = new Map(
    localModels
      .filter(
        (m) =>
          m?.id &&
          (m.supportedEndpoints?.length || m.supported_endpoints?.length || m.type || m.modelType)
      )
      .map((m) => [m.id, m])
  );
  const speech = getSpeechProviderForConnection(provider);
  const serviceIds = registeredServiceIds(provider);
  const shared = sharedChatIds(provider);
  const rows: ServiceRow[] = [];
  const chat: ProviderModel[] = [];
  const seen = new Set<string>();
  for (const model of catalog) {
    const { owned_by: owner, id } = model;
    if (!owner || !id || hasUnsafeModelIdSyntax(id)) continue;
    const kind = serviceKind(model);
    if (!owners.has(owner) && !(kind === "tts" && owner === speech?.id)) continue;
    const prefix =
      owner === provider && display !== provider && provider.startsWith("openai-compatible-")
        ? display
        : owner;
    const web = kind === "webSearch" || kind === "webFetch";
    const value = web
      ? id
      : model.qualifiedId?.endsWith(`/${id}`)
        ? model.qualifiedId
        : `${prefix}/${id}`;
    if (hasUnsafeModelIdSyntax(value)) continue;
    if (kind && !web) serviceIds.add(id);
    if (
      !active.some(
        (c) =>
          isMediaServiceEnabled(
            c.providerSpecificData,
            isConnectionMediaKind(kind) ? kind : undefined
          ) &&
          !isModelExcludedByConnection(value, c.providerSpecificData) &&
          !isModelExcludedByConnection(id, c.providerSpecificData)
      )
    )
      continue;
    if (!kind) {
      if (!model.type || model.type === "chat" || model.type === "llm") chat.push(model);
      continue;
    }
    // Some providers advertise one image row with both image and chat endpoints.
    // Keep the same ID in each picker. The chat filter below checks provider policy.
    if (model.supported_endpoints?.length) chat.push(model);
    const key = `${kind}:${id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({
      id,
      kind,
      value,
      name: model.name,
      isFree: isModelFreeForProviderPage(provider, model, strictFree),
    });
  }
  const isChat = (model: Model): boolean => {
    const metadata = local.get(model.id);
    const endpoints =
      model.supportedEndpoints ??
      model.supported_endpoints ??
      metadata?.supportedEndpoints ??
      metadata?.supported_endpoints;
    const modelType = model.modelType ?? metadata?.modelType;
    if (!isChatSelectableModel(provider, { id: model.id, supportedEndpoints: endpoints }))
      return false;
    const dual = Boolean(
      endpoints?.some((e) => e === "chat" || e === "responses") &&
      endpoints.some((e) => e !== "chat" && e !== "responses")
    );
    if (dual) return true;
    if (
      serviceKind(model) ||
      (metadata && serviceKind(metadata)) ||
      (modelType && modelType !== "chat" && modelType !== "llm")
    )
      return false;
    const slash = model.id.indexOf("/");
    const id =
      slash > 0 && owners.has(model.id.slice(0, slash)) ? model.id.slice(slash + 1) : model.id;
    return !serviceIds.has(id) || shared.has(id) || model.type === "chat" || model.type === "llm";
  };
  return { provider, rows, chat: chat.filter(isChat), isChat };
}
export type ServiceCatalog = ReturnType<typeof buildServiceCatalog>;

export function filterServices(
  services: ServiceCatalog | undefined,
  query: string,
  visibility: string,
  free: string,
  freeFirst: boolean
) {
  if (!services || visibility === "hidden") return [];
  const rows = services.rows.filter(
    (row) =>
      (free === "all" || (free === "free") === row.isFree) &&
      matchesModelCatalogQuery(query, {
        modelId: row.value,
        modelName: row.name,
        alias: row.kind,
        source: "system",
      })
  );
  return freeFirst
    ? sortModelsFreeFirst(rows, { isFree: (row) => row.isFree, key: (row) => row.value })
    : rows;
}
