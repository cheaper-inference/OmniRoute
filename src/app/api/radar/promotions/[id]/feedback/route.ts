import { NextResponse } from "next/server";
import { z } from "zod";

import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getRadarSettings } from "@/lib/db/radar";
import { sendPromotionFeedback } from "@/lib/radar/promotionsFeedback";
import {
  PromotionFeedbackKindSchema,
  PromotionIdSchema,
  type PromotionFeedbackKind,
} from "@/lib/radar/promotionsSchema";
import {
  readRequestBodyWithLimit,
  RequestBodyTooLargeError,
} from "@/shared/middleware/bodySizeGuard";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { RADAR_SYNC_BODY_LIMIT_BYTES } from "../../../syncRequest";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const feedbackBodySchema = z.object({ kind: PromotionFeedbackKindSchema }).strict();
const feedbackErrors = {
  not_found: { status: 404, message: "Promotion not found" },
  rate_limited: { status: 429, message: "Too many promotion feedback requests" },
  unavailable: { status: 503, message: "Radar feedback is temporarily unavailable" },
  invalid: { status: 400, message: "Invalid promotion feedback" },
};

function feedbackError(status: number, message: string, code?: string) {
  return NextResponse.json(buildErrorBody(status, message, undefined, { code }), {
    status,
    headers: CORS_HEADERS,
  });
}

async function readVote(
  request: Request
): Promise<{ kind?: PromotionFeedbackKind; error?: NextResponse }> {
  try {
    const bytes = await readRequestBodyWithLimit(request, RADAR_SYNC_BODY_LIMIT_BYTES);
    const raw = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    const parsed = feedbackBodySchema.safeParse(JSON.parse(raw));
    if (parsed.success) return { kind: parsed.data.kind };
  } catch (error: unknown) {
    if (error instanceof RequestBodyTooLargeError) {
      return { error: feedbackError(413, "Request body too large") };
    }
  }
  return { error: feedbackError(400, "Invalid request body") };
}

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isFeatureFlagEnabled("RADAR_ENABLED")) return feedbackError(404, "Not found");
  if (!(await isAuthenticated(request))) return feedbackError(401, "Unauthorized");

  const id = PromotionIdSchema.safeParse((await params).id);
  if (!id.success) return feedbackError(400, "Invalid promotion ID");

  const vote = await readVote(request);
  if (vote.error) return vote.error;

  try {
    if (!getRadarSettings().optIn) {
      return feedbackError(409, "Turn on Radar sync to vote", "radar_sync_opt_in_required");
    }
    const { status } = await sendPromotionFeedback(id.data, vote.kind);
    if (status === "ok") {
      return NextResponse.json({ ok: true, kind: vote.kind }, { headers: CORS_HEADERS });
    }
    return feedbackError(feedbackErrors[status].status, feedbackErrors[status].message);
  } catch {
    return feedbackError(500, "Failed to submit Radar feedback");
  }
}
