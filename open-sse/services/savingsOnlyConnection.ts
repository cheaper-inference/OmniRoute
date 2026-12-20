// Connecting from a savings review must not enroll the account in automatic
// routing for models that were never approved or that failed their benchmark.
export function isSavingsOnlyConnection(connection: {
  provider?: unknown;
  providerSpecificData?: Record<string, unknown> | null;
}): boolean {
  return (
    (connection.provider === "cheaperinference" || connection.provider === "cinf") &&
    connection.providerSpecificData?.savingsOnly === true
  );
}

// A request-scoped capability, never a flag inferred from client headers or the
// connection allowlist. Only the approved provider attempt carries this callback.
export type SavingsPin = (provider: string, model: string, connectionId: string) => boolean;

export function savingsCredentialFilter(model: string | null, pin?: SavingsPin) {
  return (connection: {
    id: string;
    provider: string;
    providerSpecificData?: Record<string, unknown> | null;
  }): boolean => {
    if (!connection.id) return false;
    if (!pin) return !isSavingsOnlyConnection(connection);
    if (!model || typeof pin !== "function") return false;
    try {
      return pin(connection.provider, model, connection.id);
    } catch {
      // Never authorize a reserved credential if the approval cannot be verified.
      return false;
    }
  };
}
