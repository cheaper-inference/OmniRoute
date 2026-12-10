import { z } from "zod";

export type RequestPriorityClass = "interactive" | "background";

export const BACKGROUND_SHED_REASON = "background_shed";

const backgroundPriority = z.literal("background");

export function resolveRequestPriorityClass(
  request?: Request | null,
  { trafficType }: { trafficType?: string } = {}
): RequestPriorityClass {
  if (trafficType === "shadow") return "background";
  const value = request?.headers.get("x-omniroute-priority");
  if (value && backgroundPriority.safeParse(value.toLowerCase()).success) return "background";
  return "interactive";
}
