/**
 * The copy of a refused request that the log keeps.
 *
 * An answered request is logged after the guardrails masked it. A refused one can be logged
 * before they run, so the same request masks run here, in the same order. They are opt-in: with
 * both off the body stays as it came. A key that turned the guardrails off is masked here too:
 * that choice is about what the provider gets. A body that a mask cannot read, or larger than
 * the log can keep, is left out of the log.
 */
import { estimateSizeFast } from "@omniroute/open-sse/utils/estimateSize.ts";
import { MAX_CALL_LOG_ARTIFACT_BYTES } from "@/lib/usage/callLogArtifacts";
import { CredentialMaskerGuardrail, isCredentialRedactionEnabled } from "./credentialMasker";
import { isRequestPiiMaskingEnabled, maskRequestPiiForLog } from "./piiMasker";
import { redactVideoTranscriptFieldsForLog } from "./videoBridgeSnapshotRedaction";

const credentialMasker = new CredentialMaskerGuardrail();

function isTooLargeToKeep(body: unknown): boolean {
  return estimateSizeFast(body, MAX_CALL_LOG_ARTIFACT_BYTES) > MAX_CALL_LOG_ARTIFACT_BYTES;
}

export async function maskRequestForLog(body: unknown): Promise<unknown> {
  try {
    const isMasked = isRequestPiiMaskingEnabled() || (await isCredentialRedactionEnabled());
    if (isMasked && isTooLargeToKeep(body)) return null;
    const visible = redactVideoTranscriptFieldsForLog(body);
    const result = await credentialMasker.preCall(visible, {});
    if (result && result.block) return null;
    return maskRequestPiiForLog((result && result.modifiedPayload) ?? visible);
  } catch {
    return null;
  }
}
