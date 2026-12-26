import fs from "fs/promises";

/**
 * Write a CLI config file that holds an API key so that only its owner can read
 * it. `mode` covers a new file; the `chmod` covers a file that already exists
 * with a looser mode (writeFile keeps the mode of an existing file).
 *
 * Unlike `writePrivateConfigFile`, this keeps the plain in-place write: it
 * follows a symbolic link at `filePath` (dotfile managers) and does not replace
 * the file. The chmod is best effort, because a file owned by another user or on
 * a filesystem without modes must not fail an apply whose write already succeeded.
 */
export async function writeOwnerOnlyFile(filePath: string, content: string): Promise<void> {
  await fs.writeFile(filePath, content, { encoding: "utf-8", mode: 0o600 });
  try {
    await fs.chmod(filePath, 0o600);
  } catch {
    // Best effort, see above.
  }
}
