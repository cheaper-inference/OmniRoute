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
  if (!result.ok) throw new Error("Account check failed");
  return schema.parse(await result.json());
}
export async function accountAvailable(scope: ChatScope, signal: AbortSignal) {
  const fresh = await queueAccounts(scope.provider, signal);
  return (
    scope.ownerId === fresh.ownerId &&
    fresh.provider === scope.provider &&
    fresh.accounts.some(
      (row) =>
        row.connectionId === scope.connectionId &&
        row.accountId === scope.accountId &&
        row.available
    )
  );
}
