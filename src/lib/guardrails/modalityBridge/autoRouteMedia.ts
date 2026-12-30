/**
 * Who reads the audio and the video of a request to a built-in `auto` route. The route has its own
 * rules on accounts and cost, and its media follow them.
 */
import { isServedByBuiltInRoute } from "@/lib/combos/storedAutoCombo";

import type { AudioTranscriber } from "../audioBridgeHelpers";
import type { GuardrailContext } from "../base";
import type { VisionDescriber } from "../visionBridgeHelpers";
import type { VisionBridgeKeyScope } from "../visionBridgeKeyScope";

export interface AutoRouteMedia {
  /** The vision models and accounts to try on each frame, in order. */
  findDescribers: (preferredModel?: string) => Promise<VisionDescriber[]>;
  /** The transcription models and accounts to try, in order. */
  findTranscribers: (configuredModel: string) => Promise<AudioTranscriber[]>;
}

/** The route that serves `model`, asked for by its name or by an alias. */
async function findAutoRoute(model: string): Promise<string | null> {
  try {
    if (await isServedByBuiltInRoute(model)) return model;
    const { getModelInfo } = await import("@/sse/services/model");
    const target = await getModelInfo(model);
    const route = `${target.provider}/${target.model}`;
    return (await isServedByBuiltInRoute(route)) ? route : null;
  } catch {
    // A model that cannot be resolved is refused later, with its own message.
    return null;
  }
}

/** Null for a model that is not a built-in `auto` route. */
export async function resolveAutoRouteMedia(
  model: string,
  { apiKeyInfo }: Pick<GuardrailContext, "apiKeyInfo">,
  keyScope: VisionBridgeKeyScope | null
): Promise<AutoRouteMedia | null> {
  const route = await findAutoRoute(model);
  if (!route) return null;
  const caller = {
    key: apiKeyInfo,
    mayUseModel: keyScope?.hasUsableCredentials,
    byAlias: route !== model,
  };
  return {
    findDescribers: async (preferredModel) => {
      const { planAutoRouteImages } = await import("@/sse/handlers/chat/autoRouteImages");
      const query = { ...caller, preferredModel, alwaysDescribe: true };
      const plan = await planAutoRouteImages(route, query);
      return plan.reader === "bridge" ? plan.describers : [];
    },
    findTranscribers: async (configuredModel) => {
      const { planAutoRouteAudio } = await import("@/sse/handlers/chat/autoRouteAudio");
      return planAutoRouteAudio(route, { ...caller, configuredModel });
    },
  };
}
