import { getRadarVoterId } from "@/lib/db/radarVoterId";
import { APP_CONFIG } from "@/shared/constants/appConfig";
import { getRadarFeedBaseUrl } from "./feedBaseUrl";
import type { PromotionFeedbackKind } from "./promotionsSchema";
import { ensureFreshStarPass, starAuthHeader } from "./starPass";

type FeedbackStatus = "ok" | "not_found" | "rate_limited" | "unavailable" | "invalid";

const statusByCode: Partial<Record<number, FeedbackStatus>> = {
  200: "ok",
  400: "invalid",
  403: "unavailable",
  404: "not_found",
  413: "invalid",
  429: "rate_limited",
};

const pendingVotes = new Map<string, Set<Promise<number>>>();

async function requestFeedback(
  method: "POST" | "DELETE",
  body: { voterId: string; promotionId?: string; kind?: PromotionFeedbackKind },
  authorizationBeforeOptOut: Record<string, string> = {}
): Promise<number> {
  let authorization: Record<string, string> = {};
  try {
    const renewal = await ensureFreshStarPass({ fetchImpl: fetch, now: () => new Date() });
    authorization = {
      ...(renewal === "locked" ? {} : authorizationBeforeOptOut),
      ...starAuthHeader(),
    };
  } catch {
    // Let Radar decide whether to accept the request without a pass.
  }

  const response = await fetch(`${getRadarFeedBaseUrl()}/v1/promotions/feedback`, {
    method,
    headers: {
      "Content-Type": "application/json",
      "User-Agent": `${APP_CONFIG.name}/${APP_CONFIG.version}`,
      ...authorization,
    },
    body: JSON.stringify(body),
    redirect: "error",
    signal: AbortSignal.timeout(5_000),
  });
  void response.body?.cancel().catch(() => {});
  return response.status;
}

export async function sendPromotionFeedback(
  promotionId: string,
  kind: PromotionFeedbackKind
): Promise<{ status: FeedbackStatus }> {
  try {
    const voterId = getRadarVoterId();
    const pending = pendingVotes.get(voterId) ?? new Set<Promise<number>>();
    const vote = requestFeedback("POST", { promotionId, kind, voterId });
    pending.add(vote);
    pendingVotes.set(voterId, pending);
    try {
      return { status: statusByCode[await vote] ?? "unavailable" };
    } finally {
      pending.delete(vote);
      if (pending.size === 0) pendingVotes.delete(voterId);
    }
  } catch {
    return { status: "unavailable" };
  }
}

export async function clearPromotionFeedback(voterId: string): Promise<void> {
  try {
    // Opt-out clears the stored pass synchronously, before the remote deletion.
    const authorizationBeforeOptOut = starAuthHeader();
    // Let local opt-out and pending votes settle before sending the DELETE.
    const pending = pendingVotes.get(voterId);
    await Promise.allSettled(pending ?? []);
    await requestFeedback("DELETE", { voterId }, authorizationBeforeOptOut);
  } catch {
    // Remote deletion is best-effort. Opt-out always removes the local ID.
  }
}
