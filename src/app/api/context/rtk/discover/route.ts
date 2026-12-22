import { NextResponse } from "next/server";
import {
  discoverRepeatedNoise,
  listRtkCommandSamples,
} from "@omniroute/open-sse/services/compression/engines/rtk";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

import { parseSampleLimit } from "../sampleLimit";

/**
 * GET /api/context/rtk/discover — mine the opt-in RTK raw-output sample store for
 * recurring noise lines and return them as ranked candidates the operator can review
 * and turn into strip/collapse filters. Read-only; suggestions only.
 */
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const limit = parseSampleLimit(new URL(request.url).searchParams.get("limit"));
  const samples = listRtkCommandSamples({ limit });
  const candidates = discoverRepeatedNoise(samples);

  return NextResponse.json({ sampleCount: samples.length, candidates });
}
