/**
 * Who takes the images of a request to a built-in `auto` route. Only the models and accounts its
 * text requests could use are candidates: the ones that read images for the route, and the ones
 * that may describe them when the route itself reads only text.
 */
import { isVisionCategoryAutoRoute } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import type { AutoTier } from "@omniroute/open-sse/services/autoCombo/suffixComposition.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import {
  assignRung,
  rungIndex,
} from "@omniroute/open-sse/services/autoCombo/subscriptionLadder.ts";
import { classifyTier } from "@omniroute/open-sse/services/tierResolver.ts";
import { preferredPlace } from "@/lib/guardrails/visionBridgeDescribers";
import type { VisionDescriber } from "@/lib/guardrails/visionBridgeHelpers";
import { getProviderNodeIdByPrefixSync } from "@/lib/db/providers/nodePrefix";
import { getCachedProviderConnections } from "@/lib/db/readCache";
import { supportsNativeVision } from "@/lib/providerModels/nativeVision";
import { resolveProviderId } from "@/shared/constants/providers";
import * as log from "../../utils/logger";
import {
  buildAutoRoute,
  resolveAutoRoutingState,
  resolveKeyAccounts,
  type AutoRoutingState,
  type RouteKey,
} from "../autoRouting";

const MAX_READ_ATTEMPTS = 3;

/** Tiers that say who may be paid. The others only order the models of a route. */
const COST_TIERS = new Set<AutoTier | undefined>([
  "cheap",
  "floor",
  "free",
  "subscription",
  "thrifty",
]);

/** Who asks for a route, and how. */
export type AutoRouteCaller = {
  key?: RouteKey | null;
  /** False for a model the API key may not use. */
  mayUseModel?: (model: string) => Promise<boolean | null>;
  /** An alias of the route is also served while auto routing is switched off. */
  byAlias?: boolean;
};

export type AutoRouteImagesQuery = AutoRouteCaller & {
  /** The vision model in the settings: it goes first when the route may use it. */
  preferredModel?: string;
  /** Describe the images even when the route has a model that reads them. */
  alwaysDescribe?: boolean;
};

export type AutoRouteImages =
  /** The request goes on as it came: the route is refused, empty, or could not be built. */
  | { reader: "unknown" }
  /** A model of the route reads the images. */
  | { reader: "route" }
  /** Who may describe the images, in the order to try. Empty when nobody may. */
  | { reader: "bridge"; describers: VisionDescriber[] };

/** Who may take the images the vision bridge left in a request. */
export type ImageRouting = {
  /** Only the models that read images. */
  requireNativeVision: boolean;
  /** An `auto` route answers with the vision models of `withVisionModels`, not with its own. */
  useVisionModels: boolean;
};

/**
 * An internal call that names an account, to describe an image or to test a model in the
 * dashboard. That account answers or the call fails: the caller decides who tries next. Pins sent
 * by a client keep their own rules.
 */
export function describeCallLimits(isInternalCall: boolean, connectionId: string | null) {
  if (!isInternalCall || !connectionId) return null;
  return {
    allowedConnectionIds: [connectionId],
    /** Neither the emergency model nor a wait for the account to come back. */
    emergencyFallbackTried: true,
  };
}

export function readImageRouting(
  results: Array<{ guardrail: string; meta?: Record<string, unknown> | null }>
): ImageRouting {
  const meta = results.find(({ guardrail }) => guardrail === "vision-bridge")?.meta;
  return {
    requireNativeVision: meta?.requireNativeVision === true,
    useVisionModels: meta?.useVisionModels === true,
  };
}

export type RouteModel = VirtualAutoCombo["models"][number];
type MediaReader = { model: string; accounts: Array<string | null> };

/** The name a setting gives a model, as the routes write it. */
export function routeModelName(model: string): string {
  const slash = model.indexOf("/");
  if (slash < 1) return model;
  const prefix = model.slice(0, slash);
  return `${getProviderNodeIdByPrefixSync(prefix) ?? resolveProviderId(prefix)}${model.slice(slash)}`;
}

/** The models that read the media and that the key may use, each with the accounts it may use. */
async function findReaders(
  models: RouteModel[],
  { key, mayUseModel }: AutoRouteCaller,
  limit: number,
  canRead: (model: RouteModel, readers: MediaReader[]) => boolean
): Promise<MediaReader[]> {
  const keyAccounts = key ? await resolveKeyAccounts(key) : null;
  const readers: MediaReader[] = [];
  for (const entry of models) {
    const { model, connectionId, allowedConnectionIds } = entry;
    const accounts = (allowedConnectionIds ?? [connectionId]).filter(
      (id) => !keyAccounts || (id !== null && keyAccounts.includes(id))
    );
    if (accounts.length === 0 || !canRead(entry, readers)) continue;
    if ((await mayUseModel?.(model)) === false) continue;
    readers.push({ model, accounts });
    if (readers.length === limit) break;
  }
  return readers;
}

const readsImages = ({ providerId, model }: RouteModel) => supportsNativeVision(providerId, model);

export function costTierOf({ variant, spec }: AutoRoutingState): AutoTier | undefined {
  const tier = variant === "cheap" ? "cheap" : spec?.tier;
  return COST_TIERS.has(tier) ? tier : undefined;
}

/**
 * The same route with the vision models of every provider in place of its own. It keeps its name,
 * and with it the accounts and the permissions the key has there, and what it may cost.
 */
export function withVisionModels(state: AutoRoutingState): AutoRoutingState {
  if (!state.recognizedBuiltInAuto) return state;
  const spec = { category: "vision", tier: costTierOf(state) ?? "fast" } as const;
  return { ...state, variant: undefined, spec };
}

/** Spreads the attempts over the models and the accounts, so one failure does not repeat itself. */
function spreadAttempts(readers: MediaReader[]): Array<Required<VisionDescriber>> {
  const attempts = new Map<string, Required<VisionDescriber>>();
  for (let i = 0; readers.length > 0 && i < MAX_READ_ATTEMPTS; i++) {
    const { model, accounts } = readers[i % readers.length];
    const connectionId = accounts[i % accounts.length];
    if (connectionId === null) continue;
    attempts.set(`${model} ${connectionId}`, { model, connectionId });
  }
  return [...attempts.values()];
}

/** Who reads the media, in the order to try: `canRead` sees the readers already chosen. */
export async function assignReaders(
  models: RouteModel[],
  caller: AutoRouteCaller,
  canRead: (model: RouteModel, readers: MediaReader[]) => boolean
): Promise<Array<Required<VisionDescriber>>> {
  return spreadAttempts(await findReaders(models, caller, MAX_READ_ATTEMPTS, canRead));
}

const LAST_FREE_RUNG = rungIndex("free");

/** The models that add no cost: the free ones, and those of a plan the operator already pays. */
export async function modelsWithoutExtraCost(models: RouteModel[]): Promise<Set<RouteModel>> {
  const accounts = await getCachedProviderConnections({ isActive: true });
  const authTypes = new Map(accounts.map(({ id, authType }) => [String(id), authType as string]));
  const resolveEconomicTier = (provider: string, model: string) =>
    classifyTier(provider, model).tier;
  return new Set(
    models.filter(({ providerId: provider, connectionId, allowedConnectionIds, model }) => {
      const candidate = { provider, model: model.slice(model.indexOf("/") + 1) };
      return (allowedConnectionIds ?? [connectionId]).every((account) => {
        const connection = { provider, connectionId: account, authType: authTypes.get(account) };
        return (
          rungIndex(assignRung(candidate, connection, { resolveEconomicTier })) <= LAST_FREE_RUNG
        );
      });
    })
  );
}

/**
 * The model in the settings goes first, then the listed describers, then the other providers, and
 * last the dearer models of a listed provider. The weight of the route settles the rest: it tells a
 * free model from a paid one and stops there, so a flagship weighs as much as a cheap model. A
 * route with a cost tier starts with what adds no cost.
 */
async function orderDescribers(
  models: RouteModel[],
  configured: string | null,
  hasCostTier: boolean
): Promise<RouteModel[]> {
  const noExtraCost = hasCostTier ? await modelsWithoutExtraCost(models) : new Set<RouteModel>();
  const isListed = ({ model }: RouteModel) => preferredPlace(model) >= 0;
  const listedProviders = new Set(models.filter(isListed).map(({ providerId }) => providerId));
  const groupOf = (entry: RouteModel): number => {
    if (entry.model === configured) return 0;
    if (noExtraCost.has(entry)) return 1;
    if (isListed(entry)) return 2;
    return listedProviders.has(entry.providerId) ? 4 : 3;
  };
  const placeOf = (entry: RouteModel) => (groupOf(entry) === 2 ? preferredPlace(entry.model) : 0);
  return [...models].sort(
    (a, b) => groupOf(a) - groupOf(b) || placeOf(a) - placeOf(b) || b.weight - a.weight
  );
}

async function findDescribers(
  state: AutoRoutingState,
  query: AutoRouteImagesQuery
): Promise<VisionDescriber[]> {
  const { models } = await buildAutoRoute(withVisionModels(state), query.key);
  const configured = query.preferredModel ? routeModelName(query.preferredModel) : null;
  const ordered = await orderDescribers(models, configured, costTierOf(state) !== undefined);
  return assignReaders(ordered, query, readsImages);
}

export async function planAutoRouteImages(
  model: string,
  query: AutoRouteImagesQuery = {}
): Promise<AutoRouteImages> {
  try {
    const state = await resolveAutoRoutingState(model, { ignoreSwitch: query.byAlias });
    if (state.response || !state.recognizedBuiltInAuto) return { reader: "unknown" };
    if (!query.alwaysDescribe) {
      if (isVisionCategoryAutoRoute(state.model)) return { reader: "route" };
      const { models } = await buildAutoRoute(state, query.key);
      if (models.length === 0) return { reader: "unknown" };
      const readers = await findReaders(models, query, 1, readsImages);
      if (readers.length > 0) return { reader: "route" };
    }
    return { reader: "bridge", describers: await findDescribers(state, query) };
  } catch (err) {
    log.warn("AUTO", `Could not check who reads the images of '${model}'`, { err });
    return { reader: "unknown" };
  }
}
