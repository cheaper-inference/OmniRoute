import { peekCodexClientVersion } from "@omniroute/open-sse/config/codexClient.ts";
import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import {
  codexAccountEligibility,
  type CodexOffer,
} from "@/shared/services/codexAccountEligibility";

type Account = Parameters<typeof codexAccountEligibility>[1];

// Explicit model eligibility never grants permission to send a media operation.
export function mediaModelEligibility(
  id: string,
  catalog: readonly CodexOffer[] | undefined,
  connection: Account,
  version = peekCodexClientVersion()
) {
  const offer = catalog?.find((row) => row.id === id);
  if (offer?.discoverySource || /^gpt-6\.3-astra(?:$|-|\s*\()/.test(id))
    return codexAccountEligibility(offer, connection, version);
  // Older catalogs predate discovery provenance. Preserve explicit 6.2 model selection.
  if (isModelExcludedByConnection(id, connection.providerSpecificData)) return "model-excluded";
  const known = catalog?.length
    ? offer && offer.supportedInApi !== false
    : getProviderModels("codex").some((row) => row.id === id);
  return known ? "available" : "missing-model";
}

export function allowsMediaModel(...args: Parameters<typeof mediaModelEligibility>) {
  return mediaModelEligibility(...args) === "available";
}
