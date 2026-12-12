import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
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

export function storage(hub: GitHub, dataDir: string) {
  const owner = hash(["github.com", hub.user.node_id, hub.repository.toLowerCase()]);
  const root = join(dataDir, "review", owner);
  const pins = join(root, "pins");
  const record = (number: number) => join(root, String(pullNumber(number)));
  const draftDir = (number: number) => join(record(number), "drafts");
  const draftPath = (number: number, id: string) => join(draftDir(number), key.parse(id) + ".json");
  const marker = (number: number) => join(record(number), "pending.json");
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
  function hold(number: number) {
    const path = marker(number);
    if (!existsSync(path)) return null;
    const status = pending.parse(read(path));
    ensure(status.owner === owner && status.number === number, "owner");
    return status;
  }
  return {
    owner,
    getDraft,
    hold,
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
      ensure(hold(number)?.draft !== id, "unconfirmed");
      getDraft(number, id);
      unlinkSync(draftPath(number, id));
    },
    reserve(number: number, action: string, confirmation: string, head: string, draft?: string) {
      mkdirSync(record(number), { recursive: true, mode: 0o700 });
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
      // An exclusive file survives process death and makes a second submission fail closed.
      writeFileSync(marker(number), JSON.stringify(receipt) + "\n", { flag: "wx", mode: 0o600 });
    },
    resolve(number: number, confirmation: string, applied: boolean) {
      const receipt = hold(number);
      ensure(receipt && receipt.confirmation === confirmation, "confirmation");
      if (applied && receipt.draft) {
        const file = draftPath(number, receipt.draft);
        if (existsSync(file)) unlinkSync(file);
      }
      unlinkSync(marker(number));
    },
  };
}
