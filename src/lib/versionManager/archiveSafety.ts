/**
 * Validation helpers for extracting downloaded release archives.
 *
 * #23705: archive members must never be able to write outside the extraction
 * directory (zip-slip / tar-slip). Release archives are treated as untrusted:
 * only regular files and directories are accepted, every member name must stay
 * relative and inside the destination, and tar headers are parsed directly so
 * verbose `tar -tv` text or unsupported metadata cannot hide a member.
 */

import fs from "node:fs/promises";
import { createReadStream } from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { Readable } from "node:stream";
import { createGunzip, type Gunzip } from "node:zlib";

const execFileAsync = promisify(execFile);
const MAX_LISTING_BUFFER = 32 * 1024 * 1024;
const TAR_BLOCK_SIZE = 512;
/** GNU long-name and PAX headers are read whole; a path fits in 4 KiB, so this is generous. */
const MAX_TAR_METADATA_SIZE = 64 * 1024;
/** Release archives hold a handful of files. Metadata headers count towards the limit too. */
const MAX_TAR_HEADERS = 1_000;

/**
 * PAX keys that cannot change how the archive is framed or where names point.
 * `size`, `linkpath`, `GNU.sparse.*` and any unknown key are rejected so our
 * header walk cannot diverge from tar's.
 */
const PAX_METADATA_KEYS = new Set([
  "path",
  "mtime",
  "atime",
  "ctime",
  "uid",
  "gid",
  "uname",
  "gname",
  "comment",
]);

export type ArchiveLinkType = "symlink" | "hardlink";

export interface ArchiveMember {
  name: string;
  /** Link target for a link entry; release archives must not contain links. */
  linkName?: string;
  linkType?: ArchiveLinkType;
}

function isAbsoluteMemberPath(memberPath: string): boolean {
  return memberPath.startsWith("/") || memberPath.startsWith("//") || /^[A-Za-z]:/.test(memberPath);
}

function isPathInside(rootDir: string, candidate: string): boolean {
  const relative = path.relative(rootDir, candidate);
  return (
    relative === "" ||
    (relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative))
  );
}

function formatMember(name: string): string {
  const display = name.length > 200 ? `${name.slice(0, 200)}...` : name;
  return JSON.stringify(display);
}

function assertSafeMemberName(destDir: string, memberName: string, archivePath: string): void {
  const label = path.basename(archivePath);
  const escapeMessage = `Unsafe archive member ${formatMember(memberName)} in ${label} escapes the extraction directory`;
  if (!memberName || memberName.includes("\0") || memberName.includes("\\")) {
    throw new Error(`Unsafe archive member ${formatMember(memberName)} in ${label}`);
  }
  if (isAbsoluteMemberPath(memberName)) throw new Error(escapeMessage);
  if (memberName.split("/").includes("..")) throw new Error(escapeMessage);
  const root = path.resolve(destDir);
  const resolved = path.resolve(root, memberName);
  if (!isPathInside(root, resolved)) throw new Error(escapeMessage);
}

/**
 * Rejects archive members that escape `destDir` and every link entry. Release
 * archives for these binaries contain only files and directories, so refusing
 * links removes symlink-chain and hardlink-root ambiguities entirely.
 */
export function validateArchiveMembers(
  members: ArchiveMember[],
  destDir: string,
  archivePath: string
): void {
  const label = path.basename(archivePath);
  for (const member of members) {
    assertSafeMemberName(destDir, member.name, archivePath);
    if (member.linkName !== undefined || member.linkType !== undefined) {
      throw new Error(
        `Unsafe archive link ${formatMember(member.name)} -> ${formatMember(member.linkName ?? "")} in ${label} is not allowed in release archives`
      );
    }
  }
}

/**
 * Walks the extracted tree and rejects any symlink. Zip listings do not expose
 * symlink targets; refusing every symlink (including chains) closes the gap and
 * removes any escaping link before failing.
 */
export async function validateExtractedTree(rootDir: string): Promise<void> {
  const root = path.resolve(rootDir);
  let firstUnsafeLink: string | null = null;

  async function walk(dir: string): Promise<void> {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const stat = await fs.lstat(fullPath);
      if (stat.isSymbolicLink()) {
        const target = await fs.readlink(fullPath);
        // Remove every link before failing so a later install attempt can never
        // discover or follow one, even in a symlink chain.
        await fs.rm(fullPath, { force: true });
        firstUnsafeLink ??= `Unsafe archive symlink ${formatMember(path.relative(root, fullPath))} -> ${formatMember(target)} is not allowed in extracted releases`;
      } else if (stat.isDirectory()) {
        await walk(fullPath);
      }
    }
  }

  await walk(root);
  if (firstUnsafeLink) throw new Error(firstUnsafeLink);
}

class TarStream {
  private readonly source: Readable;
  private readonly gunzip: Gunzip;
  private readonly iterator: AsyncIterator<Buffer>;
  private pending: Buffer = Buffer.alloc(0);
  private ended = false;

  constructor(archivePath: string) {
    this.source = createReadStream(archivePath);
    this.gunzip = createGunzip();
    // pipe() does not forward source errors; without this an unreadable archive
    // raises an unhandled stream error instead of rejecting the extraction.
    this.source.on("error", (error) => this.gunzip.destroy(error));
    this.source.pipe(this.gunzip);
    this.iterator = (this.gunzip as AsyncIterable<Buffer>)[Symbol.asyncIterator]();
  }

  private async fill(size: number): Promise<boolean> {
    while (this.pending.length < size && !this.ended) {
      const { value, done } = await this.iterator.next();
      if (done) {
        this.ended = true;
      } else if (value.length > 0) {
        this.pending = this.pending.length > 0 ? Buffer.concat([this.pending, value]) : value;
      }
    }
    return this.pending.length >= size;
  }

  async readBlock(): Promise<Buffer | null> {
    if (!(await this.fill(TAR_BLOCK_SIZE))) {
      if (this.pending.length > 0) throw new Error("truncated tar archive");
      return null;
    }
    const block = this.pending.subarray(0, TAR_BLOCK_SIZE);
    this.pending = this.pending.subarray(TAR_BLOCK_SIZE);
    return block;
  }

  async read(size: number): Promise<Buffer> {
    if (size === 0) return Buffer.alloc(0);
    if (!(await this.fill(size))) throw new Error("truncated tar archive");
    const data = this.pending.subarray(0, size);
    this.pending = this.pending.subarray(size);
    return data;
  }

  async skip(size: number): Promise<void> {
    let remaining = size;
    while (remaining > 0) {
      const step = Math.min(remaining, 64 * 1024);
      await this.read(step);
      remaining -= step;
    }
  }

  close(): void {
    this.source.destroy();
    this.gunzip.destroy();
  }
}

function readTarString(block: Buffer, offset: number, length: number): string {
  const end = block.indexOf(0, offset);
  const sliceEnd = end === -1 || end > offset + length ? offset + length : end;
  return block.toString("utf8", offset, sliceEnd);
}

function readTarNumber(block: Buffer, offset: number, length: number): number {
  // A leading high bit means base-256 (huge or negative values); reject it so
  // the validator cannot disagree with tar about where the next header starts.
  if ((block[offset] & 0x80) !== 0) {
    throw new Error("Unsupported tar numeric header encoding");
  }
  const text = readTarString(block, offset, length).trim();
  if (text === "") return 0;
  if (!/^[0-7]+$/.test(text)) throw new Error("Invalid tar numeric header field");
  const value = Number.parseInt(text, 8);
  if (!Number.isSafeInteger(value)) throw new Error("Tar header value out of range");
  return value;
}

function tarChecksumOk(block: Buffer): boolean {
  const storedText = readTarString(block, 148, 8).trim();
  if (!/^[0-7]+$/.test(storedText)) return false;
  let sum = 0;
  for (let i = 0; i < TAR_BLOCK_SIZE; i++) {
    sum += i >= 148 && i < 156 ? 0x20 : block[i];
  }
  return sum === Number.parseInt(storedText, 8);
}

function paddingFor(size: number): number {
  return (TAR_BLOCK_SIZE - (size % TAR_BLOCK_SIZE)) % TAR_BLOCK_SIZE;
}

function isZeroBlock(block: Buffer): boolean {
  for (const byte of block) if (byte !== 0) return false;
  return true;
}

function parsePaxRecords(data: Buffer, archivePath: string): Record<string, string> {
  const label = path.basename(archivePath);
  const records: Record<string, string> = {};
  let offset = 0;
  while (offset < data.length) {
    const space = data.indexOf(0x20, offset);
    if (space === -1) {
      throw new Error(`Unable to validate archive ${label}: malformed PAX header`);
    }
    const length = Number.parseInt(data.toString("ascii", offset, space), 10);
    if (
      !Number.isInteger(length) ||
      length <= space - offset + 1 ||
      offset + length > data.length ||
      data[offset + length - 1] !== 0x0a
    ) {
      throw new Error(`Unable to validate archive ${label}: malformed PAX record`);
    }
    const record = data.toString("utf8", space + 1, offset + length - 1);
    const eq = record.indexOf("=");
    if (eq <= 0) {
      throw new Error(`Unable to validate archive ${label}: malformed PAX record`);
    }
    const key = record.slice(0, eq);
    if (!PAX_METADATA_KEYS.has(key)) {
      throw new Error(
        `Unsafe archive PAX header key ${formatMember(key)} in ${label} is not allowed`
      );
    }
    if (Object.hasOwn(records, key)) {
      throw new Error(`Unsafe archive PAX header repeats key ${formatMember(key)} in ${label}`);
    }
    records[key] = record.slice(eq + 1);
    offset += length;
  }
  return records;
}

interface TarHeaderFields {
  type: string;
  size: number;
  /** Every way tar can read the ustar name fields; blank readings are left out. */
  names: string[];
}

function parseTarHeader(header: Buffer, archivePath: string): TarHeaderFields {
  if (!tarChecksumOk(header)) {
    throw new Error(
      `Unable to validate archive ${path.basename(archivePath)}: invalid tar header checksum`
    );
  }
  // Not "ascii", which drops the high bit: an unknown type such as 0xf8 would read as "x".
  const rawType = header.toString("latin1", 156, 157);
  const type = rawType === "" || rawType === "\0" ? "0" : rawType;
  const size = readTarNumber(header, 124, 12);
  const prefix = readTarString(header, 345, 155);
  const name = readTarString(header, 0, 100);
  // Only POSIX headers have a prefix; tar ignores those bytes in the older formats.
  const names = [name, prefix ? `${prefix}/${name}` : ""].filter(Boolean);
  return { type, size, names };
}

function assertHeaderCount(count: number, label: string): void {
  if (count > MAX_TAR_HEADERS) {
    throw new Error(`Unsafe archive ${label}: more than ${MAX_TAR_HEADERS} tar headers`);
  }
}

/**
 * Checks a file or directory header and returns every name the member carries.
 *
 * Tar reads no data for a directory, and some versions take a regular file whose name ends in "/"
 * as one. Data declared there would hide the next headers from this walk but not from tar.
 */
function readMemberNames(
  { type, size, names }: TarHeaderFields,
  declaredNames: string[],
  label: string
): string[] {
  if (type !== "0" && type !== "5") {
    throw new Error(
      `Unsafe archive entry type ${formatMember(type)} in ${label} is not allowed in release archives`
    );
  }
  const all = [...declaredNames, ...names];
  // Some writers leave the ustar name blank when only the override can hold it. With no name at
  // all, the blank one is returned so that validation refuses it.
  if (all.length === 0) return [""];
  if (size > 0 && (type === "5" || all.some((name) => name.endsWith("/")))) {
    throw new Error(`Unsafe archive directory ${formatMember(all[0])} in ${label} declares data`);
  }
  return all;
}

/**
 * Reads a GNU long-name or PAX header and adds the name it declares for the next
 * member, if any. Returns false for every other entry type.
 */
async function readTarMetadataEntry(
  type: string,
  size: number,
  stream: TarStream,
  archivePath: string,
  declaredNames: string[]
): Promise<boolean> {
  if (type !== "L" && type !== "x") return false;
  if (size > MAX_TAR_METADATA_SIZE) {
    throw new Error(
      `Unsafe archive metadata header in ${path.basename(archivePath)}: ${size} bytes exceeds the ${MAX_TAR_METADATA_SIZE} byte limit`
    );
  }
  const data = await stream.read(size);
  await stream.skip(paddingFor(size));
  const declared =
    type === "L"
      ? data.toString("utf8").replace(/\0.*$/s, "")
      : parsePaxRecords(data, archivePath).path;
  if (declared !== undefined) declaredNames.push(declared);
  return true;
}

/**
 * Parses tar headers directly. Only regular files, directories, GNU long names
 * and local PAX metadata headers are accepted; symlinks, hardlinks, devices,
 * sparse files, global PAX headers and every unknown type fail closed.
 *
 * One member can carry several names (ustar, GNU long name, PAX path) and tar
 * implementations differ on which one wins, so every declared name is returned.
 */
async function listTarMembers(archivePath: string): Promise<ArchiveMember[]> {
  const label = path.basename(archivePath);
  const stream = new TarStream(archivePath);
  const members: ArchiveMember[] = [];
  let declaredNames: string[] = [];
  let headerCount = 0;

  try {
    while (true) {
      const header = await stream.readBlock();
      if (!header) break;
      if (isZeroBlock(header)) {
        const next = await stream.readBlock();
        if (next && !isZeroBlock(next)) {
          throw new Error(`Unable to validate archive ${label}: data after tar end marker`);
        }
        break;
      }

      assertHeaderCount(++headerCount, label);
      const fields = parseTarHeader(header, archivePath);
      const { type, size } = fields;
      if (await readTarMetadataEntry(type, size, stream, archivePath, declaredNames)) continue;
      members.push(...readMemberNames(fields, declaredNames, label).map((name) => ({ name })));
      declaredNames = [];
      await stream.skip(size + paddingFor(size));
    }
  } finally {
    stream.close();
  }
  return members;
}

function splitLines(output: string): string[] {
  if (!output) return [];
  return output.split(/\r?\n/).filter((line) => line.length > 0);
}

/**
 * #5590: Windows has no `unzip` on the system PATH — it only ships inside Git for
 * Windows' `usr/bin`, which Node's `spawn` PATH never sees, so `execFile("unzip")`
 * fails with `spawn unzip ENOENT`. Use PowerShell's built-in `Expand-Archive`
 * there (present on every supported Windows; this is the install path for the
 * Node-24-only embedded services). `execFileAsync` uses no shell, so the paths are
 * a single argument and are not shell-interpreted; the `''` escaping covers the
 * PowerShell `-Command` string and `-LiteralPath` prevents wildcard expansion.
 */
export function buildExtractZipCommand(
  platform: NodeJS.Platform,
  archivePath: string,
  destDir: string
): { command: string; args: string[] } {
  if (platform === "win32") {
    const src = archivePath.replace(/'/g, "''");
    const dst = destDir.replace(/'/g, "''");
    return {
      command: "powershell",
      args: [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        `Expand-Archive -LiteralPath '${src}' -DestinationPath '${dst}' -Force`,
      ],
    };
  }
  return { command: "unzip", args: ["-o", archivePath, "-d", destDir] };
}

function buildListZipCommand(
  platform: NodeJS.Platform,
  archivePath: string
): { command: string; args: string[] } {
  if (platform === "win32") {
    const src = archivePath.replace(/'/g, "''");
    return {
      command: "powershell",
      args: [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false } catch { }; " +
          "Add-Type -AssemblyName System.IO.Compression.FileSystem; " +
          "$archive = [System.IO.Compression.ZipFile]::OpenRead('" +
          src +
          "'); try { $archive.Entries | ForEach-Object { $_.FullName } } finally { $archive.Dispose() }",
      ],
    };
  }
  return { command: "unzip", args: ["-Z1", archivePath] };
}

/**
 * Windows PowerShell writes UTF-16LE to a redirected stdout even after the
 * console-encoding assignment, while POSIX tools write UTF-8. Decode whichever
 * shape actually arrived instead of trusting the process default.
 */
function decodeListingOutput(output: Buffer): string {
  const text = output.includes(0) ? output.toString("utf16le") : output.toString("utf8");
  return text.replace(/^\uFEFF/, "");
}

async function listZipMembers(
  archivePath: string,
  platform: NodeJS.Platform
): Promise<ArchiveMember[]> {
  const { command, args } = buildListZipCommand(platform, archivePath);
  if (platform === "win32") {
    const { stdout } = await execFileAsync(command, args, {
      maxBuffer: MAX_LISTING_BUFFER,
      encoding: "buffer",
    });
    const names = splitLines(decodeListingOutput(stdout));
    return names.map((name) => ({ name }));
  }
  const { stdout } = await execFileAsync(command, args, { maxBuffer: MAX_LISTING_BUFFER });
  const names = splitLines(stdout.replace(/^\uFEFF/, ""));
  return names.map((name) => ({ name }));
}

/**
 * Validates the archive member list, extracts a `.tar.gz`, and verifies the
 * extracted tree contains no links.
 */
export async function extractTarGzSafely(archivePath: string, destDir: string): Promise<void> {
  const members = await listTarMembers(archivePath);
  validateArchiveMembers(members, destDir, archivePath);
  try {
    await execFileAsync("tar", ["xzf", archivePath, "-C", destDir]);
  } catch (error) {
    await cleanupExtractedLinks(destDir);
    throw error;
  }
  await validateExtractedTree(destDir);
}

/** Removes any link a failed extractor already created, without masking its error. */
async function cleanupExtractedLinks(destDir: string): Promise<void> {
  try {
    await validateExtractedTree(destDir);
  } catch {
    // The sweep removes every symlink before it throws; the extractor error is
    // the one the caller needs to see.
  }
}

/**
 * Validates the archive member list, extracts a `.zip` with the platform's
 * extractor, and verifies the extracted tree contains no links.
 */
export async function extractZipSafely(
  archivePath: string,
  destDir: string,
  platform: NodeJS.Platform
): Promise<void> {
  const members = await listZipMembers(archivePath, platform);
  validateArchiveMembers(members, destDir, archivePath);
  const { command, args } = buildExtractZipCommand(platform, archivePath, destDir);
  try {
    await execFileAsync(command, args);
  } catch (error) {
    await cleanupExtractedLinks(destDir);
    throw error;
  }
  await validateExtractedTree(destDir);
}
