import { NextResponse } from "next/server";
import { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { readDailyCheckInStatus, setDailyCheckInEnabled } from "@/lib/db/dailyCheckIn";
import { DAILY_CHECK_IN_PROVIDERS } from "@/shared/constants/dailyCheckIn";

const checkInSettingsSchema = z.strictObject({
  provider: z.enum(DAILY_CHECK_IN_PROVIDERS),
  enabled: z.boolean(),
});

function errorResponse(status: number, message: string) {
  return NextResponse.json(buildErrorBody(status, message), { status });
}

export async function GET(request: Request) {
  const denied = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (denied) return denied;
  try {
    return NextResponse.json(readDailyCheckInStatus(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return errorResponse(500, "Unable to read daily credit check-in settings.");
  }
}

export async function PATCH(request: Request) {
  const denied = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (denied) return denied;

  const parsed = checkInSettingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return errorResponse(400, "Invalid daily credit check-in settings.");

  try {
    setDailyCheckInEnabled(parsed.data.provider, parsed.data.enabled);
    return NextResponse.json(readDailyCheckInStatus());
  } catch {
    return errorResponse(500, "Unable to save daily credit check-in settings.");
  }
}
