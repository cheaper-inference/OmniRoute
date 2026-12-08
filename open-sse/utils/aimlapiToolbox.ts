import { z } from "zod";

import { AIMLAPI_TOOLBOX_MAX_COST_USD } from "../config/aimlapiToolbox.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "./proxyFetchTransportSupport.ts";

export const aimlapiCompletedRunSchema = z.object({
  status: z.literal("completed"),
  is_error: z.literal(false).optional(),
  output: z.unknown(),
});

export function aimlapiToolRequest(
  tool: "context_dev__web_search" | "context_dev__web_scrape_markdown",
  input: Record<string, unknown>,
  apiKey: string
): FetchWithDispatcherOptions {
  return {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ tool, input, max_cost_usd: AIMLAPI_TOOLBOX_MAX_COST_USD }),
    [PROXY_FETCH_NO_REPLAY]: true,
  };
}
