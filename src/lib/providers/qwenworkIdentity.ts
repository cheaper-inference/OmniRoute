/** QwenWork user IDs are scoped to an enterprise deployment. */
export function sameQwenworkEnterpriseIdentity(
  existing: Record<string, unknown> | null | undefined,
  incoming: Record<string, unknown> | null | undefined
): boolean {
  return (
    typeof incoming?.enterpriseHost === "string" &&
    incoming.enterpriseHost.length > 0 &&
    existing?.enterpriseHost === incoming.enterpriseHost &&
    typeof incoming.userId === "string" &&
    incoming.userId.length > 0 &&
    existing.userId === incoming.userId
  );
}
