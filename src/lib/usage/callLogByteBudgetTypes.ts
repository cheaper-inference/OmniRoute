import { z } from "zod";

export const CALL_LOG_BYTE_BUDGET_BATCH_SIZE = 100;
export const CALL_LOG_BYTE_BUDGET_TRANSACTION_ROW_LIMIT = 500;
export const MAX_SAFE_RECORDED_BYTES = Number.MAX_SAFE_INTEGER;

const nonNegativeSafeIntegerSchema = z.number().int().nonnegative().refine(Number.isSafeInteger);

export const artifactSummaryRowSchema = z.object({
  totalBytes: z.number(),
  invalidRowCount: nonNegativeSafeIntegerSchema,
});
export const artifactSumRowSchema = z.object({
  totalBytes: nonNegativeSafeIntegerSchema,
  invalidRowCount: z.literal(0),
});
export const oldestArtifactRowSchema = z.object({
  id: z.string(),
  relativePath: z.string(),
  sizeBytes: nonNegativeSafeIntegerSchema,
});
export const oldestArtifactRowsSchema = z.array(oldestArtifactRowSchema);
export const referenceCountRowSchema = z.object({ referenceCount: nonNegativeSafeIntegerSchema });
export const statementResultSchema = z.object({ changes: nonNegativeSafeIntegerSchema });

export type OldestArtifactRow = z.infer<typeof oldestArtifactRowSchema>;
export type ArtifactByteSummary = z.infer<typeof artifactSummaryRowSchema>;

export interface ClaimedArtifacts {
  clearedRowCount: number;
  clearedInvalidSizeCount: number;
  releasablePaths: Set<string>;
}

export interface RecordedTotal {
  totalBytes: number;
  clearedInvalidSizeCount: number;
}
