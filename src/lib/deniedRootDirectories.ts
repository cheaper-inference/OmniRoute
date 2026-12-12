import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * System directories that must never become the root of a host-filesystem surface (the local
 * corpus indexed for the MCP search tools, the read/write Obsidian WebDAV vault). The directory
 * itself and everything below it are refused, unless the canonical path lives inside the user's
 * home directory (a service account whose home is `/root` or `/var/lib/<app>` keeps its folders).
 * POSIX only: on Windows the drive root, the home directory and the folders listed under
 * `isPrivateHomeFolder` are refused.
 */
const POSIX_SYSTEM_DIRECTORIES = [
  "/etc",
  "/usr",
  "/bin",
  "/sbin",
  "/var",
  "/proc",
  "/sys",
  "/dev",
  "/boot",
  "/root",
] as const;

/** Fixed refusal message: it never echoes the requested path back to the caller. */
export const DENIED_ROOT_DIRECTORY_ERROR =
  "This directory cannot be used as a root: choose a dedicated folder, not the filesystem root, the home directory or a folder above it, a hidden or per-user system folder, or a system directory";

/** Canonical (symlink-resolved) absolute form of a path; falls back to the lexical resolve. */
function canonicalPath(target: string): string {
  const resolved = path.resolve(target);
  try {
    return fs.realpathSync.native(resolved);
  } catch {
    return resolved;
  }
}

/** True when `child` is `parent` itself or lives anywhere below it. */
function isSameOrInside(parent: string, child: string): boolean {
  const rel = path.relative(parent, child);
  if (rel === "") return true;
  if (path.isAbsolute(rel)) return false; // different drive (win32)
  return rel !== ".." && !rel.startsWith(`..${path.sep}`);
}

function isFilesystemRoot(target: string): boolean {
  return path.parse(target).root === target;
}

/** Folders in `~/Library` that hold user documents: iCloud Drive (where Obsidian keeps its
 * iCloud vaults) and the mount points of other cloud drives. */
const MACOS_LIBRARY_DOCUMENT_FOLDERS = new Set(["mobile documents", "cloudstorage"]);

/**
 * Is `target`, a path inside `home`, a folder the account's own programs read on their own:
 * credentials, shell and tool configuration, autostart entries? Refused:
 *  - any path with a dot-directory segment below the home directory (`~/.ssh`, `~/.config/...`,
 *    `~/.aws`, `~/.nvm/...`);
 *  - macOS: `~/Library` (LaunchAgents, Application Support, Keychains), except the two folders
 *    that hold documents;
 *  - Windows: `%USERPROFILE%\AppData`.
 * A vault or corpus rooted there, or one that reaches it through a symlink, would let its reader
 * or writer change how the account behaves at its next login or command.
 */
function isPrivateHomeFolder(home: string, target: string): boolean {
  const segments = path.relative(home, target).split(path.sep).filter(Boolean);
  if (segments.some((segment) => segment.startsWith("."))) return true;

  const [first = "", second = ""] = segments.map((segment) => segment.toLowerCase());
  if (process.platform === "darwin" && first === "library") {
    return !MACOS_LIBRARY_DOCUMENT_FOLDERS.has(second);
  }
  return process.platform === "win32" && first === "appdata";
}

/**
 * Is `candidate` a directory that must not be exposed as a corpus or vault root? Both the lexical
 * (`path.resolve`) and canonical (`realpath`) forms are checked, so a symlink cannot dodge the
 * comparison in either direction. Refused: the filesystem root (`/`, a drive root on Windows), the
 * user's home directory and every directory that contains it (`/home`, `/Users`), the private
 * folders inside the home directory (see `isPrivateHomeFolder`; its other subfolders stay
 * allowed) and the POSIX system directories above.
 */
export function isDeniedRootDirectory(candidate: string): boolean {
  const lexical = path.resolve(candidate);
  const canonical = canonicalPath(candidate);
  const forms = lexical === canonical ? [canonical] : [lexical, canonical];

  if (forms.some(isFilesystemRoot)) return true;

  const homeForms = [path.resolve(os.homedir()), canonicalPath(os.homedir())];
  // The home directory, or a directory above it: either one exposes everything in it.
  if (forms.some((form) => homeForms.some((home) => isSameOrInside(form, home)))) return true;

  const canonicalHome = homeForms[1];
  const homeIsRoot = isFilesystemRoot(canonicalHome);
  if (!homeIsRoot) {
    // Each form is judged against the home form it is written in, so neither a symlink that
    // points into a private folder nor a path spelled through one is accepted.
    const inPrivateFolder = forms.some((form) =>
      homeForms.some((home) => isSameOrInside(home, form) && isPrivateHomeFolder(home, form))
    );
    if (inPrivateFolder) return true;
  }

  if (process.platform === "win32") return false;

  if (!homeIsRoot && isSameOrInside(canonicalHome, canonical)) {
    return false;
  }

  return POSIX_SYSTEM_DIRECTORIES.some((dir) => {
    const dirForms = [dir, canonicalPath(dir)];
    return dirForms.some((dirForm) => forms.some((form) => isSameOrInside(dirForm, form)));
  });
}
