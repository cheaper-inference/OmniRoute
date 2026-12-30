import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** The exact command selected by the credentialed Devin executor. */
export function resolveDevinBin(): string {
  const envBin = process.env.CLI_DEVIN_BIN?.trim();
  if (envBin) return envBin;
  const isWin = process.platform === "win32";
  if (isWin) {
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    const winPath = path.join(localAppData, "devin", "cli", "bin", "devin.exe");
    if (fs.existsSync(winPath)) return winPath;
  }
  const home = os.homedir();
  for (const candidate of [
    path.join(home, ".local", "share", "devin", "bin", "devin"),
    path.join(home, ".devin", "bin", "devin"),
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return isWin ? "devin.exe" : "devin";
}

let cached: { key: string; until: number; ready: boolean } | undefined;

/**
 * The names to look for. On Windows the executor starts the CLI through cmd.exe, which accepts a
 * quoted path and completes a name without extension: "devin" can start devin.exe or devin.cmd.
 */
function executableNames(bin: string): string[] {
  if (process.platform !== "win32") return [bin];
  const name = bin.replace(/^"(.*)"$/, "$1");
  if (path.extname(name)) return [name];
  const extensions = (process.env.PATHEXT || ".COM;.EXE;.BAT;.CMD").split(";").filter(Boolean);
  return [name, ...extensions.map((extension) => name + extension)];
}

/** Advisory only: this cannot guarantee a subsequent spawn succeeds. */
export function isDevinBinAvailable(): boolean {
  const bin = resolveDevinBin();
  const isWin = process.platform === "win32";
  // Without PATH, spawn falls back to the system folders outside Windows.
  const searchPath = process.env.PATH ?? (isWin ? "" : "/usr/bin:/bin");
  const key = JSON.stringify([bin, searchPath, process.cwd(), process.env.PATHEXT]);
  const now = performance.now();
  if (cached?.key === key && now < cached.until) return cached.ready;
  const hasDirectory = bin.includes("/") || (isWin && bin.includes("\\"));
  const names = executableNames(bin);
  // The executor invokes cmd.exe on Windows, which searches the current folder first; look for an
  // existing file rather than interpreting shell operators. PATH entries are not normalized: ".."
  // after a link belongs to the link's target.
  const folders = [...(isWin ? ["."] : []), ...searchPath.split(path.delimiter)];
  const candidates = hasDirectory
    ? names
    : folders.flatMap((dir) => names.map((name) => `${dir || "."}${path.sep}${name}`));
  const ready = candidates.some((candidate) => {
    try {
      return fs.statSync(candidate).isFile() && (fs.accessSync(candidate, fs.constants.X_OK), true);
    } catch {
      return false; // absent, inaccessible, or removed during this advisory check
    }
  });
  cached = { key, until: now + 1000, ready };
  return ready;
}
