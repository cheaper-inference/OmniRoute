/**
 * OpenCode Go plan limits (monthly / 5-hour) apply only to paid models.
 * Free models on the same Go connection remain usable when the paid plan
 * allowance is exhausted.
 *
 * The `-free` suffix marks a free model, but not every free model has it:
 * `beam-contributor` is also free on Go (`cost = 0`, `go.monthly_usage: null`
 * on `/zen/go/v1/models`), so those are listed here.
 */
export const OPENCODE_GO_PLAN_LIMIT_LAST_ERROR = "Account quota exhausted (opencode-go)";

const OPENCODE_GO_FREE_MODEL_IDS = new Set([
  "iceman-contributor-free",
  "beam-contributor",
  "mimo-v2.6-flash-free",
  "ox-alpha-free",
]);

function stripOpencodeGoPrefix(modelId: string): string {
  const trimmed = modelId.trim().toLowerCase();
  return trimmed.startsWith("opencode-go/") ? trimmed.slice("opencode-go/".length) : trimmed;
}

export function isOpencodeGoFreeModel(
  provider: string | null | undefined,
  modelId: string | null | undefined
): boolean {
  if (!provider || !modelId) return false;
  if (provider.trim().toLowerCase() !== "opencode-go") return false;
  const id = stripOpencodeGoPrefix(modelId);
  return id.endsWith("-free") || OPENCODE_GO_FREE_MODEL_IDS.has(id);
}

export function isOpencodeGoPlanLimitCooldown(
  connection: {
    provider?: string | null;
    lastErrorType?: string | null;
    lastError?: string | null;
  },
  provider: string | null | undefined
): boolean {
  return (
    (provider ?? connection.provider ?? "").trim().toLowerCase() === "opencode-go" &&
    connection.lastErrorType === "quota_exhausted" &&
    connection.lastError === OPENCODE_GO_PLAN_LIMIT_LAST_ERROR
  );
}

export function isOpencodeGoPlanLimitExemptForModel(
  connection: {
    provider?: string | null;
    lastErrorType?: string | null;
    lastError?: string | null;
  },
  provider: string | null | undefined,
  requestedModel: string | null | undefined
): boolean {
  return (
    isOpencodeGoPlanLimitCooldown(connection, provider) &&
    isOpencodeGoFreeModel(provider, requestedModel)
  );
}
