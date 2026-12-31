import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  linkSync,
  rmdirSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { writePrivateFileAtomic } from "../private-file.mjs";
import { snapshotSchema, type GitHub, type Snapshot } from "./github.ts";
import { draftSchema, ensure, hash, key, pullNumber, type Draft } from "./schema.ts";

const pending = z.strictObject({
  version: z.literal(1),
  owner: z.string(),
  number: z.number(),
  confirmation: key,
  action: z.string(),
  draft: key.optional(),
  head: z.string(),
  created: z.string(),
});

function list(dir: string) {
  return existsSync(dir) ? readdirSync(dir).filter((file) => file.endsWith(".json")) : [];
}
function read(file: string): unknown {
  return JSON.parse(readFileSync(file, "utf8"));
}
function save(file: string, value: unknown) {
  writePrivateFileAtomic(file, JSON.stringify(value) + "\n");
}

// A reservation, its dispatch and the matching acknowledgement form one critical section.
// Never guess that a slow GitHub request has stopped or reclaim a live writer's lock.
function withReceiptLock(directory: string, operation: (lock: string) => void) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const lock = join(directory, ".receipt.lock");
  try {
    mkdirSync(lock, { mode: 0o700 });
  } catch (error) {
    ensure((error as NodeJS.ErrnoException).code !== "EEXIST", "busy");
    throw error;
  }
  try {
    operation(lock);
  } finally {
    rmdirSync(lock);
  }
}

function publishReceipt(lock: string, marker: string, value: z.infer<typeof pending>) {
  const staged = join(lock, "receipt.json");
  save(staged, value);
  try {
    // Link only a complete, fsynced private file. An existing receipt must never be replaced.
    linkSync(staged, marker);
  } finally {
    unlinkSync(staged);
  }
}

function cacheStorage(record: (number: number) => string, owner: string) {
  return {
    cache(number: number, snapshot: Snapshot) {
      save(join(record(number), "last-good.json"), { version: 1, owner, snapshot });
    },
    previous(number: number) {
      const file = join(record(number), "last-good.json");
      if (!existsSync(file)) return null;
      const value = z
        .object({ version: z.literal(1), owner: z.string(), snapshot: snapshotSchema })
        .parse(read(file));
      ensure(value.owner === owner && value.snapshot.pullRequest.number === number, "owner");
      return value.snapshot;
    },
  };
}

function pinStorage(pins: string) {
  return {
    pins() {
      return list(pins).map((file) => z.string().parse(read(join(pins, file))));
    },
    pin(number: number, id: string, active: boolean) {
      const file = join(pins, String(pullNumber(number)) + ".json");
      if (active) {
        ensure(existsSync(file) || list(pins).length < 100, "limit");
        save(file, id);
      } else if (existsSync(file)) unlinkSync(file);
    },
  };
}

function receiptStorage(
  record: (number: number) => string,
  owner: string,
  draftPath: (number: number, id: string) => string,
  getDraft: (number: number, id: string) => Draft
) {
  const marker = (number: number) => join(record(number), "pending.json");
  function hold(number: number) {
    const path = marker(number);
    if (!existsSync(path)) return null;
    const status = pending.parse(read(path));
    ensure(status.owner === owner && status.number === number, "owner");
    return status;
  }
  function resolveLocked(number: number, confirmation: string, applied: boolean) {
    const receipt = hold(number);
    ensure(receipt && receipt.confirmation === confirmation, "confirmation");
    if (applied && receipt.draft) {
      const file = draftPath(number, receipt.draft);
      if (existsSync(file)) unlinkSync(file);
    }
    unlinkSync(marker(number));
  }
  return {
    hold,
    reserve(
      number: number,
      action: string,
      confirmation: string,
      head: string,
      draft: string | undefined,
      dispatch: () => void
    ) {
      withReceiptLock(record(number), (lock) => {
        ensure(!hold(number), "unconfirmed");
        if (draft) getDraft(number, draft);
        const receipt = pending.parse({
          version: 1,
          owner,
          number,
          action,
          confirmation,
          head,
          draft,
          created: new Date().toISOString(),
        });
        publishReceipt(lock, marker(number), receipt);
        dispatch();
        resolveLocked(number, confirmation, true);
      });
    },
    resolve(number: number, confirmation: string, applied: boolean) {
      withReceiptLock(record(number), () => resolveLocked(number, confirmation, applied));
    },
  };
}

export function storage(hub: GitHub, dataDir: string) {
  const owner = hash(["github.com", hub.user.node_id, hub.repository.toLowerCase()]);
  const root = join(dataDir, "review", owner);
  const pins = join(root, "pins");
  const record = (number: number) => join(root, String(pullNumber(number)));
  const draftDir = (number: number) => join(record(number), "drafts");
  const draftPath = (number: number, id: string) => join(draftDir(number), key.parse(id) + ".json");
  function getDraft(number: number, id: string) {
    const draft = draftSchema.parse(read(draftPath(number, id)));
    ensure(
      draft.owner === owner &&
        draft.repository.toLowerCase() === hub.repository.toLowerCase() &&
        draft.number === number &&
        draft.id === id,
      "owner"
    );
    return draft;
  }
  const receipts = receiptStorage(record, owner, draftPath, getDraft);
  return {
    owner,
    getDraft,
    ...receipts,
    ...pinStorage(pins),
    ...cacheStorage(record, owner),
    drafts(number: number) {
      return list(draftDir(number))
        .map((file) => getDraft(number, file.slice(0, -5)))
        .sort((a, b) => a.created.localeCompare(b.created));
    },
    saveDraft(draft: Draft) {
      save(draftPath(draft.number, draft.id), draftSchema.parse(draft));
    },
    discard(number: number, id: string) {
      withReceiptLock(record(number), () => {
        ensure(receipts.hold(number)?.draft !== id, "unconfirmed");
        getDraft(number, id);
        unlinkSync(draftPath(number, id));
      });
    },
  };
}
