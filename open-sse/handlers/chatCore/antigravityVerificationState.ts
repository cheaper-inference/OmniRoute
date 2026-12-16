import { mergeConnectionProviderSpecificData } from "@/lib/db/providers";
import { isAntigravityQuotaProvider } from "../../services/antigravityQuotaFamily.ts";
import {
  extractVerificationUrl,
  readStoredVerificationUrl,
  readVerificationCooldownUntil,
} from "../../services/antigravityVerification.ts";
import { isAntigravityAccountVerificationRequired } from "../../services/errorClassifier.ts";
import { canApplyConnectionCooldown } from "./connectionCooldown.ts";

const VERIFICATION_COOLDOWN_MS = 24 * 60 * 60 * 1000;

/**
 * Keep Google's verification or appeal link for the dashboard. A verification
 * challenge from production traffic also pauses routing for this connection.
 * The URL carries a continuation token — never log it.
 */
export async function recordAntigravityVerificationUrl(params: {
  provider: string | null | undefined;
  connectionId: string;
  upstreamErrorBody: unknown;
  message: string;
  pauseRouting?: boolean;
}): Promise<string | null> {
  const { provider, connectionId, upstreamErrorBody, message } = params;
  if (!isAntigravityQuotaProvider(provider) || !connectionId) return null;
  const url = extractVerificationUrl(upstreamErrorBody) || extractVerificationUrl(message);
  const pause =
    params.pauseRouting === true &&
    isAntigravityAccountVerificationRequired(provider, upstreamErrorBody, message) &&
    (await canApplyConnectionCooldown());
  if (!url && !pause) return null;

  await mergeConnectionProviderSpecificData(connectionId, (current) => {
    const now = Date.now();
    const priorUntil = readVerificationCooldownUntil(current);
    const startCooldown = pause && (!priorUntil || Date.parse(priorUntil) <= now);
    const newLink = url && url !== readStoredVerificationUrl(current);
    if (!startCooldown && !newLink) return null;

    return {
      verificationAt: new Date(now).toISOString(),
      ...(url ? { verificationUrl: url } : {}),
      ...(startCooldown
        ? { verificationCooldownUntil: new Date(now + VERIFICATION_COOLDOWN_MS).toISOString() }
        : {}),
    };
  });
  return url;
}

/** Clear verification state after a successful request or connection test. */
export async function clearAntigravityVerificationUrl(
  provider: string | null | undefined,
  connectionId: string,
  providerSpecificData: unknown
): Promise<boolean> {
  if (!isAntigravityQuotaProvider(provider) || !connectionId) return false;
  const url = readStoredVerificationUrl(providerSpecificData);
  const until = readVerificationCooldownUntil(providerSpecificData);
  if (!url && !until) return false;

  let cleared = false;
  // Compare inside the merge so a successful probe cannot erase a newer challenge.
  await mergeConnectionProviderSpecificData(connectionId, (current) => {
    if (
      url !== readStoredVerificationUrl(current) ||
      until !== readVerificationCooldownUntil(current)
    ) {
      return null;
    }
    cleared = true;
    return {
      verificationUrl: undefined,
      verificationAt: undefined,
      verificationCooldownUntil: undefined,
    };
  });
  return cleared;
}
