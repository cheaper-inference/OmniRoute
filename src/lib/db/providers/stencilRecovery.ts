import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { basename, dirname, join } from "node:path";
import { z } from "zod";
import type { PendingStencilRotation } from "@omniroute/open-sse/utils/registeredConnectionStore.ts";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { stencilGrantVersion } from "@omniroute/open-sse/services/tokenRefresh/stencilRotation.ts";
import { DATA_DIR, getDbInstance, isCloud } from "../core";
import {
  decrypt,
  decryptConnectionFields,
  encrypt,
  isEncryptionEnabled,
  looksEncrypted,
} from "../encryption";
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

// Bare hashes are legacy journals. New writers publish once to a unique
// generation, so a pending unlink never targets a later writer's pathname.
const journalName = /^([a-f0-9]{64})(?:\.[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})?$/;

function journalPaths(owner?: string): string[] {
  const stat = fs.lstatSync(directory, { throwIfNoEntry: false });
  if (!stat) return [];
  if (!stat.isDirectory()) throw new Error("Invalid OMP Pass journal directory");
  const paths: string[] = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const match = journalName.exec(entry.name);
    if (entry.isFile() && match && (!owner || match[1] === owner)) {
      paths.push(join(directory, entry.name));
    }
  }
  return paths;
}

function retireFile(path: string, expected?: string): void {
  const stat = fs.lstatSync(path, { bigint: true, throwIfNoEntry: false });
  if (!stat?.isFile()) {
    retired.delete(path);
    return;
  }
  const identity = `${stat.dev}:${stat.ino}:${stat.mtimeNs}:${stat.size}`;
  if (expected && identity !== expected) {
    retired.delete(path);
    return;
  }
  try {
    fs.rmSync(path, { force: true });
    retired.delete(path);
  } catch {
    retired.set(path, identity);
  }
}

function readGrant(path: string, id: string): PendingStencilRotation | undefined {
  try {
    const encrypted = fs.readFileSync(path, "utf8");
    const plaintext = looksEncrypted(encrypted) && decrypt(encrypted, { quiet: true });
    const grant = plaintext && pendingGrant.parse(JSON.parse(plaintext));
    if (grant && grant.connectionId === id) return grant;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
  }
  throw new Error("Could not read pending OMP Pass rotation");
}

// If a process stopped between commit and cleanup, the old record can coexist
// with a pending successor. Only the stored pair establishes the next version.
function selectGrant(id: string, grants: PendingStencilRotation[]) {
  if (grants.length < 2) return grants[0];
  const row = getDbInstance()
    .prepare<{ accessToken: string | null; refreshToken: string }>(
      `SELECT access_token AS accessToken, refresh_token AS refreshToken ${owners} AND id = ?`
    )
    .get(id);
  if (!row) throw new Error("OMP Pass connection no longer available");
  const current = decryptConnectionFields(row);
  if (!current.refreshToken) throw new Error("Cannot verify OMP Pass journal ownership");
  const version = stencilGrantVersion(current);
  const pending = grants.filter((grant) => grant.version === version);
  if (
    pending.some(
      (grant) =>
        grant.accessToken !== pending[0].accessToken || grant.refreshToken !== pending[0].refreshToken
    )
  ) {
    throw new Error("Conflicting OMP Pass rotations for the same credential");
  }
  return (
    pending[0] ??
    grants.find(
      (grant) => grant.accessToken === current.accessToken && grant.refreshToken === current.refreshToken
    ) ??
    grants[0]
  );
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
  for (const path of journalPaths()) paths.add(path);
  if (!paths.size) return;
  const rows = getDbInstance().prepare<{ id: string }>(`SELECT id ${owners}`).all();
  const live = new Set(rows.map(({ id }) => opaqueTokenFingerprint(id)));
  for (const path of paths) {
    if (!live.has(basename(path).split(".")[0])) {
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
    const generation = `${path}.${randomUUID()}`;
    const temporary = `${generation}.tmp`;
    try {
      // encrypt() may return its input on failure. Never publish it in that case.
      const encrypted = encrypt(JSON.stringify(grant));
      if (!encrypted || !looksEncrypted(encrypted)) return;
      fs.mkdirSync(directory, { recursive: true, mode: DB_SECRET_DIR_MODE });
      fs.writeFileSync(temporary, encrypted, { flag: "wx", mode: DB_SECRET_FILE_MODE, flush: true });
      fs.renameSync(temporary, generation);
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
    // Retry first, then enumerate: a publisher may win while the unlink is in progress.
    for (const [file, identity] of retired) {
      if (file === path || file.startsWith(`${path}.`)) retireFile(file, identity);
    }
    const grants: PendingStencilRotation[] = [];
    for (const file of journalPaths(basename(path))) {
      if (retired.has(file)) continue;
      const grant = readGrant(file, id);
      if (grant) grants.push(grant);
    }
    return selectGrant(id, grants);
  },

  clear(id: string, version?: string) {
    const path = recoveryPath(id);
    try {
      if (!version || memory.get(path)?.version === version) memory.delete(path);
      if (isCloud) return;
      for (const file of journalPaths(basename(path))) {
        if (version && readGrant(file, id)?.version !== version) continue;
        retireFile(file);
      }
    } catch {
      // A failed version check is not permission to suppress an unreadable journal.
    }
  },
};
