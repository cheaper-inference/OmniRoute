import { z } from "zod";

import { resolveDisplayTimeZone } from "@/shared/utils/displayTimeZone";

export const displayTimeZoneQuerySchema = z
  .string()
  .max(80)
  .transform((value, ctx) => {
    const timeZone = resolveDisplayTimeZone(value);
    if (timeZone) return timeZone;
    ctx.addIssue({ code: "custom", message: "Unknown IANA time zone" });
    return z.NEVER;
  })
  .nullable();
