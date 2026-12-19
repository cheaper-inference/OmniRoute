import {
  capturePiiCacheInput,
  type PiiCacheHostPolicy,
} from "@omniroute/open-sse/handlers/chatCore/piiExactCache.ts";
import { getPiiSettings } from "@/lib/db/piiSettings";
import { isCredentialRedactionEnabled } from "@/lib/guardrails/credentialMasker";
import { getPiiResponseMode, sanitizePII } from "@/lib/piiSanitizer";
import { isTruncatedCompletion } from "@/lib/semanticCache";
import { isExclusiveLeaseManagedKey } from "@/sse/services/leaseContext";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

const policy: PiiCacheHostPolicy = {
  version: () => {
    if (!isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION") || getPiiResponseMode() !== "redact") {
      return null;
    }
    return JSON.stringify([process.env.PII_TOKEN_SCOPE, getPiiSettings()]);
  },
  credentialRedactionEnabled: isCredentialRedactionEnabled,
  isSensitiveIdentifier: (value) => sanitizePII(value).detections.length !== 0,
  isTruncatedCompletion,
  requiresExclusiveLease: isExclusiveLeaseManagedKey,
};

export function captureHostPiiCacheInput(body: unknown): void {
  capturePiiCacheInput(body, policy);
}
