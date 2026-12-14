import { z } from "zod";

export const BUDGET_PERIODS = ["daily", "weekly", "monthly", "total"] as const;
const periodSchema = z.enum(BUDGET_PERIODS);
const finiteNumber = z.number().finite();

/** ISO string, normalised with toISOString(); invalid or past dates are rejected. */
const endsAtSchema = z
  .string()
  .refine((v) => Number.isFinite(new Date(v).getTime()), "endsAt must be a valid date")
  .transform((v) => new Date(v).toISOString())
  .refine((v) => new Date(v).getTime() > Date.now(), "endsAt must be in the future");

export const GroupRuleCreateSchema = z.object({
  groupId: z.string().trim().min(1),
  kind: z.enum(["per_member", "pooled"]),
  period: periodSchema,
  amountUsd: finiteNumber.gt(0),
});

export const GroupRulePatchSchema = z
  .object({ amountUsd: finiteNumber.gt(0).optional(), period: periodSchema.optional() })
  .refine((v) => v.amountUsd !== undefined || v.period !== undefined, "nothing to update");

export const OverridesBulkSchema = z
  .object({
    keyIds: z.array(z.string().trim().min(1)).min(1).max(500),
    op: z.enum(["set", "add", "exempt"]),
    amountUsd: finiteNumber.gte(0).optional(),
    period: periodSchema,
    endsAt: endsAtSchema.nullable().optional(),
  })
  .refine((v) => v.op === "exempt" || v.amountUsd !== undefined, {
    message: "amountUsd is required for set and add",
    path: ["amountUsd"],
  });

export const OverridesDeleteSchema = z.object({
  ruleIds: z.array(z.string().trim().min(1)).min(1).max(500),
});

export const PeopleQuerySchema = z.object({
  search: z.string().trim().max(200).optional(),
  status: z.enum(["all", "override", "expiring", "near", "blocked"]).default("all"),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});
