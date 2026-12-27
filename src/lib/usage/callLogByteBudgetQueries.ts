import { getDbInstance } from "../db/core";
import {
  MAX_SAFE_RECORDED_BYTES,
  artifactSummaryRowSchema,
  artifactSumRowSchema,
  oldestArtifactRowsSchema,
  referenceCountRowSchema,
  statementResultSchema,
  type ArtifactByteSummary,
  type OldestArtifactRow,
} from "./callLogByteBudgetTypes";

const INVALID_ARTIFACT_SIZE_CONDITION = `artifact_size_bytes IS NOT NULL
    AND (typeof(artifact_size_bytes) != 'integer'
      OR artifact_size_bytes < 0
      OR artifact_size_bytes > ${MAX_SAFE_RECORDED_BYTES})`;

const SUM_ARTIFACT_BYTES_SQL = `SELECT TOTAL(CASE
      WHEN artifact_size_bytes IS NOT NULL
        AND NOT (${INVALID_ARTIFACT_SIZE_CONDITION})
      THEN artifact_size_bytes
      ELSE 0
    END) AS totalBytes,
    COALESCE(SUM(CASE
      WHEN ${INVALID_ARTIFACT_SIZE_CONDITION}
      THEN 1 ELSE 0 END), 0) AS invalidRowCount
  FROM call_logs
  WHERE artifact_relpath IS NOT NULL`;

const CLEAR_INVALID_ARTIFACT_SIZES_SQL = `UPDATE call_logs
  SET artifact_size_bytes = NULL
  WHERE artifact_relpath IS NOT NULL
    AND ${INVALID_ARTIFACT_SIZE_CONDITION}`;

const SELECT_OLDEST_ARTIFACTS_SQL = `SELECT id,
    artifact_relpath AS relativePath,
    artifact_size_bytes AS sizeBytes
  FROM call_logs
  WHERE artifact_relpath IS NOT NULL
    AND artifact_size_bytes > 0
  ORDER BY timestamp ASC, id ASC
  LIMIT ?`;

const CLEAR_ARTIFACT_BY_ID_SQL = `UPDATE call_logs
  SET detail_state = 'missing',
      artifact_relpath = NULL,
      artifact_size_bytes = NULL,
      artifact_sha256 = NULL
  WHERE id = ? AND artifact_relpath IS NOT NULL`;

const COUNT_ARTIFACT_REFERENCES_SQL = `SELECT COUNT(*) AS referenceCount
  FROM call_logs
  WHERE artifact_relpath = ?`;

export function readArtifactByteSummary(): ArtifactByteSummary {
  const row = getDbInstance().prepare(SUM_ARTIFACT_BYTES_SQL).get();
  return artifactSummaryRowSchema.parse(row);
}

export function parseRecordedTotalBytes(summary: ArtifactByteSummary): number {
  return artifactSumRowSchema.parse(summary).totalBytes;
}

export function sumCallLogArtifactBytes(): number {
  return parseRecordedTotalBytes(readArtifactByteSummary());
}

export function clearInvalidArtifactSizes(): number {
  const result = getDbInstance().prepare(CLEAR_INVALID_ARTIFACT_SIZES_SQL).run();
  return statementResultSchema.parse(result).changes;
}

export function selectOldestArtifacts(limit: number): OldestArtifactRow[] {
  const rows = getDbInstance().prepare(SELECT_OLDEST_ARTIFACTS_SQL).all(limit);
  return oldestArtifactRowsSchema.parse(rows);
}

export function clearCallLogArtifactById(callLogId: string): number {
  const result = getDbInstance().prepare(CLEAR_ARTIFACT_BY_ID_SQL).run(callLogId);
  return statementResultSchema.parse(result).changes;
}

export function countArtifactReferences(relativePath: string): number {
  const row = getDbInstance().prepare(COUNT_ARTIFACT_REFERENCES_SQL).get(relativePath);
  return referenceCountRowSchema.parse(row).referenceCount;
}
