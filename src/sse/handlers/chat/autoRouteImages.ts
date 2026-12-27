/**
 * Who takes the images of a request to a built-in `auto` route. Only the models and accounts its
 * text requests could use are candidates: the ones that read images for the route, and the ones
 * that may describe them when the route itself reads only text.
 */
import { isVisionCategoryAutoRoute } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import type { AutoTier } from "@omniroute/open-sse/services/autoCombo/suffixComposition.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import type { VisionDescriber } from "@/lib/guardrails/visionBridgeHelpers";
import { getProviderNodeIdByPrefixSync } from "@/lib/db/providers/nodePrefix";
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

const MAX_DESCRIBE_ATTEMPTS = 3;

/** Tiers that say who may be paid. The others only order the models of a route. */
const COST_TIERS = new Set<AutoTier | undefined>([
  "cheap",
  "floor",
  "free",
  "subscription",
  "thrifty",
]);

export type AutoRouteImagesQuery = {
  key?: RouteKey | null;
  /** False for a model the API key may not use. */
  mayUseModel?: (model: string) => Promise<boolean | null>;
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

type RouteModel = VirtualAutoCombo["models"][number];
type ImageReader = { model: string; accounts: Array<string | null> };

/** The name a setting gives a model, as the routes write it. */
function routeModelName(model: string): string {
  const slash = model.indexOf("/");
  if (slash < 1) return model;
  const prefix = model.slice(0, slash);
  return `${getProviderNodeIdByPrefixSync(prefix) ?? resolveProviderId(prefix)}${model.slice(slash)}`;
}

/** The models that read images and that the key may use, each with the accounts it may use. */
async function findImageReaders(
  models: RouteModel[],
  { key, mayUseModel }: AutoRouteImagesQuery,
  limit: number
): Promise<ImageReader[]> {
  const keyAccounts = key ? await resolveKeyAccounts(key) : null;
  const readers: ImageReader[] = [];
  for (const { model, providerId, connectionId, allowedConnectionIds } of models) {
    const accounts = (allowedConnectionIds ?? [connectionId]).filter(
      (id) => !keyAccounts || (id !== null && keyAccounts.includes(id))
    );
    if (accounts.length === 0 || !supportsNativeVision(providerId, model)) continue;
    if ((await mayUseModel?.(model)) === false) continue;
    readers.push({ model, accounts });
    if (readers.length === limit) break;
  }
  return readers;
}

function costTierOf({ variant, spec }: AutoRoutingState): AutoTier | undefined {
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
function spreadAttempts(readers: ImageReader[]): VisionDescriber[] {
  const attempts = new Map<string, VisionDescriber>();
  for (let i = 0; readers.length > 0 && i < MAX_DESCRIBE_ATTEMPTS; i++) {
    const { model, accounts } = readers[i % readers.length];
    const connectionId = accounts[i % accounts.length];
    if (connectionId === null) continue;
    attempts.set(`${model} ${connectionId}`, { model, connectionId });
  }
  return [...attempts.values()];
}

async function findDescribers(
  state: AutoRoutingState,
  query: AutoRouteImagesQuery
): Promise<VisionDescriber[]> {
  const { models } = await buildAutoRoute(withVisionModels(state), query.key);
  const preferred = query.preferredModel ? routeModelName(query.preferredModel) : null;
  const rank = ({ model, weight }: RouteModel) => (model === preferred ? Infinity : weight);
  const ordered = [...models].sort((a, b) => (rank(a) === rank(b) ? 0 : rank(b) - rank(a)));
  return spreadAttempts(await findImageReaders(ordered, query, MAX_DESCRIBE_ATTEMPTS));
}

export async function planAutoRouteImages(
  model: string,
  query: AutoRouteImagesQuery = {}
): Promise<AutoRouteImages> {
  try {
    const state = await resolveAutoRoutingState(model);
    if (state.response || !state.recognizedBuiltInAuto) return { reader: "unknown" };
    if (!query.alwaysDescribe) {
      if (isVisionCategoryAutoRoute(state.model)) return { reader: "route" };
      const { models } = await buildAutoRoute(state, query.key);
      if (models.length === 0) return { reader: "unknown" };
      if ((await findImageReaders(models, query, 1)).length > 0) return { reader: "route" };
    }
    return { reader: "bridge", describers: await findDescribers(state, query) };
  } catch (err) {
    log.warn("AUTO", `Could not check who reads the images of '${model}'`, { err });
    return { reader: "unknown" };
  }
}
