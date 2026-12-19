import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import type { PendingStencilRotation } from "@omniroute/open-sse/utils/registeredConnectionStore.ts";
import { DATA_DIR, isCloud } from "../core";
import { decrypt, encrypt, isEncryptionEnabled, looksEncrypted } from "../encryption";
import { DB_SECRET_DIR_MODE, DB_SECRET_FILE_MODE } from "../filePermissions";

const pendingGrant = z.object({
  connectionId: z.string(),
  version: z.string(),
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  expiresAt: z.iso.datetime(),
});

// One outstanding grant per connection. If the data volume itself is unavailable
// or encryption is disabled, retain it in memory rather than writing plaintext.
const memoryKey = Symbol.for("omniroute.pendingStencilRotations");
const shared = globalThis as typeof globalThis & {
  [memoryKey]?: Map<string, PendingStencilRotation>;
};
const memory = (shared[memoryKey] ??= new Map<string, PendingStencilRotation>());

function recoveryPath(id: string) {
  const name = createHash("sha256").update(id).digest("hex");
  return join(DATA_DIR, "stencil-rotations", name);
}

export const stencilRecovery = {
  save(grant: PendingStencilRotation) {
    const { connectionId } = grant;
    const path = recoveryPath(connectionId);
    memory.set(path, grant);
    if (isCloud || !isEncryptionEnabled()) return;
    const temporary = `${path}.${randomUUID()}.tmp`;
    try {
      // encrypt() may return its input on failure. Never publish it in that case.
      const encrypted = encrypt(JSON.stringify(grant));
      if (!encrypted || !looksEncrypted(encrypted)) return;
      mkdirSync(join(DATA_DIR, "stencil-rotations"), { recursive: true, mode: DB_SECRET_DIR_MODE });
      writeFileSync(temporary, encrypted, { flag: "wx", mode: DB_SECRET_FILE_MODE, flush: true });
      renameSync(temporary, path);
      memory.delete(path);
    } catch {
      // A read-only or full volume must not lose the in-process copy.
      try {
        rmSync(temporary, { force: true });
      } catch {
        // The volume is unavailable even for cleanup.
      }
    }
  },

  load(id: string): PendingStencilRotation | undefined {
    const path = recoveryPath(id);
    const pending = memory.get(path);
    if (pending || isCloud) return pending;
    try {
      const encrypted = readFileSync(path, "utf8");
      const plaintext = looksEncrypted(encrypted) && decrypt(encrypted, { quiet: true });
      const grant = plaintext && pendingGrant.parse(JSON.parse(plaintext));
      if (grant && grant.connectionId === id) return grant;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    }
    // An unreadable journal is not proof the stored refresh token is safe to use.
    throw new Error("Could not read pending OMP Pass rotation");
  },

  clear(id: string, version?: string) {
    const path = recoveryPath(id);
    try {
      // A late recovery must not erase a subsequent rotation of the same row.
      if (version && stencilRecovery.load(id)?.version !== version) return;
      memory.delete(path);
      if (!isCloud) rmSync(path, { force: true });
    } catch {
      // A leftover entry is fenced by the original credential version on read.
    }
  },
};
