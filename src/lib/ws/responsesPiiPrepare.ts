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

const ALTERNATE_KEYS = ["body", "payload", "flat"] as const;

/** A vault bounded by what the session has left, or nothing when there is no context. */
function openVault(context: WsContext | null): RequestTokenVault | null {
  if (!context) return null;
  return new RequestTokenVault({
    nonce: context.nonce,
    limits: {
      maxEntries: context.remainingEntries + context.transfer.entries.length,
      maxTotalBytes: context.remainingUnits + transferUnits(context.transfer.entries),
    },
  });
}

/** Mask one carrier, or hand it back untouched when masking is off. */
function maskWith(enabled: boolean, vault: RequestTokenVault | null) {
  return async function mask(body: Record<string, unknown>) {
    if (!enabled) return body;
    const result = await masker.preCall(body, { tokenVault: vault });
    if (result.block || !isRequestPiiMaskingEnabled()) throw new PiiWsError();
    return bodySchema.parse(result.modifiedPayload ?? body);
  };
}

/** Malformed client context is a request error; a server fault must stay one. */
function isClientError(error: unknown): boolean {
  if (error instanceof PiiWsError) return true;
  return typeof error === "object" && error !== null && "issues" in error;
}

function buildPiiResult(
  context: WsContext,
  binding: WsBinding,
  enabled: boolean,
  reversible: boolean,
  vault: RequestTokenVault,
  clientRequest: Record<string, unknown>,
  projections: ReturnType<typeof projectionsSchema.parse>
) {
  const transfer = vault.exportTransfer();
  return {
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
}

/** Every alternate carrier the client may have sent is masked the same way. */
async function maskAlternates(
  projections: ReturnType<typeof projectionsSchema.parse>,
  mask: (body: Record<string, unknown>) => Promise<Record<string, unknown>>
): Promise<void> {
  for (const key of ALTERNATE_KEYS) {
    const other = projections[key];
    if (other) projections[key] = await mask(other);
  }
}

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
  const vault = openVault(context);
  try {
    if (reversible && context) vault?.importTransfer(context.transfer);
    const projections = projectionsSchema.parse(alternates ?? {});
    const mask = maskWith(enabled, reversible ? vault : null);
    const clientRequest = await mask(selected);
    await maskAlternates(projections, mask);
    if (!context || !vault) return { clientRequest };
    if (!binding) throw new PiiWsError();
    const piiResult = buildPiiResult(
      context,
      binding,
      enabled,
      reversible,
      vault,
      clientRequest,
      projections
    );
    return { clientRequest, piiResult };
  } catch (error) {
    if (!isClientError(error)) throw error;
    throw error instanceof PiiWsError ? error : new PiiWsError();
  } finally {
    vault?.dispose();
  }
}
