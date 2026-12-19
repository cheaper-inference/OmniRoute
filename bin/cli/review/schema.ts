import { createHash } from "node:crypto";
import { lstatSync, readFileSync } from "node:fs";
import { z } from "zod";

export class ReviewError extends Error {
  constructor(public readonly code: string) {
    super(code);
  }
}
export function ensure(condition: unknown, code: string): asserts condition {
  if (!condition) throw new ReviewError(code);
}

export function hash(value: unknown) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export function textFile(file: string, maxBytes: number) {
  const info = lstatSync(file);
  ensure(info.isFile() && info.size <= maxBytes, "file");
  const bytes = readFileSync(file);
  ensure(bytes.length === info.size, "file");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  ensure(!text.includes("\0"), "file");
  return text;
}

export function pullNumber(value: number) {
  ensure(Number.isSafeInteger(value) && value > 0 && value <= 2_147_483_647, "target");
  return value;
}

export const oid = z.string().regex(/^[a-f0-9]{40}$/);
export const key = z.string().regex(/^[a-f0-9]{24}$/);
export const side = z.enum(["LEFT", "RIGHT"]);
export const fileSchema = z.object({
  filename: z.string().min(1),
  previous_filename: z.string().optional(),
  status: z.string(),
  additions: z.number().int().nonnegative(),
  deletions: z.number().int().nonnegative(),
  patch: z.string().optional(),
});
export type FileChange = z.infer<typeof fileSchema>;

const pageInfo = z.object({ hasNextPage: z.boolean() });
const author = z.object({ login: z.string() }).nullable();
const check = z.object({
  name: z.string().optional(),
  status: z.string().optional(),
  conclusion: z.string().nullish(),
  context: z.string().optional(),
  state: z.string().optional(),
});
export const thread = z.object({
  id: z.string(),
  path: z.string(),
  isResolved: z.boolean(),
  isOutdated: z.boolean(),
  line: z.number().nullish(),
  startLine: z.number().nullish(),
  diffSide: side,
  comments: z.object({
    pageInfo,
    nodes: z.array(
      z.object({
        id: z.string(),
        author,
        body: z.string(),
        commit: z.object({ oid }).nullable(),
        diffHunk: z.string(),
      })
    ),
  }),
});
export const identity = z.object({ id: z.string(), nameWithOwner: z.string() });
export const related = z.object({
  number: z.number().int(),
  headRefName: z.string(),
  headRefOid: oid,
  headRepository: z.object({ id: z.string() }).nullable(),
});
export const summary = related.extend({
  id: z.string(),
  title: z.string(),
  state: z.string(),
  isDraft: z.boolean(),
  author,
  updatedAt: z.string(),
  repository: identity,
  baseRefName: z.string(),
  baseRefOid: oid,
  changedFiles: z.number().int().nonnegative(),
  reviewThreads: z.object({
    totalCount: z.number().int(),
    pageInfo,
    nodes: z.array(z.object({ isResolved: z.boolean() })),
  }),
  commits: z.object({
    nodes: z.array(
      z.object({
        commit: z.object({
          statusCheckRollup: z
            .object({
              state: z.string(),
              contexts: z.object({ pageInfo, nodes: z.array(check) }).optional(),
            })
            .nullable(),
        }),
      })
    ),
  }),
});
export const pullSchema = summary.extend({
  labels: z.object({ pageInfo, nodes: z.array(z.object({ name: z.string(), id: z.string() })) }),
  reviewThreads: z.object({ totalCount: z.number().int(), pageInfo, nodes: z.array(thread) }),
});

export const draftSchema = z.strictObject({
  version: z.literal(1),
  id: key,
  owner: z.string(),
  repository: z.string(),
  number: z.number().int(),
  pullId: z.string(),
  revision: oid,
  base: oid,
  created: z.string(),
  text: z.string(),
  path: z.string().optional(),
  start: z.number().int().optional(),
  line: z.number().int().optional(),
  side: side.optional(),
  suggestion: z.boolean(),
  original: z.array(z.string()),
  anchor: z.string(),
});
export type Draft = z.infer<typeof draftSchema>;
