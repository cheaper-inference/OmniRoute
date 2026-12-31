import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { resolveDataDir } from "../data-dir.mjs";
import { writePrivateFileAtomic } from "../private-file.mjs";
import { canonicalPath, check, digest, repository, safeName, under } from "./git.ts";
import { withClaim, type Phase } from "./claim.ts";
import { selection, publication } from "./transfer.ts";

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
  reservation: z
    .strictObject({ parent: z.string(), directory: z.string(), token: z.uuid() })
    .optional(),
  phase: z.enum(["checkout", "transfer", "ready"]),
  items: selection,
  publishing: publication.optional(),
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
  const activity = join(dataDir, "desktop-activity");
  const file = join(folder, name + ".json");
  function verifyStorage() {
    for (const path of [folder, activity, file]) {
      check(!under(source.root, path) && canonicalPath(path) === path, "storage");
    }
  }
  verifyStorage();
  return {
    source,
    name,
    dataDir,
    folder,
    activity,
    owner,
    file,
    load() {
      verifyStorage();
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
      verifyStorage();
      writePrivateFileAtomic(file, JSON.stringify(schema.parse(receipt)) + "\n");
    },
    transition<T>(operation: (mark: (phase: Phase) => void) => T): T {
      verifyStorage();
      mkdirSync(activity, { recursive: true, mode: 0o700 });
      mkdirSync(folder, { recursive: true, mode: 0o700 });
      verifyStorage();
      return withClaim({ folder, activity, dataDir, file, owner, name }, operation);
    },
  };
}
export type Context = ReturnType<typeof context>;
