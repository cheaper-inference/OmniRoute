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
