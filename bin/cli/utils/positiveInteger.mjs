import { z } from "zod";
import { InvalidArgumentError } from "commander";
import { t } from "../i18n.mjs";

// Node's setTimeout cannot represent longer delays: it truncates them to 1ms.
export const MAX_TIMEOUT_MS = 2_147_483_647;

const positiveIntSchema = z
  .string()
  .trim()
  .regex(/^[0-9]+$/)
  .transform(Number)
  .pipe(z.number().int().positive().max(Number.MAX_SAFE_INTEGER));

export function parsePositiveInt(value) {
  const result = positiveIntSchema.safeParse(String(value ?? ""));
  if (!result.success) {
    throw new InvalidArgumentError(t("common.positiveIntegerRequired"));
  }
  return result.data;
}

/** A --timeout in milliseconds. A "very long" one must not end the command at once. */
export function parseTimeoutMs(value) {
  return Math.min(parsePositiveInt(value), MAX_TIMEOUT_MS);
}
