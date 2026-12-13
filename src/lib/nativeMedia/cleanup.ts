import { createHash, randomUUID } from "node:crypto";
import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { hostname } from "node:os";
import { join } from "node:path";
import { z } from "zod";
import {
  MediaError,
  removalConfirmed,
  type MediaRemoval,
  type MediaTarget,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { resolveWritableDataDir } from "@/lib/dataPaths";
import { isDraining } from "@/lib/gracefulShutdown";
import { decrypt, encrypt, isEncryptionEnabled, looksEncrypted } from "@/lib/db/encryption";
import * as log from "@/sse/utils/logger";

const fileId = z.string().regex(/^[A-Za-z0-9_-]{1,180}$/);
const record = z.strictObject({ version: z.literal(1), scope: z.string(), id: fileId });
const name = /^(\d{1,10})-([a-f0-9-]{36})$/;
const pathFor = (dir: string, pid: number) => join(dir, pid + "-" + randomUUID());

function unavailable(): never {
  throw new MediaError(
    "unavailable",
    "Secure temporary file cleanup is unavailable. Check storage encryption.",
    503
  );
}

function abandoned(pid: number) {
  if (pid === 0) return true; // An explicit failed cleanup, independent of process lifetime.
  if (pid > 2147483647) return false;
  try {
    process.kill(pid, 0);
    return false;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "ESRCH";
  }
}

function receiptScope(target: MediaTarget): string {
  return createHash("sha256")
    .update(JSON.stringify([hostname(), target]))
    .digest("base64url");
}

/** Only a provider-issued ID and a scope digest survive a crash. Recovery must
 * use the same authorized route, including the owner, fence and DELETE template. */
export class PendingMediaCleanup {
  private readonly dir = join(resolveWritableDataDir(), "native-media-cleanup");
  private readonly held = new Map<string, string>();
  private readonly scope: string;
  constructor(target: MediaTarget) {
    this.scope = receiptScope(target);
  }

  matches(target: MediaTarget): boolean {
    return this.scope === receiptScope(target);
  }

  ensure() {
    if (!isEncryptionEnabled()) unavailable();
    mkdirSync(this.dir, { mode: 0o700, recursive: true });
    if (!lstatSync(this.dir).isDirectory()) unavailable();
  }

  remember(id: string) {
    this.ensure();
    if (!fileId.safeParse(id).success || this.held.has(id)) unavailable();
    const sealed = encrypt(JSON.stringify({ version: 1, scope: this.scope, id }));
    if (!sealed || !looksEncrypted(sealed)) unavailable();
    const path = pathFor(this.dir, process.pid);
    writeFileSync(path, sealed, { flag: "wx", mode: 0o600, flush: true, encoding: "utf8" });
    this.held.set(id, path);
  }

  settle(id: string, outcome: MediaRemoval | void) {
    const path = this.held.get(id);
    if (!path) return;
    if (removalConfirmed(outcome)) unlinkSync(path);
    else renameSync(path, pathFor(this.dir, 0));
    this.held.delete(id);
  }

  private claim(entry: string) {
    const match = name.exec(entry);
    if (!match || !z.uuidv4().safeParse(match[2]).success || !abandoned(Number(match[1]))) return;
    const path = join(this.dir, entry);
    const info = lstatSync(path, { throwIfNoEntry: false });
    if (!info?.isFile() || info.nlink !== 1 || info.size > 4096) return;
    const sealed = readFileSync(path, "utf8");
    if (!looksEncrypted(sealed)) return;
    const text = decrypt(sealed, { quiet: true });
    if (!text) return;
    const parsed = record.safeParse(JSON.parse(text));
    if (!parsed.success || parsed.data.scope !== this.scope || this.held.has(parsed.data.id))
      return;
    const mine = pathFor(this.dir, process.pid);
    renameSync(path, mine);
    this.held.set(parsed.data.id, mine);
    return parsed.data.id;
  }

  async recover(
    remove: (id: string) => Promise<MediaRemoval | void>,
    signal?: AbortSignal
  ): Promise<void> {
    if (signal?.aborted || isDraining()) return;
    this.ensure();
    let attempts = 0;
    for (const entry of readdirSync(this.dir)) {
      if (attempts >= 8 || signal?.aborted || isDraining()) break;
      try {
        const id = this.claim(entry);
        if (!id) continue;
        attempts++;
        await this.retry(id, remove);
      } catch {
        log.warn("NATIVE_MEDIA", "Temporary provider cleanup remains pending");
      }
    }
  }

  private async retry(id: string, remove: (id: string) => Promise<MediaRemoval | void>) {
    let outcome: MediaRemoval | void = "uncertain";
    try {
      outcome = await remove(id);
      if (!removalConfirmed(outcome))
        log.warn("NATIVE_MEDIA", "The provider did not confirm temporary file removal");
    } finally {
      this.settle(id, outcome);
    }
  }
}
