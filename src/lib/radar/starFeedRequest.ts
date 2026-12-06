import { z } from "zod";

import { readResponseTextWithinCap } from "@omniroute/open-sse/utils/responseBodyCap.ts";

import { setRadarStarLastGateResult } from "@/lib/db/radar";

import { ensureFreshStarPass, starAuthHeader } from "./starPass";

const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";
const FEED_TIMEOUT_MS = 30_000;
const MAX_GATE_ERROR_BYTES = 2 * 1024;
const GateError = z.object({ error: z.enum(["star_required", "star_pass_expired"]) });

type StarGatedFeed = "catalog" | "offers" | "intel" | "promotions";
type FeedResult = { response: Response } | { status: "star_required" };

interface FeedRequestOptions {
  fetchImpl: typeof fetch;
  now: () => Date;
  headers?: Record<string, string>;
}

async function readGateError(response: Response, signal: AbortSignal) {
  if (response.status !== 401) return undefined;

  try {
    const text = await readResponseTextWithinCap(response, MAX_GATE_ERROR_BYTES, signal);
    return GateError.safeParse(JSON.parse(text)).data?.error;
  } catch {
    return undefined;
  }
}

export async function fetchStarGatedFeed(
  feed: StarGatedFeed,
  { fetchImpl, now, headers = {} }: FeedRequestOptions
): Promise<FeedResult> {
  const baseUrl = (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
  const url = `${baseUrl}/v1/${feed}/latest`;

  async function request() {
    const signal = AbortSignal.timeout(FEED_TIMEOUT_MS);
    const authorization = starAuthHeader();
    const response = await fetchImpl(url, {
      method: "GET",
      headers: { ...headers, ...authorization },
      redirect: authorization.Authorization ? "error" : "follow",
      signal,
    });
    return { response, gateError: await readGateError(response, signal) };
  }

  const renewal = await ensureFreshStarPass({ fetchImpl, now });
  let result = await request();
  // A locally fresh pass can be expired on the server. Proactive renewal
  // already spends the one attempt when it contacts the verification endpoint.
  if (result.gateError === "star_pass_expired" && renewal === "fresh") {
    if ((await ensureFreshStarPass({ fetchImpl, now, force: true })) === "renewed") {
      result = await request();
    }
  }

  if (result.gateError) {
    setRadarStarLastGateResult("star_required");
    return { status: "star_required" };
  }
  if (result.response.ok) setRadarStarLastGateResult("ok");
  return { response: result.response };
}
