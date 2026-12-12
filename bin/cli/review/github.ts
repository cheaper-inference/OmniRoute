import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import { z } from "zod";
import { buildSafeCliLaunchEnv } from "../launch-env.mjs";
import {
  ensure,
  fileSchema,
  identity,
  pullNumber,
  pullSchema,
  related,
  summary,
} from "./schema.ts";
import { pinned, query, search } from "./queries.ts";

export type Request = {
  path: string;
  method: "GET" | "POST" | "DELETE";
  body?: Record<string, unknown>;
};
export type Transport = (request: Request) => unknown;

export const ghRequest: Transport = ({ path, method, body }) => {
  const args = ["api", path, "--hostname", "github.com", "--method", method];
  if (body) args.push("--input", "-");
  const result = spawnSync("gh", args, {
    cwd: homedir(),
    windowsHide: true,
    shell: false,
    stdio: "pipe",
    timeout: 20000,
    maxBuffer: 16 * 1024 * 1024,
    env: {
      ...buildSafeCliLaunchEnv(),
      GH_HOST: "github.com",
      GH_PROMPT_DISABLED: "1",
      GH_NO_UPDATE_NOTIFIER: "1",
      GH_NO_EXTENSION_UPDATE_NOTIFIER: "1",
      GH_CONFIG_DIR: process.env.GH_CONFIG_DIR,
    },
    input: body ? JSON.stringify(body) : undefined,
  });
  ensure(!result.error && result.status === 0, "github");
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(result.stdout));
};

const viewer = z.object({ id: z.string(), login: z.string() });
const account = z.object({ node_id: z.string(), login: z.string() });
const repoSchema = identity.extend({
  viewerPermission: z.string().nullable(),
  pullRequests: z.object({ nodes: z.array(related) }),
  pullRequest: pullSchema,
});
export const snapshotSchema = repoSchema.extend({ files: z.array(fileSchema) });
export type Listing = "recent" | "pinned" | "authored" | "requested";
export function github(repository: string, request: Transport) {
  ensure(
    /^[\w-]{1,39}\/[\w.-]{1,100}$/.test(repository) &&
      !repository.split("/").includes(".") &&
      !repository.endsWith("/.."),
    "target"
  );
  const [owner, name] = repository.split("/");
  const user = account.parse(request({ method: "GET", path: "user" }));
  return new GitHubApi(repository, request, owner, name, user);
}

class GitHubApi {
  constructor(
    readonly repository: string,
    private readonly request: Transport,
    private readonly owner: string,
    private readonly name: string,
    readonly user: z.infer<typeof account>
  ) {}
  assertUser() {
    ensure(
      account.parse(this.request({ method: "GET", path: "user" })).node_id === this.user.node_id,
      "owner"
    );
  }
  graph(document: string, variables: Record<string, unknown>) {
    const response = z
      .object({ errors: z.unknown().optional(), data: z.object({ viewer }).passthrough() })
      .parse(
        this.request({ method: "POST", path: "graphql", body: { query: document, variables } })
      );
    ensure(!response.errors, "github");
    ensure(response.data.viewer.id === this.user.node_id, "owner");
    return response.data;
  }
  matchesRepo(value: z.infer<typeof identity>) {
    return value.nameWithOwner.toLowerCase() === this.repository.toLowerCase();
  }

  metadata(number: number) {
    const { owner, name } = this;
    const result = repoSchema.parse(
      this.graph(query, { owner, name, number: pullNumber(number) }).repository
    );
    const pr = result.pullRequest;
    ensure(
      this.matchesRepo(result) &&
        this.matchesRepo(pr.repository) &&
        result.id === pr.repository.id &&
        pr.number === number,
      "owner"
    );
    return result;
  }

  pages<T>(path: string, schema: z.ZodType<T>) {
    const values: T[] = [];
    for (let page = 1; page <= 30; page++) {
      const rows = z
        .array(schema)
        .max(100)
        .parse(
          this.request({
            method: "GET",
            path: "repos/" + this.repository + "/" + path + "?per_page=100&page=" + page,
          })
        );
      values.push(...rows);
      if (rows.length < 100) return values;
    }
    return values;
  }

  list(filter: Listing, pins: string[]) {
    if (filter === "pinned" && !pins.length) return [];
    const term = {
      recent: "",
      requested: " review-requested:@me is:open",
      authored: " author:@me",
      pinned: "",
    }[filter];
    ensure(typeof term === "string", "target");
    const values =
      filter === "pinned"
        ? this.graph(pinned, { pins }).nodes
        : z.object({ nodes: z.array(z.unknown()) }).parse(
            this.graph(search, {
              q: "repo:" + this.repository + " is:pr sort:updated-desc" + term,
            }).search
          ).nodes;
    return z
      .array(summary.nullable())
      .parse(values)
      .filter((pr) => pr !== null && this.matchesRepo(pr.repository))
      .map((pr) => {
        ensure(pr, "github");
        return {
          repository: this.repository,
          number: pr.number,
          title: pr.title,
          id: pr.id,
          head: pr.headRefOid,
          base: pr.baseRefOid,
          changedFiles: pr.changedFiles,
          checks: pr.commits.nodes[0]?.commit.statusCheckRollup?.state ?? "UNKNOWN",
          threads: pr.reviewThreads.totalCount,
          outstanding: pr.reviewThreads.nodes.filter((row) => !row.isResolved).length,
          partial: pr.reviewThreads.pageInfo.hasNextPage,
          updatedAt: pr.updatedAt,
          url: "https://github.com/" + this.repository + "/pull/" + pr.number,
        };
      });
  }
  read(number: number) {
    const first = this.metadata(number);
    const before = first.pullRequest;
    ensure(before.changedFiles <= 3000, "limit");
    const files = this.pages("pulls/" + number + "/files", fileSchema);
    const last = this.metadata(number);
    const after = last.pullRequest;
    ensure(
      first.id === last.id &&
        before.id === after.id &&
        before.headRefOid === after.headRefOid &&
        before.baseRefOid === after.baseRefOid &&
        files.length === after.changedFiles &&
        new Set(files.map((file) => file.filename)).size === files.length,
      "changed"
    );
    return { ...last, files };
  }
  labels() {
    return this.pages("labels", z.object({ name: z.string(), id: z.number() }));
  }
  write(input: Request) {
    this.assertUser();
    return this.request(input);
  }
}
export type GitHub = ReturnType<typeof github>;
export type Snapshot = ReturnType<GitHub["read"]>;
