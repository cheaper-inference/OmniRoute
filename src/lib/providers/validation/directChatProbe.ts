import { evaluateAuthProbeStatus } from "./authProbeStatus";
// Generic "POST /chat/completions auth probe" used by several provider validators (command-code,
// nlpcloud + the enterprise-cloud validators). Extracted from validation.ts (god-file decomposition)
// into its own leaf so both the host dispatcher and validation/cloudProviders.ts can share it without
// a cycle. Behavior is byte-identical to the original inline def.
import { readRefusalText } from "@omniroute/open-sse/utils/responseBodyCap.ts";
import { applyCustomUserAgent } from "./headers";
import { toValidationErrorResult, validationWrite } from "./transport";

export async function validateDirectChatProvider({
  url,
  headers,
  body,
  providerSpecificData = {},
  isLocal = false,
  explainForbidden,
}: any) {
  try {
    const response = await validationWrite(
      url,
      {
        method: "POST",
        headers: applyCustomUserAgent(headers, providerSpecificData),
        body: JSON.stringify(body),
      },
      isLocal
    );

    // A 403 can be about something other than the key; the caller may know the wording.
    if (response.status === 403 && explainForbidden) {
      const explanation = explainForbidden(await readRefusalText(response));
      if (explanation) return { valid: false, error: explanation };
    }

    return evaluateAuthProbeStatus(response);
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}
