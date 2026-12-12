import { z } from "zod";
import type { ChatScope } from "./chatThread";

const opaque = z.string().min(1).max(256);
const schema = z.object({
  ownerId: opaque,
  provider: opaque,
  accounts: z.array(
    z.object({
      connectionId: opaque,
      accountId: opaque,
      name: z.string(),
      available: z.boolean(),
    })
  ),
});
export type QueueAccounts = z.infer<typeof schema>;

class SessionEnded extends Error {}
export async function queueAccounts(
  provider: string,
  signal?: AbortSignal
): Promise<QueueAccounts> {
  const result = await fetch(
    "/api/playground/queue-scope?provider=" + encodeURIComponent(provider),
    {
      cache: "no-store",
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(10000)])
        : AbortSignal.timeout(10000),
    }
  );
  if (result.status === 401 || result.status === 403) throw new SessionEnded("Sign in again.");
  if (!result.ok) throw new Error("Account check failed");
  return schema.parse(await result.json());
}
export async function accountState(scope: ChatScope, signal: AbortSignal) {
  try {
    const fresh = await queueAccounts(scope.provider, signal);
    if (fresh.ownerId !== scope.ownerId || fresh.provider !== scope.provider) return "invalid";
    const row = fresh.accounts.find(
      (row) => row.connectionId === scope.connectionId && row.accountId === scope.accountId
    );
    if (!row) return "invalid";
    return row.available ? "available" : "unavailable";
  } catch (error) {
    return error instanceof SessionEnded ? "invalid" : "unavailable";
  }
}
export async function accountAvailable(scope: ChatScope, signal: AbortSignal) {
  return (await accountState(scope, signal)) === "available";
}
