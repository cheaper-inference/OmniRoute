import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import type { PendingStencilRotation } from "@omniroute/open-sse/utils/registeredConnectionStore.ts";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { DATA_DIR, getDbInstance, isCloud } from "../core";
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
const retiredKey = Symbol.for("omniroute.retiredStencilRotations");
const shared = globalThis as typeof globalThis & {
  [memoryKey]?: Map<string, PendingStencilRotation>;
  [retiredKey]?: Map<string, string>;
};
const memory = (shared[memoryKey] ??= new Map<string, PendingStencilRotation>());
const retired = (shared[retiredKey] ??= new Map<string, string>());
const directory = join(DATA_DIR, "stencil-rotations");
const owners =
  "FROM provider_connections WHERE provider IN ('stencil', 'omp-pass') AND auth_type = 'oauth'";

function recoveryPath(id: string) {
  return join(directory, opaqueTokenFingerprint(id));
}

// A failed unlink retires this file, not its pathname. A different process
// can atomically publish a newer journal at the same path before we retry.
function retireFile(path: string, expected?: string): boolean {
  const stat = fs.lstatSync(path, { bigint: true, throwIfNoEntry: false });
  if (!stat?.isFile()) {
    retired.delete(path);
    return false;
  }
  const identity = `${stat.dev}:${stat.ino}:${stat.mtimeNs}:${stat.size}`;
  if (expected && identity !== expected) {
    retired.delete(path);
    return false;
  }
  try {
    fs.rmSync(path, { force: true });
    retired.delete(path);
  } catch {
    retired.set(path, identity);
  }
  return true;
}

// A crash can separate the committed SQL deletion from file removal. Take
// the directory snapshot first, then require a successful ownership query.
// An unreadable journal for a live account must be preserved, never guessed at.
export function reconcileStencilRotations() {
  if (isCloud) return;
  const paths = new Set<string>();
  for (const records of [memory, retired]) {
    for (const path of records.keys()) {
      if (dirname(path) === directory) paths.add(path);
    }
  }
  if (fs.lstatSync(directory, { throwIfNoEntry: false })?.isDirectory()) {
    for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
      if (file.isFile() && /^[a-f0-9]{64}$/.test(file.name)) paths.add(join(directory, file.name));
    }
  }
  if (!paths.size) return;
  const rows = getDbInstance().prepare<{ id: string }>(`SELECT id ${owners}`).all();
  const live = new Set(rows.map(({ id }) => recoveryPath(id)));
  for (const path of paths) {
    if (!live.has(path)) {
      memory.delete(path);
      retireFile(path);
    } else if (retired.has(path)) {
      retireFile(path, retired.get(path));
    }
  }
}

export const stencilRecovery = {
  save(grant: PendingStencilRotation) {
    const { connectionId } = grant;
    const path = recoveryPath(connectionId);
    try {
      // A rotation dispatched before deletion can finish after the delete hook.
      if (!getDbInstance().prepare(`SELECT 1 ${owners} AND id = ?`).get(connectionId)) return;
    } catch {
      // A DB outage is not a deletion. Preserve the grant and reconcile later.
    }
    memory.set(path, grant);
    if (isCloud || !isEncryptionEnabled()) return;
    const temporary = `${path}.${randomUUID()}.tmp`;
    try {
      // encrypt() may return its input on failure. Never publish it in that case.
      const encrypted = encrypt(JSON.stringify(grant));
      if (!encrypted || !looksEncrypted(encrypted)) return;
      fs.mkdirSync(directory, { recursive: true, mode: DB_SECRET_DIR_MODE });
      fs.writeFileSync(temporary, encrypted, { flag: "wx", mode: DB_SECRET_FILE_MODE, flush: true });
      fs.renameSync(temporary, path);
      retired.delete(path);
      memory.delete(path);
    } catch {
      // A read-only or full volume must not lose the in-process copy.
      try {
        fs.rmSync(temporary, { force: true });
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
      const previous = retired.get(path);
      if (previous && retireFile(path, previous)) return undefined;
      const encrypted = fs.readFileSync(path, "utf8");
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
      if (!isCloud) retireFile(path);
    } catch {
      // A failed version check is not permission to suppress an unreadable journal.
    }
  },
};
