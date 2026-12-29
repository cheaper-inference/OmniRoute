import { z } from "zod";
import type { BulkApiKeyEntry } from "@/shared/utils/bulkApiKeyParser";
import { resolveApiKeySaveProviderId } from "../../hooks/useApiKeySave";

const bulkResult = z.object({
  success: z.number().int().nonnegative(),
  failed: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
  errors: z.array(
    z.object({ index: z.number().int().nonnegative(), name: z.string(), message: z.string() })
  ),
  warnings: z
    .array(
      z.object({ index: z.number().int().nonnegative(), name: z.string(), message: z.string() })
    )
    .default([]),
  created: z.array(z.unknown()).default([]),
});

export type BulkKeyResult = Omit<z.infer<typeof bulkResult>, "created">;

export function remainingBulkText(text: string, entries: BulkApiKeyEntry[], result: BulkKeyResult) {
  // Error indices count submitted entries, while line numbers include comments and skipped lines.
  const failed = new Set(result.errors.map(({ index }) => index));
  const accepted = new Set(
    entries.filter((_, i) => !failed.has(i)).map((entry) => entry.lineNumber)
  );
  return text
    .split(/\r?\n/)
    .filter((_, i) => !accepted.has(i + 1))
    .join("\n");
}

export async function saveBulkKeys(
  provider: string,
  entries: BulkApiKeyEntry[],
  priority: number,
  providerSpecificData: Record<string, unknown> | undefined,
  validateKeys: boolean,
  fallbackError: string
): Promise<z.infer<typeof bulkResult>> {
  const res = await fetch("/api/providers/bulk", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      provider: resolveApiKeySaveProviderId(provider),
      entries: entries.map(({ name, apiKey, accountId }) => ({ name, apiKey, accountId })),
      priority: priority || 1,
      providerSpecificData,
      validateKeys,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(typeof data?.error === "string" ? data.error : fallbackError);
  const parsed = bulkResult.safeParse(data);
  if (!parsed.success) throw new Error(fallbackError);
  const { success, failed, total, errors } = parsed.data;
  if (
    total !== entries.length ||
    success + failed !== total ||
    errors.length !== failed ||
    new Set(errors.map(({ index }) => index)).size !== failed ||
    errors.some(({ index }) => index >= total)
  )
    throw new Error(fallbackError);
  return parsed.data;
}
