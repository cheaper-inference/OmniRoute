import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

function rejectConfigSymlink(configPath: string): void {
  try {
    if (fs.lstatSync(configPath).isSymbolicLink()) {
      throw new Error(`Refusing to read symbolic link at CLI config path: ${configPath}`);
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

/** Read an existing CLI config without following a final-path symbolic link. */
export function readPrivateConfigFile(configPath: string): string {
  rejectConfigSymlink(configPath);
  try {
    return fs.readFileSync(configPath, {
      encoding: "utf8",
      flag: fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW,
    });
  } catch (error) {
    rejectConfigSymlink(configPath);
    throw error;
  }
}

/** Read valid UTF-8 bytes from one regular descriptor, bounded even if the file grows. */
export function readBoundedPrivateConfigFile(configPath: string, limit: number): string {
  rejectConfigSymlink(configPath);
  const fd = fs.openSync(
    configPath,
    fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK
  );
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.size > limit) throw new RangeError("Invalid config file size");
    const buffer = Buffer.alloc(stat.size + 1);
    let offset = 0;
    while (offset < buffer.length) {
      const read = fs.readSync(fd, buffer, offset, buffer.length - offset, null);
      if (!read) break;
      offset += read;
    }
    if (offset > stat.size) throw new RangeError("Config file grew during read");
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      buffer.subarray(0, offset)
    );
  } finally {
    fs.closeSync(fd);
  }
}

function assertConfigDestination(configPath: string) {
  try {
    const existing = fs.lstatSync(configPath);
    if (existing.isSymbolicLink())
      throw new Error("Refusing to write symbolic link at CLI config path");
    if (!existing.isFile()) throw new Error("CLI config destination must be a regular file");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

/** Atomically replace a CLI config without following a destination symlink. */
export function writePrivateConfigFile(
  configPath: string,
  content: string,
  checkBeforeReplace?: () => void
): void {
  assertConfigDestination(configPath);
  const directory = path.dirname(configPath);
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  const temporary = path.join(
    directory,
    `.${path.basename(configPath)}.${process.pid}.${randomBytes(8).toString("hex")}.tmp`
  );
  let descriptor: number | undefined;

  try {
    descriptor = fs.openSync(
      temporary,
      fs.constants.O_CREAT | fs.constants.O_EXCL | fs.constants.O_WRONLY | fs.constants.O_NOFOLLOW,
      0o600
    );
    fs.writeFileSync(descriptor, content, "utf8");
    // Set mode on our owned descriptor. chmod after rename could follow a link
    // introduced by another process between rename and chmod.
    fs.fchmodSync(descriptor, 0o600);
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    checkBeforeReplace?.();
    fs.renameSync(temporary, configPath);
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {}
    }
    try {
      fs.unlinkSync(temporary);
    } catch {}
    throw error;
  }
}

export class PrivateConfigRecoveryError extends Error {}

/** Retain crash recovery data without advertising undo until the native change has committed. */
export function writePrivateConfigWithBackup(
  backup: string,
  content: string,
  replace: () => void,
  recover: () => void
): void {
  const pending = `${backup}.pending-${randomBytes(8).toString("hex")}`;
  writePrivateConfigFile(pending, content);
  try {
    replace();
  } catch (error) {
    fs.unlinkSync(pending);
    throw error;
  }
  try {
    assertConfigDestination(backup);
    fs.renameSync(pending, backup);
  } catch (error) {
    try {
      recover();
    } catch (recoveryError) {
      throw new PrivateConfigRecoveryError("Could not save backup or recover the prior config", {
        cause: new AggregateError([error, recoveryError]),
      });
    }
    fs.unlinkSync(pending);
    throw error;
  }
}
