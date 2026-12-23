/** The checks of an `emissary` combo that need its models or the database, run when it is saved. */
import { readEmissaryConfig } from "@omniroute/open-sse/services/combo/autoConfig.ts";
import { getTargetProvider } from "@omniroute/open-sse/services/combo/comboPredicates.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { EMISSARY_PROVIDER_ID } from "@omniroute/open-sse/services/emissary/schema.ts";
import {
  findUsageBlocks,
  targetKey,
  type UsageStep,
} from "@omniroute/open-sse/services/emissary/targets.ts";
import { describeUsageBlock } from "@omniroute/open-sse/services/emissary/usageCapability.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";

import { comboErrorResponse } from "@/lib/api/comboErrorResponse";
import {
  getComboModelProvider,
  getComboModelString,
  type ComboModelStep,
} from "@/lib/combos/steps";
import { getProviderConnectionById } from "@/lib/db/providers";

import { emissaryHost } from "./host";

const MODELS_FIELD = "config.emissary.models";

/**
 * A combo's model step as routing resolves it, saved or not. A step without a `providerId` gets the
 * one saving it would give it. `null` for a combo-ref or a saved wildcard step; an unsaved
 * `anthropic/*` is read as a model of that name.
 */
export function toUsageStep(step: unknown): UsageStep | null {
  const modelStr = getComboModelString(step);
  if (!modelStr) return null;
  const { connectionId, allowedConnectionIds } = step as Partial<ComboModelStep>;
  return {
    modelStr,
    provider: getTargetProvider(modelStr, getComboModelProvider(step)),
    connectionId: connectionId ?? null,
    allowedConnectionIds: allowedConnectionIds ?? undefined,
  };
}

export async function savedConnectionProvider(id: string): Promise<string | null> {
  const provider = (await getProviderConnectionById(id))?.provider;
  return typeof provider === "string" ? provider : null;
}

/** The first problem with the combo as it will be stored; `null` when there is none. */
export async function checkEmissaryCombo(
  combo: ComboLike,
  deps: {
    getConnections?: Parameters<typeof findUsageBlocks>[2];
    getConnectionProvider?: (id: string) => Promise<string | null>;
  } = {}
): Promise<{ field: string; message: string } | null> {
  // Without Chat models only a capability route serves, and an old config may still be there.
  if (combo.strategy !== "auto" || combo.models.length === 0) return null;
  const resolution = readEmissaryConfig(combo);
  if (!resolution) return null;
  if (resolution.valid !== true) {
    const message = "is missing or invalid; the emissary router strategy needs it";
    return { field: "config.emissary", message };
  }
  const { connectionId, models } = resolution.config;

  const steps = combo.models.flatMap((step) => toUsageStep(step) ?? []);
  const stepKeys = new Set(steps.map((step) => targetKey(step.modelStr)));
  const labels = new Map<string, string>();
  for (const { label, targets } of models) {
    for (const target of targets) {
      const key = targetKey(target);
      if (!stepKeys.has(key)) {
        return { field: MODELS_FIELD, message: `${target} is not one of this combo's models` };
      }
      const owner = labels.get(key) ?? label;
      if (owner !== label) {
        return { field: MODELS_FIELD, message: `${target} is already mapped to "${owner}"` };
      }
      labels.set(key, label);
    }
  }

  const mapped = steps.filter((step) => labels.has(targetKey(step.modelStr)));
  const [blocked] = await findUsageBlocks(mapped, emissaryHost, deps.getConnections);
  if (blocked) {
    const message = `${blocked.modelStr}: ${describeUsageBlock(blocked.reason)}`;
    return { field: MODELS_FIELD, message };
  }

  const getConnectionProvider = deps.getConnectionProvider ?? savedConnectionProvider;
  if (connectionId && (await getConnectionProvider(connectionId)) !== EMISSARY_PROVIDER_ID) {
    const field = "config.emissary.connectionId";
    return { field, message: "must be a saved Emissary connection" };
  }
  return null;
}

/** The 400 of a combo route for a combo that fails `checkEmissaryCombo`. */
export async function emissarySaveError(
  combo: ComboLike,
  request: Request
): Promise<Response | null> {
  const problem = await checkEmissaryCombo(combo);
  if (!problem) return null;
  const details = {
    firstField: problem.field,
    firstMessage: sanitizeErrorMessage(problem.message),
  };
  return comboErrorResponse("COMBO_002", 400, details, request);
}
