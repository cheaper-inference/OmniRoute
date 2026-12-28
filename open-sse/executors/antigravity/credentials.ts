import type { ProviderCredentials } from "../base.ts";

/**
 * Antigravity credential shape shared by the executor (antigravity.ts) and
 * its per-attempt helpers (executeAttempt.ts). Kept in a leaf module so the
 * helpers never import back into the executor.
 */
export type AntigravityCredentials = ProviderCredentials & {
  projectId?: string | null;
  expiresIn?: number;
};
