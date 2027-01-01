import { z } from "zod";
import {
  getCodeBuddyCnUserAgent,
  getWorkbuddyClientHeaders,
} from "../../config/providerHeaderProfiles.ts";

export type DailyCheckInOutcome =
  "claimed" | "already-claimed" | "ineligible" | "auth-required" | "failed" | "skipped";

const CODEBUDDY_CHECK_IN = "https://copilot.tencent.com/v2/billing/meter/daily-checkin";
const QODER_CAMPAIGNS = "https://openapi.qoder.sh/sash/api/v1/me/campaigns";
// WorkBuddy international has no classic daily check-in (DisableCheckin): the
// daily credit arrives as a Growth Buddy activity reward.
const WORKBUDDY_GROWTH_INFO = "https://www.workbuddy.ai/v2/activity/growth/buddy/info";
const WORKBUDDY_GROWTH_CLAIM = "https://www.workbuddy.ai/v2/activity/growth/buddy/travel/claim";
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

const workbuddyEnvelope = z.object({
  code: z.union([z.number().int(), z.string().regex(/^\d+$/).transform(Number)]),
  msg: z.string().optional(),
  data: z.unknown().optional(),
});
const workbuddyBuddy = z
  .object({
    state: z.string().optional(),
    record_id: z.number().finite().optional(),
  })
  .passthrough();
const workbuddyInfoData = z.object({ buddy: z.unknown().nullish() }).passthrough();
type WorkbuddyBuddy = z.infer<typeof workbuddyBuddy>;
type WorkbuddyEnvelope = { raw: unknown; parsed: ReturnType<typeof workbuddyEnvelope.safeParse> };

const WORKBUDDY_ALREADY_CLAIMED = new Set([10001, 1001, 14001]);
const WORKBUDDY_INELIGIBLE = new Set([1002, 1003]);

/**
 * Enterprise accounts have no personal Growth Buddy system: the gateway rejects
 * the growth endpoints outright (403 "growth system is only available for
 * personal users", 400 "enterprise accounts not supported").
 */
function isWorkbuddyEnterpriseUnavailable(message: string | undefined): boolean {
  if (!message) return false;
  const text = message.toLowerCase();
  return text.includes("enterprise") || text.includes("only available for personal");
}

function workbuddyActivityHeaders(credential: CheckInCredential): Headers {
  const data = credential.providerSpecificData;
  // Growth Buddy requests announce the desktop product identity instead of the
  // billing `X-Product: SaaS` default, and are scoped by `X-Product-Code`.
  const headers = new Headers({
    ...getWorkbuddyClientHeaders(),
    Authorization: `Bearer ${credential.accessToken}`,
    Accept: "application/json",
    "X-Product": "WorkBuddy",
    "X-Product-Code": "workbuddy",
  });
  addAccountHeader(headers, "X-User-Id", data?.userId);
  addAccountHeader(headers, "X-Enterprise-Id", data?.enterpriseId);
  addAccountHeader(headers, "X-Tenant-Id", data?.enterpriseId);
  return headers;
}

async function sendWorkbuddyActivity(
  url: string,
  headers: Headers,
  method: "GET" | "POST",
  body?: Record<string, unknown>
) {
  if (method === "POST") headers.set("Content-Type", "application/json");
  return fetch(url, {
    method,
    headers,
    body: method === "POST" ? JSON.stringify(body ?? {}) : undefined,
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

async function readWorkbuddyEnvelope(response: Response): Promise<WorkbuddyEnvelope> {
  const raw: unknown = await response.json().catch(() => null);
  const parsed = workbuddyEnvelope.safeParse(raw);
  return { raw, parsed };
}

function workbuddyMessageOf(raw: unknown, parsedMsg?: string): string | undefined {
  if (parsedMsg) return parsedMsg;
  if (raw && typeof raw === "object" && "msg" in raw) {
    const msg = (raw as { msg?: unknown }).msg;
    if (typeof msg === "string") return msg;
  }
  return undefined;
}

type WorkbuddyInfoResult = { outcome: DailyCheckInOutcome } | { buddy: WorkbuddyBuddy };

function parseWorkbuddyInfo(response: Response, envelope: WorkbuddyEnvelope): WorkbuddyInfoResult {
  const msg = workbuddyMessageOf(
    envelope.raw,
    envelope.parsed.success ? envelope.parsed.data.msg : undefined
  );
  if (requiresSignIn(response)) {
    return { outcome: isWorkbuddyEnterpriseUnavailable(msg) ? "ineligible" : "auth-required" };
  }
  if (!envelope.parsed.success) return { outcome: "failed" };
  if (envelope.parsed.data.code !== 0) {
    return { outcome: isWorkbuddyEnterpriseUnavailable(msg) ? "ineligible" : "failed" };
  }
  const infoData = workbuddyInfoData.safeParse(envelope.parsed.data.data);
  if (!infoData.success) return { outcome: "ineligible" };
  const buddyRaw = infoData.data.buddy;
  if (buddyRaw === null || buddyRaw === undefined) return { outcome: "ineligible" };
  const buddy = workbuddyBuddy.safeParse(buddyRaw);
  if (!buddy.success) return { outcome: "failed" };
  return { buddy: buddy.data };
}

function workbuddyClaimBody(buddy: WorkbuddyBuddy): Record<string, unknown> {
  const id = buddy.record_id;
  if (buddy.state === "arrived" && typeof id === "number" && Number.isFinite(id)) {
    return { record_id: id };
  }
  return {};
}

function workbuddyClaimOutcome(
  response: Response,
  envelope: WorkbuddyEnvelope
): DailyCheckInOutcome {
  const msg = workbuddyMessageOf(
    envelope.raw,
    envelope.parsed.success ? envelope.parsed.data.msg : undefined
  );
  if (isWorkbuddyEnterpriseUnavailable(msg)) return "ineligible";
  if (!envelope.parsed.success) {
    return requiresSignIn(response) ? "auth-required" : "failed";
  }
  const code = envelope.parsed.data.code;
  if (code === 0) return "claimed";
  if (WORKBUDDY_ALREADY_CLAIMED.has(code)) return "already-claimed";
  if (WORKBUDDY_INELIGIBLE.has(code)) return "ineligible";
  return requiresSignIn(response) ? "auth-required" : "failed";
}

/**
 * WorkBuddy international daily credit: no classic daily check-in exists
 * (`productFeatures.DisableCheckin`), so the daily credit is the Growth Buddy
 * activity reward. Poll the read-only info endpoint, then claim only when a
 * buddy is actually reported. Claim-only scope: the full travel state machine
 * (status/depart, agreement, streak, lottery) is out of scope here, and this
 * function never fabricates the `/v2/report` chat_request_send behavior event.
 */
export async function claimWorkbuddyDailyCredit(
  credential: CheckInCredential,
  canSendClaim: CanSendClaim
): Promise<DailyCheckInOutcome> {
  if (!canSendClaim()) return "skipped";
  const headers = workbuddyActivityHeaders(credential);

  const infoResponse = await sendWorkbuddyActivity(WORKBUDDY_GROWTH_INFO, headers, "GET");
  const info = await readWorkbuddyEnvelope(infoResponse);
  const parsed = parseWorkbuddyInfo(infoResponse, info);
  if ("outcome" in parsed) return parsed.outcome;

  if (!canSendClaim()) return "skipped";
  const claimResponse = await sendWorkbuddyActivity(
    WORKBUDDY_GROWTH_CLAIM,
    headers,
    "POST",
    workbuddyClaimBody(parsed.buddy)
  );
  const claim = await readWorkbuddyEnvelope(claimResponse);
  return workbuddyClaimOutcome(claimResponse, claim);
}
