import { z } from "zod";
import type { ChatScope } from "./chatThread";
import { DAY, type Archive } from "./threadArchive";

const prefix = "omniroute:playground:v1:";
type Bucket = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type LockService = {
  request: (
    key: string,
    opts: { ifAvailable: true },
    body: (lock: object | null) => Promise<void>
  ) => Promise<unknown>;
};
const encoder = new TextEncoder();
const envelope = z.object({
  revision: z.number().int().positive(),
  expires: z.number().int().positive(),
  nonce: z.string(),
  data: z.string(),
});

export function archiveLog(
  level: "debug" | "info" | "warn" | "error",
  event: "opened" | "saved" | "busy" | "removed" | "unavailable"
) {
  console[level](
    new Date().toISOString(),
    level === "warn" ? "WARNING" : level.toUpperCase(),
    "Playground storage",
    event
  );
}
function encode(bytes: Uint8Array) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 4096)
    binary += String.fromCharCode(...bytes.subarray(i, i + 4096));
  return btoa(binary);
}
function decode(value: string) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

// Let the browser release the lock if a tab crashes. A second tab can never inherit its run.
export function acquireLease(manager: LockService, key: string): Promise<null | (() => void)> {
  return new Promise((resolve, reject) => {
    manager
      .request(key, { ifAvailable: true }, async (lock) => {
        if (!lock) {
          resolve(null);
          return;
        }
        await new Promise<void>((release) => resolve(release));
      })
      .catch(reject);
  });
}

async function retireExpired(storage: Storage, key: string) {
  if (!globalThis.navigator?.locks) return;
  const release = await acquireLease(navigator.locks, key);
  if (!release) return;
  try {
    const raw = storage.getItem(key);
    if (raw && envelope.parse(JSON.parse(raw)).expires <= Date.now()) storage.removeItem(key);
  } finally {
    release();
  }
}
export function savedProviders(storage: Storage) {
  const providers = new Set<string>();
  for (let i = storage.length - 1; i >= 0; i--) {
    const key = storage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const provider = key.slice(prefix.length).split(":")[0];
    if (!/^[a-zA-Z0-9_.-]{1,120}$/.test(provider)) continue;
    try {
      const value = envelope.parse(JSON.parse(storage.getItem(key) ?? "null"));
      if (value.expires <= Date.now())
        void retireExpired(storage, key).catch(() => archiveLog("warn", "unavailable"));
      else providers.add(provider);
    } catch {
      archiveLog("warn", "unavailable");
    }
  }
  return [...providers];
}

// The opaque dashboard and account bindings are returned only after session verification.
// Different domain labels keep the persisted slot name independent of the encryption key.
async function vaultIdentity(scope: ChatScope) {
  const seed = JSON.stringify([
    scope.ownerId,
    scope.provider,
    scope.connectionId,
    scope.accountId,
    scope.profileId,
  ]);
  const digest = (label: string) => crypto.subtle.digest("SHA-256", encoder.encode(label + seed));
  const key = prefix + scope.provider + ":" + encode(new Uint8Array(await digest("slot")));
  const cipher = await crypto.subtle.importKey("raw", await digest("archive"), "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
  return { key, cipher };
}
export async function openVault(storage: Bucket, scope: ChatScope) {
  const { key, cipher } = await vaultIdentity(scope);
  let revision = 0;
  const current = () => {
    const raw = storage.getItem(key);
    return raw === null ? null : envelope.parse(JSON.parse(raw));
  };
  function assertCurrent() {
    if ((current()?.revision ?? 0) !== revision) throw Error("A newer version exists.");
  }
  function aad(count: number, expires: number) {
    return encoder.encode(JSON.stringify([key, count, expires]));
  }
  return {
    key,
    async read(): Promise<Archive | null> {
      const value = current();
      if (!value) return null;
      if (value.expires <= Date.now()) {
        // read() runs under the slot lease. Retire the expired revision before the first replacement.
        storage.removeItem(key);
        revision = 0;
        return null;
      }
      const plain = await crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv: decode(value.nonce),
          additionalData: aad(value.revision, value.expires),
        },
        cipher,
        decode(value.data)
      );
      const archive = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(plain));
      revision = value.revision;
      return archive;
    },
    async write(archive: Archive) {
      const next = revision + 1;
      const expires = Date.now() + 7 * DAY;
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const bytes = encoder.encode(JSON.stringify(archive));
      if (bytes.byteLength > 2_000_000) throw Error("Archive too large.");
      const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv, additionalData: aad(next, expires) },
        cipher,
        bytes
      );
      assertCurrent();
      if (next !== revision + 1) throw Error("Concurrent update.");
      // One synchronous storage replacement. A quota failure leaves the prior revision intact.
      storage.setItem(
        key,
        JSON.stringify({
          revision: next,
          expires,
          nonce: encode(iv),
          data: encode(new Uint8Array(encrypted)),
        })
      );
      revision = next;
      archiveLog("debug", "saved");
    },
    async remove() {
      assertCurrent();
      storage.removeItem(key);
      revision = 0;
      archiveLog("info", "removed");
    },
  };
}
export type Vault = Awaited<ReturnType<typeof openVault>>;
