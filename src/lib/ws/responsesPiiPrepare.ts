import { PIIMaskerGuardrail, isRequestPiiMaskingEnabled } from "../guardrails/piiMasker";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { RequestTokenVault, transferUnits } from "../pii/tokenVault";
import {
  bodySchema,
  projectionsSchema,
  correlationOf,
  type WsContext,
  type WsBinding,
} from "./responsesPiiProtocol";
import { PiiWsError } from "./responsesPii";

const masker = new PIIMaskerGuardrail();

/** The API owns this vault for one prepare, including all alternate carriers. */
export async function maskPreparedBodies(
  selected: Record<string, unknown>,
  alternates: unknown,
  context: WsContext | null,
  binding: WsBinding | null
) {
  const enabled = isRequestPiiMaskingEnabled();
  const reversible =
    enabled && context !== null && isFeatureFlagEnabled("PII_REVERSIBLE_VAULT_ENABLED");
  const vault =
    context &&
    new RequestTokenVault({
      nonce: context.nonce,
      limits: {
        maxEntries: context.remainingEntries + context.transfer.entries.length,
        maxTotalBytes: context.remainingUnits + transferUnits(context.transfer.entries),
      },
    });
  try {
    if (reversible && context) vault?.importTransfer(context.transfer);
    const projections = projectionsSchema.parse(alternates ?? {});
    async function mask(body: Record<string, unknown>) {
      if (!enabled) return body;
      const result = await masker.preCall(body, { tokenVault: reversible ? vault : null });
      if (result.block || !isRequestPiiMaskingEnabled()) throw new PiiWsError();
      return bodySchema.parse(result.modifiedPayload ?? body);
    }
    const clientRequest = await mask(selected);
    for (const key of ["body", "payload", "flat"] as const) {
      const other = projections[key];
      if (other) projections[key] = await mask(other);
    }
    if (!context || !vault) return { clientRequest };
    if (!binding) throw new PiiWsError();
    const transfer = vault.exportTransfer();
    const piiResult = {
      ...correlationOf(context),
      principal: binding.principal,
      binding,
      enabled,
      reversible,
      entries: transfer.entries.length,
      units: transferUnits(transfer.entries),
      transfer,
      clientRequest: structuredClone(clientRequest),
      projections,
    };
    return { clientRequest, piiResult };
  } catch (error) {
    // Malformed client-supplied context is a request error; anything else is a
    // server fault and must not be reported as a bad request.
    if (error instanceof PiiWsError) throw error;
    if (typeof error === "object" && error !== null && "issues" in error) throw new PiiWsError();
    throw error;
  } finally {
    vault?.dispose();
  }
}
