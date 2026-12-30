import { deleteCallArtifact } from "./callLogArtifacts";
import { isArtifactFilePresent } from "./callLogArtifactPresence";

export function releaseArtifactFiles(baseDirectory: string, relativePaths: Set<string>): void {
  for (const relativePath of relativePaths) {
    if (deleteCallArtifact(relativePath, baseDirectory)) {
      continue;
    }
    if (isArtifactFilePresent(baseDirectory, relativePath)) {
      console.error(
        `[callLogs] Could not remove artifact after clearing its reference: ${relativePath}`
      );
    }
  }
}
