import {
  clearInvalidArtifactSizes,
  parseRecordedTotalBytes,
  readArtifactByteSummary,
  sumCallLogArtifactBytes,
} from "./callLogByteBudgetQueries";
import { hasInvalidArtifactSizes } from "./callLogByteBudgetPredicates";
import type { RecordedTotal } from "./callLogByteBudgetTypes";

export function readValidRecordedTotal(): RecordedTotal {
  const summary = readArtifactByteSummary();
  if (!hasInvalidArtifactSizes(summary.invalidRowCount)) {
    return { totalBytes: parseRecordedTotalBytes(summary), clearedInvalidSizeCount: 0 };
  }
  const clearedInvalidSizeCount = clearInvalidArtifactSizes();
  return { totalBytes: sumCallLogArtifactBytes(), clearedInvalidSizeCount };
}

export function reportClearedInvalidSizes(clearedInvalidSizeCount: number): void {
  if (!hasInvalidArtifactSizes(clearedInvalidSizeCount)) {
    return;
  }
  console.error(
    `[callLogs] Cleared ${clearedInvalidSizeCount} invalid artifact_size_bytes value(s) during byte-budget rotation`
  );
}
