import fs from "node:fs";
import { ZodError } from "zod";
import { getDbInstance } from "../db/core";
import { isSqlitePagerCorruptError } from "../db/healthCheck";
import { getCallLogMaxTotalBytes } from "../logEnv";
import { getCallLogsDir } from "./callLogArtifacts";
import { releaseArtifactFiles } from "./callLogByteBudgetRelease";
import {
  clearCallLogArtifactById,
  countArtifactReferences,
  selectOldestArtifacts,
} from "./callLogByteBudgetQueries";
import {
  readValidRecordedTotal,
  reportClearedInvalidSizes,
} from "./callLogByteBudgetRecordedTotal";
import {
  hasClearedRows,
  hasRemainingReference,
  isPositiveFiniteBudget,
  isWithinBudget,
} from "./callLogByteBudgetPredicates";
import {
  CALL_LOG_BYTE_BUDGET_BATCH_SIZE,
  CALL_LOG_BYTE_BUDGET_TRANSACTION_ROW_LIMIT,
  type ClaimedArtifacts,
} from "./callLogByteBudgetTypes";

function claimArtifactsInTransaction(
  maxBytes: number,
  rowLimit: number,
  claimedArtifacts: ClaimedArtifacts
): void {
  const recordedTotal = readValidRecordedTotal();
  claimedArtifacts.clearedInvalidSizeCount = recordedTotal.clearedInvalidSizeCount;
  let remainingBytes = recordedTotal.totalBytes;
  if (isWithinBudget(remainingBytes, maxBytes)) {
    return;
  }
  for (const artifactRow of selectOldestArtifacts(rowLimit)) {
    if (isWithinBudget(remainingBytes, maxBytes)) {
      break;
    }
    if (!hasClearedRows(clearCallLogArtifactById(artifactRow.id))) {
      continue;
    }
    claimedArtifacts.clearedRowCount += 1;
    remainingBytes -= artifactRow.sizeBytes;
    if (!hasRemainingReference(countArtifactReferences(artifactRow.relativePath))) {
      claimedArtifacts.releasablePaths.add(artifactRow.relativePath);
    }
  }
}

function runImmediateWriteTransaction(maxBytes: number, rowLimit: number): ClaimedArtifacts {
  const claimedArtifacts: ClaimedArtifacts = {
    clearedRowCount: 0,
    clearedInvalidSizeCount: 0,
    releasablePaths: new Set(),
  };
  getDbInstance().immediate(() => {
    claimArtifactsInTransaction(maxBytes, rowLimit, claimedArtifacts);
  });
  return claimedArtifacts;
}

export function cleanupCallLogArtifactsOverByteBudget(
  baseDirectory: string | null = getCallLogsDir(),
  maxBytes: number = getCallLogMaxTotalBytes(),
  maxClearedRows: number = CALL_LOG_BYTE_BUDGET_BATCH_SIZE
): number {
  if (baseDirectory === null || !fs.existsSync(baseDirectory)) {
    return 0;
  }
  if (!isPositiveFiniteBudget(maxBytes) || maxClearedRows <= 0) {
    return 0;
  }
  let totalClearedRows = 0;
  try {
    while (totalClearedRows < maxClearedRows) {
      const rowLimit = Math.min(
        CALL_LOG_BYTE_BUDGET_TRANSACTION_ROW_LIMIT,
        maxClearedRows - totalClearedRows
      );
      const claimedArtifacts = runImmediateWriteTransaction(maxBytes, rowLimit);
      reportClearedInvalidSizes(claimedArtifacts.clearedInvalidSizeCount);
      if (!hasClearedRows(claimedArtifacts.clearedRowCount)) {
        break;
      }
      totalClearedRows += claimedArtifacts.clearedRowCount;
      releaseArtifactFiles(baseDirectory, claimedArtifacts.releasablePaths);
    }
  } catch (error) {
    if (error instanceof ZodError) {
      throw error;
    }
    if (isSqlitePagerCorruptError(error)) {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[callLogs] Failed to prune artifacts over byte budget: ${message}`);
  }
  return totalClearedRows;
}
