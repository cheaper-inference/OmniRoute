import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { resolveDataDir } from "../data-dir.mjs";
import { writePrivateFileAtomic } from "../private-file.mjs";
import { canonicalPath, check, digest, repository, safeName, under } from "./git.ts";
import { selection } from "./transfer.ts";

export type Options = {
  cwd: string;
  name: string;
  destination?: string;
  compare?: string;
  include?: string[];
  dataDir?: string;
};
const snapshot = z.strictObject({ head: z.string(), tracked: z.number().int().nonnegative() });
const schema = z.strictObject({
  version: z.literal(1),
  owner: z.string(),
  sourceHead: z.string(),
  sourceBranch: z.string(),
  destination: z.string(),
  branch: z.string(),
  targetOwner: z.string().nullable(),
  phase: z.enum(["checkout", "transfer", "ready"]),
  items: selection,
  lastVerified: snapshot.nullable(),
});
export type Receipt = z.infer<typeof schema>;

export function context(options: Options) {
  const source = repository(options.cwd);
  const name = safeName(options.name);
  const dataDir = canonicalPath(options.dataDir ?? resolveDataDir());
  check(!under(source.root, dataDir), "storage");
  const owner = digest([source.root, source.identity]);
  const folder = join(dataDir, "worktree-forks", owner);
  const file = join(folder, name + ".json");
  return {
    source,
    name,
    dataDir,
    owner,
    file,
    load() {
      check(existsSync(file), "receipt");
      const receipt = schema.parse(JSON.parse(readFileSync(file, "utf8")));
      check(
        receipt.owner === owner &&
          receipt.branch === "omni/" + name &&
          !under(source.root, receipt.destination),
        "receipt"
      );
      return receipt;
    },
    save(receipt: Receipt) {
      writePrivateFileAtomic(file, JSON.stringify(schema.parse(receipt)) + "\n");
    },
    transition<T>(operation: () => T): T {
      const activity = join(dataDir, "desktop-activity");
      mkdirSync(activity, { recursive: true, mode: 0o700 });
      mkdirSync(folder, { recursive: true, mode: 0o700 });
      const marker = join(activity, randomUUID() + ".worktree");
      writeFileSync(marker, "", { flag: "wx", mode: 0o600 });
      try {
        const lease = file + ".lock";
        writeFileSync(lease, String(process.pid), { flag: "wx", mode: 0o600 });
        try {
          return operation();
        } finally {
          unlinkSync(lease);
        }
      } finally {
        unlinkSync(marker);
      }
    },
  };
}
export type Context = ReturnType<typeof context>;
