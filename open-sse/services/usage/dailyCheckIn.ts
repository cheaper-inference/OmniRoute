import { z } from "zod";
import { getCodeBuddyCnUserAgent } from "../../config/providerHeaderProfiles.ts";

export type DailyCheckInOutcome =
  "claimed" | "already-claimed" | "ineligible" | "auth-required" | "failed" | "skipped";

const CODEBUDDY_CHECK_IN = "https://copilot.tencent.com/v2/billing/meter/daily-checkin";
const QODER_CAMPAIGNS = "https://openapi.qoder.sh/sash/api/v1/me/campaigns";
const REQUEST_TIMEOUT_MS = 15_000;

type CheckInCredential = { accessToken: string; providerSpecificData?: Record<string, unknown> };
type CanSendClaim = () => boolean;

const checkInEnvelope = z.object({
  code: z.union([z.number().int(), z.string().regex(/^\d+$/).transform(Number)]),
  data: z.unknown(),
});
const codeBuddyReward = z.record(z.string(), z.unknown());
const campaignsEnvelope = z.object({
  campaigns: z.array(
    z.object({
      campaignId: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .optional(),
      actionType: z.string().optional(),
      claimStatus: z.string().optional(),
    })
  ),
});
const amount = z
  .union([z.number(), z.string().trim().min(1).transform(Number)])
  .pipe(z.number().finite().nonnegative());
const benefit = z.object({ amount });
const qoderReplayEnvelope = z.object({ replayed: z.literal(true) });
const qoderRewardEnvelope = z.object({
  benefit: benefit.optional(),
  data: z.object({ benefit: benefit.optional() }).nullish(),
});

function sendCheckIn(url: string, headers: Headers, method: "GET" | "POST") {
  if (method === "POST") headers.set("Content-Type", "application/json");
  return fetch(url, {
    method,
    headers,
    body: method === "POST" ? "{}" : undefined,
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

function requiresSignIn(response: Response) {
  return response.status === 401 || response.status === 403;
}

function addAccountHeader(headers: Headers, name: string, value: unknown) {
  if (typeof value === "string" && value.trim()) headers.set(name, value);
  if (typeof value === "number" && Number.isFinite(value)) headers.set(name, String(value));
}

export async function claimCodeBuddyCnDailyCredit(
  credential: CheckInCredential,
  canSendClaim: CanSendClaim
): Promise<DailyCheckInOutcome> {
  const data = credential.providerSpecificData;
  const headers = new Headers({
    Authorization: `Bearer ${credential.accessToken}`,
    Accept: "application/json",
    "User-Agent": getCodeBuddyCnUserAgent(),
    "X-Domain": "copilot.tencent.com",
    "X-Product": "SaaS",
    "X-Product-Code": "codebuddy",
  });
  addAccountHeader(headers, "X-User-Id", data?.userId);
  addAccountHeader(headers, "X-Enterprise-Id", data?.enterpriseId);
  addAccountHeader(headers, "X-Tenant-Id", data?.enterpriseId);
  if (!canSendClaim()) return "skipped";

  const response = await sendCheckIn(CODEBUDDY_CHECK_IN, headers, "POST");
  if (requiresSignIn(response)) return "auth-required";
  const parsed = checkInEnvelope.safeParse(await response.json().catch(() => null));
  if (!parsed.success) return "failed";

  const { code, data: reward } = parsed.data;
  if (code === 10001 || code === 1001) return "already-claimed";
  if (code === 1002 || code === 1003) return "ineligible";
  return response.ok && code === 0 && codeBuddyReward.safeParse(reward).success
    ? "claimed"
    : "failed";
}

export function getQoderCheckInMachineId(data: Record<string, unknown> | undefined): string {
  return typeof data?.machineId === "string" ? data.machineId.trim() : "";
}

async function sendQoderClaim(url: string, headers: Headers): Promise<DailyCheckInOutcome> {
  const response = await sendCheckIn(url, headers, "POST");
  if (requiresSignIn(response)) return "auth-required";
  if (!response.ok) return "failed";
  const body: unknown = await response.json().catch(() => null);
  if (qoderReplayEnvelope.safeParse(body).success) return "already-claimed";
  const result = qoderRewardEnvelope.safeParse(body);
  if (!result.success) return "failed";
  return result.data.data?.benefit || result.data.benefit ? "claimed" : "failed";
}

export async function claimQoderDailyCredit(
  credential: CheckInCredential,
  canSendClaim: CanSendClaim
): Promise<DailyCheckInOutcome> {
  const machineId = getQoderCheckInMachineId(credential.providerSpecificData);
  if (!machineId || !canSendClaim()) return "skipped";
  const headers = new Headers({
    Authorization: `Bearer ${credential.accessToken}`,
    Accept: "application/json",
    "User-Agent": "Qoder",
    "Cosy-ClientType": "10",
    "Cosy-MachineToken": machineId,
    "Cosy-MachineType": "5",
  });
  const response = await sendCheckIn(QODER_CAMPAIGNS, headers, "GET");
  if (requiresSignIn(response)) return "auth-required";
  if (!response.ok) return "failed";
  const parsed = campaignsEnvelope.safeParse(await response.json().catch(() => null));
  if (!parsed.success) return "failed";

  const claims = parsed.data.campaigns.filter((event) => event.actionType === "CLAIM_BENEFIT");
  const campaign = claims.find((event) => event.claimStatus === "CLAIMABLE" && event.campaignId);
  if (!campaign)
    return claims.some((event) => event.claimStatus === "CLAIMED")
      ? "already-claimed"
      : "ineligible";
  if (!canSendClaim()) return "skipped";
  return sendQoderClaim(`${QODER_CAMPAIGNS}/${campaign.campaignId}/claim`, headers);
}
