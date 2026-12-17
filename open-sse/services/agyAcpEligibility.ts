import { agyEffortBase, isUserCallableAgyModelId } from "../config/agyModels.ts";
import { resolveAgyAcpTier } from "./agyAcpTier.ts";

/** The CLI's own offers take precedence over a tier label, including bundled trials. */
export function canServeAgyAcpModel(
  requested: string,
  settings: unknown,
  offers?: ReadonlySet<string>
): boolean {
  const raw = requested
    .trim()
    .replace(/^agy-acp\//i, "")
    .replace(/\[1m\]$/i, "");
  const id = raw.toLowerCase();
  if (offers?.size) {
    if (offers.has(raw)) return true;
    if (!isUserCallableAgyModelId(id)) return false;
    const base = agyEffortBase("agy-acp", id);
    for (const offer of offers) {
      const offered = offer.toLowerCase();
      if (offered === id || offered === base || agyEffortBase("agy-acp", offered) === id)
        return true;
    }
    return false;
  }
  if (!settings || typeof settings !== "object") return true;
  const data = settings as Record<string, unknown>;
  if (resolveAgyAcpTier(data).kind !== "trial") return true;
  // Without a live offer, only exclude known premium families. Unknown models may be newly released.
  return !isUserCallableAgyModelId(id) || !/^(?:gemini-4-(?:carbon|neon)|claude)(?:-|$)/.test(id);
}
