/**
 * Who transcribes the audio of a request to a built-in `auto` route. The transcription models take
 * the place of the chat models of the route, so the same rules choose among them.
 */
import type { PoolModels } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import {
  listTranscriptionModels,
  type AudioTranscriber,
} from "@/lib/guardrails/audioBridgeHelpers";
import { getCombos } from "@/lib/db/combos";
import * as log from "../../utils/logger";
import { buildAutoRoute, resolveAutoRoutingState } from "../autoRouting";
import {
  assignReaders,
  costTierOf,
  modelsWithoutExtraCost,
  routeModelName,
  type AutoRouteCaller,
  type RouteModel,
} from "./autoRouteImages";

export type AutoRouteAudioQuery = AutoRouteCaller & {
  /** The transcription model in the settings. With one, no other model transcribes. */
  configuredModel?: string;
};

function groupByProvider(models: string[]): PoolModels["byProvider"] {
  const groups = new Map<string, string[]>();
  for (const model of models) {
    const slash = model.indexOf("/");
    if (slash < 1) continue;
    const provider = model.slice(0, slash);
    groups.set(provider, [...(groups.get(provider) ?? []), model.slice(slash + 1)]);
  }
  return groups;
}

/** The model in the settings. Named without a provider, it is any provider's model of that name. */
function listConfiguredModels(configured: string): string[] {
  if (configured.includes("/")) return [routeModelName(configured)];
  return listTranscriptionModels().filter(
    (model) => model.slice(model.indexOf("/") + 1) === configured
  );
}

/** The transcription endpoint runs a combo in place of the model that has its name. */
async function withoutComboNames(models: RouteModel[]): Promise<RouteModel[]> {
  const comboNames = new Set((await getCombos()).map(({ name }) => name));
  return models.filter(({ model }) => !comboNames.has(model));
}

/** The order of the catalog. A route with a cost tier starts with what adds no cost. */
async function orderTranscribers(
  models: RouteModel[],
  catalog: string[],
  hasCostTier: boolean
): Promise<RouteModel[]> {
  const noExtraCost = hasCostTier ? await modelsWithoutExtraCost(models) : new Set<RouteModel>();
  const placeOf = (entry: RouteModel) =>
    catalog.indexOf(entry.model) + (noExtraCost.has(entry) ? 0 : catalog.length);
  return [...models].sort((a, b) => placeOf(a) - placeOf(b));
}

/**
 * The models and accounts to try, in order: one model of each provider. Empty when nobody may
 * transcribe, and when the route is refused or could not be built.
 */
export async function planAutoRouteAudio(
  model: string,
  query: AutoRouteAudioQuery = {}
): Promise<AudioTranscriber[]> {
  try {
    const state = await resolveAutoRoutingState(model, { ignoreSwitch: query.byAlias });
    if (state.response || !state.recognizedBuiltInAuto) return [];

    const configured = query.configuredModel?.trim();
    const catalog =
      configured && configured !== "auto"
        ? listConfiguredModels(configured)
        : listTranscriptionModels();
    const tier = costTierOf(state);
    const { models } = await buildAutoRoute(
      { ...state, variant: undefined, spec: tier && { tier } },
      query.key,
      {
        models: {
          byProvider: groupByProvider(catalog),
          endpoint: "audio-transcriptions",
          serviceKind: "stt",
        },
      }
    );
    const ordered = await orderTranscribers(
      await withoutComboNames(models),
      catalog,
      tier !== undefined
    );
    return await assignReaders(
      ordered,
      query,
      ({ providerId }, readers) =>
        !readers.some((reader) => reader.model.startsWith(`${providerId}/`))
    );
  } catch (err) {
    log.warn("AUTO", `Could not check who transcribes the audio of '${model}'`, { err });
    return [];
  }
}
