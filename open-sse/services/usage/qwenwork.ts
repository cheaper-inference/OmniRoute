import { getQwenworkAccount, qwenworkOrigin, type QwenworkProvider } from "../qwenwork.ts";
import { parseResetTime, type UsageQuota } from "./quota.ts";

export async function getQwenworkUsage(
  provider: QwenworkProvider,
  accessToken: string | undefined,
  enterpriseHost: unknown
) {
  const origin = qwenworkOrigin(provider, enterpriseHost);
  if (!origin || !accessToken) return { message: "QwenWork sign-in is required." };
  const account = await getQwenworkAccount(origin, accessToken).catch(() => null);
  if (!account) return { message: "QwenWork usage is unavailable." };
  return projectAccountUsage(account);
}

type Account = NonNullable<Awaited<ReturnType<typeof getQwenworkAccount>>>;

function projectAccountUsage(account: Account) {
  const plan = account.plan?.name;
  const quota = account.quota;
  if (!quota) return { plan, message: "QwenWork returned no usage quota." };
  const resetAt = parseResetTime(account.plan?.next_refresh_date ?? account.plan?.next_due_date);
  return { plan, ...projectCredits(quota, resetAt) };
}

function projectCredits(quota: NonNullable<Account["quota"]>, resetAt: string | null) {
  const total = quota.total ?? 0;
  const used = quota.used ?? (quota.remaining != null ? Math.max(0, total - quota.remaining) : 0);
  const remaining = quota.exceeded
    ? 0
    : (quota.remaining ??
      (quota.total != null && quota.used != null ? Math.max(0, total - used) : undefined));
  if (remaining === undefined) return { message: "QwenWork returned no remaining credits." };
  if (total <= 0 && quota.exceeded !== true) return { balance: `${remaining} credits` };
  const window: UsageQuota = {
    used: Math.max(0, used),
    total,
    remaining,
    resetAt,
    unlimited: false,
  };
  if (quota.exceeded) window.remainingPercentage = 0;
  return { quotas: { Credits: window } };
}
