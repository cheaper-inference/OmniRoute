import { isCredentialRedactionEnabled } from "@/lib/guardrails/credentialMasker";
import { isRequestPiiMaskingEnabled } from "@/lib/guardrails/piiMasker";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

/**
 * Whether a redaction switch is on. The redaction guardrails run inside `handleChat()`, so a
 * request must then stay on the native pipeline.
 */
export async function isRedactionOn(): Promise<boolean> {
  return (
    isRequestPiiMaskingEnabled() ||
    isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION") ||
    (await isCredentialRedactionEnabled())
  );
}
