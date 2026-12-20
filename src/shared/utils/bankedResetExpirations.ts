import { z } from "zod";

const isoExpiration = z.union([z.iso.datetime({ offset: true }), z.iso.date()]);

export function normalizeBankedResetExpirations(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;

  return value
    .filter(
      (entry): entry is string =>
        typeof entry === "string" &&
        isoExpiration.safeParse(entry).success &&
        Number.isFinite(Date.parse(entry))
    )
    .sort((a, b) => Date.parse(a) - Date.parse(b));
}
