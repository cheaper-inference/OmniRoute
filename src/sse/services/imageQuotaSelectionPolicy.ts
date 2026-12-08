import type { CredentialSelectionOptions } from "./credentialSelectionOptions";

/**
 * Codex hosted images use an independent image-generation allowance. A
 * depleted cached text/Responses quota must not reject an image operation
 * before its provider receives the request. Qoder Cloud Agents likewise
 * has its own credit pool and accepts only PAT connections.
 */
export function imageQuotaPreflightOptions(provider: string): CredentialSelectionOptions {
  if (provider === "qoder") {
    return { serviceKind: "image", bypassQuotaPolicy: true, requireQoderImagePat: true };
  }
  return provider === "codex"
    ? { serviceKind: "image", bypassQuotaPolicy: true, requirePaidCodexPlan: true }
    : { serviceKind: "image" };
}
