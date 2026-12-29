import fs from "node:fs";
import { resolveInsideBase } from "./callLogArtifacts";

export function isArtifactFilePresent(baseDirectory: string, relativePath: string): boolean {
  const absolutePath = resolveInsideBase(baseDirectory, relativePath);
  if (absolutePath === null) {
    return false;
  }
  return fs.existsSync(absolutePath);
}
