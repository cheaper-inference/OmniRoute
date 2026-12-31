import { getSpeechProviderForConnection } from "@omniroute/open-sse/config/audioRegistry.ts";
import { MEDIA_KIND_REGISTRIES } from "@omniroute/open-sse/config/mediaServiceKinds.ts";
import { getModerationProvider } from "@omniroute/open-sse/config/moderationRegistry.ts";
import { getModelsByProviderId } from "@omniroute/open-sse/config/providerModels.ts";
import { getRerankProvider } from "@omniroute/open-sse/config/rerankRegistry.ts";
import {
  declaresOnlyNonChatEndpoints,
  isChatSelectableModel,
} from "@omniroute/open-sse/services/modelEndpointPolicy.ts";
import { hasUnsafeModelIdSyntax } from "@omniroute/open-sse/utils/modelIdSafety.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { getProviderById } from "@/shared/constants/providers";
import { isConnectionMediaKind, isMediaServiceEnabled } from "@/shared/constants/serviceKinds";
import { matchesModelCatalogQuery } from "@/shared/utils/modelCatalogSearch";
import { sortModelsFreeFirst } from "@/shared/utils/freeModels";
import { isModelFreeForProviderPage } from "./[id]/providerModelFreeFilter";
import type { ProviderModel } from "./hooks/useProviderModels";
import type { CatalogModelRow } from "../models/modelCatalogUtils";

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
export type ManagedService = ProviderModel & { management?: CatalogModelRow };
export type ServiceRow = {
  management?: CatalogModelRow;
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
 * loading or after a service is hidden. The management catalog supplies
 * hidden rows only for the operator's visibility controls. */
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

// Media-only providers can have legacy chat entries for display. On LLM
// providers, the image registry can also declare chat support for models
// missing from the static chat list (OpenRouter lists only `auto`).
function sharedChatIds(provider: string) {
  const ids = new Set<string>();
  const { image, stt } = MEDIA_KIND_REGISTRIES;
  if (
    (!image[provider] && !stt[provider]) ||
    !getProviderById(provider)?.serviceKinds?.includes("llm")
  )
    return ids;
  const chat = new Set(getModelsByProviderId(provider).map((model) => model.id));
  for (const { id, chatCapable } of image[provider]?.models ?? []) {
    if (chatCapable === true || chat.has(id)) ids.add(id);
  }
  for (const { id } of stt[provider]?.models ?? []) {
    if (chat.has(id)) ids.add(id);
  }
  return ids;
}

function catalogEntry(
  model: ProviderModel,
  owners: Set<string>,
  provider: string,
  display: string,
  speechId?: string
) {
  const { owned_by: owner, id } = model;
  if (!owner || !id || hasUnsafeModelIdSyntax(id)) return;
  const kind = serviceKind(model);
  if (!owners.has(owner) && !(kind === "tts" && owner === speechId)) return;
  const web = kind === "webSearch" || kind === "webFetch";
  if (web) return { kind, value: id, web };
  const prefix =
    owner === provider && display !== provider && provider.startsWith("openai-compatible-")
      ? display
      : owner;
  const value = model.qualifiedId?.endsWith(`/${id}`) ? model.qualifiedId : `${prefix}/${id}`;
  if (!hasUnsafeModelIdSyntax(value)) return { kind, value, web };
}

function visibleOnConnection(
  active: ServiceConnection[],
  id: string,
  value: string,
  kind?: CatalogKind
) {
  const service = isConnectionMediaKind(kind) ? kind : undefined;
  return active.some(
    ({ providerSpecificData }) =>
      isMediaServiceEnabled(providerSpecificData, service) &&
      !isModelExcludedByConnection(value, providerSpecificData) &&
      !isModelExcludedByConnection(id, providerSpecificData)
  );
}

function isChatType(type?: string) {
  return type === "chat" || type === "llm";
}

function hasDualEndpoints(endpoints?: string[]) {
  const chat = (endpoint: string) => endpoint === "chat" || endpoint === "responses";
  return endpoints?.some(chat) && endpoints.some((endpoint) => !chat(endpoint));
}

function modelEndpoints(model?: Model) {
  return model?.supportedEndpoints ?? model?.supported_endpoints;
}

// A service row must declare its own chat support. Another row with the
// same ID can be a separate operation, or a chat-only view of a dual model.
function isServiceOnly(model: Model) {
  const service = serviceKind(model) || (model.modelType && !isChatType(model.modelType));
  return service && !hasDualEndpoints(modelEndpoints(model));
}

function createChatFilter(
  provider: string,
  owners: Set<string>,
  serviceIds: Set<string>,
  localModels: Model[]
) {
  const shared = sharedChatIds(provider);
  const local = new Map(
    localModels
      .filter(
        (m) =>
          m?.id &&
          (m.supportedEndpoints?.length || m.supported_endpoints?.length || m.type || m.modelType)
      )
      .map((m) => [m.id, m])
  );
  return (model: Model): boolean => {
    const metadata = local.get(model.id);
    if (isServiceOnly(model) || (metadata && isServiceOnly(metadata))) return false;
    const localEndpoints = modelEndpoints(metadata);
    if (declaresOnlyNonChatEndpoints(localEndpoints)) return false;
    const endpoints = modelEndpoints(model) ?? localEndpoints;
    if (!isChatSelectableModel(provider, { id: model.id, supportedEndpoints: endpoints }))
      return false;
    if (hasDualEndpoints(endpoints)) return true;
    const slash = model.id.indexOf("/");
    const id =
      slash > 0 && owners.has(model.id.slice(0, slash)) ? model.id.slice(slash + 1) : model.id;
    return !serviceIds.has(id) || shared.has(id) || isChatType(model.type);
  };
}

function activeConnections(
  provider: string,
  owners: Set<string>,
  connections: ServiceConnection[]
) {
  // /api/providers omits environment credentials. With no saved accounts, apply
  // an empty local policy only to rows returned by the scoped service catalog.
  if (!connections.length) return [{ provider }];
  return connections.filter((c) => c.isActive !== false && c.provider && owners.has(c.provider));
}

// Some providers advertise one image row with both image and chat endpoints.
// Keep it as a candidate in both pickers; the chat filter checks provider policy.
function chatCandidate(model: ManagedService, kind?: CatalogKind) {
  if (model.management?.hidden) return false;
  return kind ? hasDualEndpoints(model.supported_endpoints) : !model.type || isChatType(model.type);
}

export function buildServiceCatalog(
  provider: string,
  alias: string,
  display: string,
  connections: ServiceConnection[],
  catalog: ManagedService[],
  strictFree: boolean,
  localModels: Model[] = []
) {
  const owners = new Set([provider, alias, display]);
  const active = activeConnections(provider, owners, connections);
  const speech = getSpeechProviderForConnection(provider);
  const serviceIds = registeredServiceIds(provider);
  const rows: ServiceRow[] = [];
  const chat: ProviderModel[] = [];
  const seen = new Set<string>();
  for (const model of catalog) {
    const entry = catalogEntry(model, owners, provider, display, speech?.id);
    if (!entry) continue;
    const { kind, web, value } = entry;
    const { id } = model;
    if (kind && !web) serviceIds.add(id);
    const visible = visibleOnConnection(active, id, value, kind);
    // A local image opt-out can precede the next catalog refresh. Chat still
    // needs an active connection allowing both the bare and qualified IDs.
    if (
      chatCandidate(model, kind) &&
      (visible || (kind === "image" && visibleOnConnection(active, id, value)))
    )
      chat.push(model);
    if (!kind || !visible) continue;
    const key = `${kind}:${id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({
      management: model.management,
      id,
      kind,
      value,
      name: model.name,
      isFree: isModelFreeForProviderPage(provider, model, strictFree),
    });
  }
  const isChat = createChatFilter(provider, owners, serviceIds, localModels);
  const activeCount = rows.filter((row) => !row.management?.hidden).length;
  return { provider, rows, activeCount, chat: chat.filter(isChat), isChat };
}
export type ServiceVisibility = {
  visibilityBusy: boolean;
  applyVisibility: (rows: CatalogModelRow[], hidden: boolean) => Promise<void>;
};
export type ServiceCatalog = ReturnType<typeof buildServiceCatalog> & {
  controls?: ServiceVisibility;
};

export function filterServices(
  services: ServiceCatalog | undefined,
  query: string,
  visibility: string,
  free: string,
  freeFirst: boolean
) {
  if (!services) return [];
  const rows = services.rows.filter(
    (row) =>
      (visibility === "all" || (visibility === "hidden") === Boolean(row.management?.hidden)) &&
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
