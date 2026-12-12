import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openReview } from "../../../bin/cli/review/client.ts";
import { localPanel, present } from "../../../bin/cli/review/panel.ts";
import { type Request } from "../../../bin/cli/review/github.ts";

const head = "a".repeat(40),
  base = "b".repeat(40);
const patch = "@@ -7,2 +7,3 @@ example\n before\n-old\n+new\n+last";
const files = [
  {
    filename: "hello world.ts",
    previous_filename: "old.ts",
    status: "renamed",
    additions: 2,
    deletions: 1,
    patch,
  },
  {
    filename: "a.test.ts",
    status: "removed",
    additions: 0,
    deletions: 1,
    patch: "@@ -1 +0,0 @@\n-gone",
  },
  { filename: "pic.png", status: "modified", additions: 0, deletions: 0 },
];
const repo = "team/repo";
function fixture(t: TestContext) {
  const dataDir = mkdtempSync(join(tmpdir(), "panel-"));
  t.after(() => rmSync(dataDir, { recursive: true, force: true }));
  const state = {
    user: "one",
    permission: "WRITE",
    head,
    base,
    fail: false,
    lose: false,
    outdated: false,
    changed: false,
    prefix: "PR",
  };
  const requests: Request[] = [];
  const writes: Request[] = [];
  function pull(number: number) {
    return {
      id: state.prefix + number,
      number,
      title: "Review",
      updatedAt: "2026-12-12T00:00:00Z",
      url: "https://github.com/team/repo/pull/" + number,
      author: { login: "other" },
      state: "OPEN",
      isDraft: false,
      headRefOid: number === 9 ? base : state.head,
      baseRefOid: state.base,
      headRefName: number === 9 ? "shared" : "work-" + number,
      baseRefName: "shared",
      headRepository: { id: "repo-id" },
      repository: { id: "repo-id", nameWithOwner: repo },
      changedFiles: files.length,
      labels: { nodes: [{ id: "L1", name: "bug" }], pageInfo: { hasNextPage: false } },
      commits: {
        nodes: [
          {
            commit: {
              statusCheckRollup: {
                state: "PENDING",
                contexts: {
                  nodes: [{ name: "CI", status: "IN_PROGRESS" }],
                  pageInfo: { hasNextPage: false },
                },
              },
            },
          },
        ],
      },
      reviewThreads: {
        totalCount: 1,
        pageInfo: { hasNextPage: false },
        nodes: [
          {
            id: "thread",
            path: "hello world.ts",
            isResolved: false,
            isOutdated: state.outdated,
            line: 9,
            startLine: 8,
            diffSide: "RIGHT",
            comments: {
              pageInfo: { hasNextPage: false },
              nodes: [
                {
                  id: "comment",
                  author: { login: "author" },
                  body: "\x60\x60\x60suggestion\n\x60\x60\x60",
                  commit: { oid: head },
                  diffHunk: patch,
                },
              ],
            },
          },
        ],
      },
    };
  }
  const request = (q: Request): unknown => {
    requests.push(q);
    if (q.path === "user") return { node_id: state.user, login: state.user };
    if (state.fail) throw Error("private fixture failure");
    if (q.path === "graphql") {
      const variables = q.body?.variables as Record<string, unknown>;
      const nodes = [pull(5), pull(9)];
      if (variables?.pins)
        return { data: { viewer: { id: state.user, login: state.user }, nodes: [pull(5)] } };
      return {
        data: {
          viewer: { id: state.user, login: state.user },
          search: { nodes },
          repository: {
            id: "repo-id",
            nameWithOwner: repo,
            viewerPermission: state.permission,
            pullRequest: pull(Number(variables?.number ?? 5)),
            pullRequests: { nodes },
          },
        },
      };
    }
    if (q.path.includes("/files?")) {
      if (state.changed) state.head = "c".repeat(40);
      return files;
    }
    if (q.method === "GET" && q.path.includes("/labels?"))
      return [
        { id: 1, name: "bug" },
        { id: 2, name: "needs work" },
      ];
    writes.push(q);
    if (state.lose) throw Error("lost ack");
    return q.path.endsWith("/reviews")
      ? { id: 400, commit_id: state.head }
      : [{ name: "needs work" }];
  };
  const connect = () => openReview(repo, { request, dataDir });
  return { connect, state, requests, writes, dataDir };
}

const inline = {
  revision: head,
  text: "replacement\n",
  suggestion: true,
  path: "hello world.ts",
  start: 8,
  line: 9,
};

test("local panel shows renames, binary files, pure deletions and collapses tests without GitHub", (t) => {
  const f = fixture(t);
  const path = join(f.dataDir, "sample patch.diff");
  writeFileSync(
    path,
    [
      "diff --git a/old.ts b/hello world.ts",
      "rename from old.ts",
      "rename to hello world.ts",
      "--- a/old.ts",
      "+++ b/hello world.ts",
      patch,
      "diff --git a/a.test.ts b/a.test.ts",
      "deleted file mode 100644",
      "--- a/a.test.ts",
      "+++ /dev/null",
      "@@ -1 +0,0 @@",
      "-gone",
      "diff --git a/pic.png b/pic.png",
      "Binary files a/pic.png and b/pic.png differ",
      "",
    ].join("\n")
  );
  const panel = localPanel(path);
  assert.equal(panel.files.length, 3);
  assert.equal(panel.remoteActions, false);
  assert.match(present(panel, true), /hello world.ts/);
  assert.doesNotMatch(present(panel, true), /-gone/);
  assert.match(present(panel, false), /-gone/);
  assert.match(present(panel, false), /binary/i);
  assert.equal(f.requests.length, 0);
});

test("lists, checked dependencies and pins are scoped to the active GitHub user", (t) => {
  const f = fixture(t);
  const a = f.connect();
  assert.equal(a.list("pinned").length, 0);
  assert.equal(a.list("recent")[0].number, 5);
  a.list("authored");
  a.list("requested");
  assert.match(JSON.stringify(f.requests), /author:@me/);
  assert.match(JSON.stringify(f.requests), /review-requested:@me/);
  a.pin(5, true);
  assert.equal(f.connect().list("pinned")[0].number, 5);
  const view = a.show(5);
  assert.deepEqual(view.dependencies, [9]);
  assert.equal(view.suggestions[0].replacement, "");
  assert.deepEqual(view.suggestions[0].original, ["new", "last"]);
  assert.match(present(view, false), /CI/);
  f.state.user = "two";
  assert.equal(f.connect().list("pinned").length, 0);
  assert.throws(() => a.show(5));
});

test("drafts restore only for the same authenticated user, repository, PR, revision and anchor", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const draft = a.save(5, inline);
  assert.deepEqual(draft.original, ["new", "last"]);
  assert.equal(f.connect().drafts(5)[0].text, inline.text);
  assert.deepEqual(a.drafts(6), []);
  assert.throws(() => a.save(5, { ...inline, line: 22 }));
  assert.throws(() => a.save(5, { ...inline, path: "pic.png" }));
  assert.throws(() => a.save(5, { ...inline, path: "a.test.ts", line: 1, start: 1, side: "LEFT" }));
  const deletion = a.save(5, {
    revision: head,
    text: "why?",
    path: "a.test.ts",
    line: 1,
    side: "LEFT",
  });
  assert.deepEqual(deletion.original, ["gone"]);
  f.state.user = "two";
  assert.deepEqual(f.connect().drafts(5), []);
  f.state.user = "one";
  f.state.head = "d".repeat(40);
  assert.deepEqual(a.drafts(5), []);
  assert.equal(a.drafts(5, head)[0].outdated, true);
  assert.throws(() => a.submit(5, draft.id, "comment"));
});

test("a failed refresh retains the last verified diff and never falls through to a write", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const d = a.save(5, inline);
  const preview = a.submit(5, d.id, "comment");
  assert.equal(f.writes.length, 0);
  f.state.fail = true;
  const fallback = f.connect().show(5);
  assert.equal(fallback.stale, true);
  assert.equal(fallback.head, head);
  assert.equal(fallback.remoteActions, false);
  assert.match(present(fallback, false), /stale/i);
  assert.throws(() => a.submit(5, d.id, "comment", preview.confirmation));
  assert.equal(f.writes.length, 0);
  f.state.fail = false;
  f.state.changed = true;
  assert.equal(a.show(5).stale, true);
  f.state.changed = false;
  assert.equal(a.show(5).suggestions[0].outdated, true);
});

test("lost acknowledgements preserve the draft and prevent an automatic duplicate", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const d = a.save(5, inline);
  const plan = a.submit(5, d.id, "comment");
  f.state.lose = true;
  assert.throws(() => a.submit(5, d.id, "comment", plan.confirmation));
  assert.equal(f.writes.length, 1);
  assert.equal(f.connect().drafts(5)[0].text, inline.text);
  f.state.lose = false;
  assert.throws(() => f.connect().submit(5, d.id, "comment", plan.confirmation));
  assert.equal(f.writes.length, 1);
  a.resolve(5, plan.confirmation, "applied");
  assert.deepEqual(a.drafts(5), []);
});

test("a verified inline suggestion submits one commit-bound review and no second request", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const d = a.save(5, inline);
  const preview = a.submit(5, d.id, "comment");
  f.state.head = "d".repeat(40);
  assert.throws(() => a.submit(5, d.id, "comment", preview.confirmation));
  assert.equal(f.writes.length, 0);
  f.state.head = head;
  a.submit(5, d.id, "comment", preview.confirmation);
  assert.equal(f.writes.length, 1);
  assert.equal(f.writes[0].body?.commit_id, head);
  assert.match(JSON.stringify(f.writes[0].body), /suggestion/);
  assert.deepEqual(a.drafts(5), []);
});

test("read-only users can inspect labels, never edit, and label writes require an unchanged preview", (t) => {
  const f = fixture(t);
  const a = f.connect();
  assert.equal(a.labels("needs")[0].name, "needs work");
  f.state.permission = "READ";
  assert.equal(a.show(5).remoteActions, false);
  assert.throws(() => a.label(5, "add", "needs work"));
  f.state.permission = "WRITE";
  assert.throws(() => a.label(5, "add", "unknown"));
  const plan = a.label(5, "add", "needs work");
  assert.equal(f.writes.length, 0);
  f.state.permission = "READ";
  assert.throws(() => a.label(5, "add", "needs work", plan.confirmation));
  f.state.permission = "WRITE";
  a.label(5, "add", "needs work", plan.confirmation);
  const removal = a.label(5, "remove", "bug");
  a.label(5, "remove", "bug", removal.confirmation);
  assert.equal(f.writes[1].method, "DELETE");
  assert.equal(f.writes.length, 2);
});

test("the installed command opens a local patch with a private fresh home and no gh or server key", (t) => {
  const f = fixture(t);
  const patchFile = join(f.dataDir, "sample.diff");
  writeFileSync(
    patchFile,
    "diff --git a/file.md b/file.md\n--- a/file.md\n+++ b/file.md\n@@ -1 +1 @@\n-old\n+new\n"
  );
  const executable = fileURLToPath(new URL("../../../bin/omniroute.mjs", import.meta.url));
  const output = execFileSync(
    process.execPath,
    [executable, "--output", "json", "review", "local", patchFile],
    {
      stdio: "pipe",
      encoding: "utf8",
      cwd: f.dataDir,
      timeout: 25000,
      env: {
        PATH: f.dataDir,
        HOME: f.dataDir,
        DATA_DIR: f.dataDir,
        NO_UPDATE_NOTIFIER: "1",
        OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: "1",
        SystemRoot: process.env.SystemRoot,
      },
    }
  );
  const body = JSON.parse(output);
  assert.equal(body.remoteActions, false);
  assert.equal(body.files[0].additions, 1);
  assert.equal(existsSync(join(f.dataDir, ".env")), false);
});

test("review approval requires an explicit confirmation and permission at dispatch", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const d = a.save(5, { revision: head, text: "approved text" });
  const plan = a.submit(5, d.id, "approve");
  assert.equal(f.writes.length, 0);
  f.state.permission = "READ";
  assert.throws(() => a.submit(5, d.id, "approve", plan.confirmation));
  f.state.permission = "WRITE";
  assert.throws(() => a.submit(5, d.id, "request-changes", plan.confirmation));
  assert.equal(f.writes.length, 0);
  a.submit(5, d.id, "approve", plan.confirmation);
  assert.equal(f.writes[0].body?.event, "APPROVE");
});

test("an outdated suggestion can be read but never copied as verified replacement text", (t) => {
  const f = fixture(t);
  const a = f.connect();
  assert.equal(a.copy(5, "comment", head).replacement, "");
  f.state.outdated = true;
  assert.equal(a.show(5).suggestions[0].outdated, true);
  assert.throws(() => a.copy(5, "comment", head));
  f.state.outdated = false;
  f.state.head = "e".repeat(40);
  assert.throws(() => a.copy(5, "comment", head));
  assert.equal(f.writes.length, 0);
});

test("a manual not-applied reconciliation preserves the draft for an explicit new preview", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const d = a.save(5, inline);
  const preview = a.submit(5, d.id, "comment");
  f.state.lose = true;
  assert.throws(() => a.submit(5, d.id, "comment", preview.confirmation));
  assert.equal(a.pending(5)?.confirmation, preview.confirmation);
  assert.throws(() => a.discard(5, d.id));
  assert.throws(() => a.resolve(5, "unknown", "not-applied"));
  a.resolve(5, preview.confirmation, "not-applied");
  assert.equal(a.pending(5), null);
  assert.equal(a.drafts(5)[0].id, d.id);
  assert.equal(f.writes.length, 1);
});

test("bootstrap ignores review command names used as context values", async () => {
  const { shouldProvisionStorageKey } =
    await import("../../../bin/cli/utils/storageKeyProvision.mjs");
  assert.equal(shouldProvisionStorageKey(["node", "cli", "--context", "review", "serve"]), true);
  assert.equal(
    shouldProvisionStorageKey(["node", "cli", "--output=json", "review", "local", "sample.diff"]),
    false
  );
});

test("a new repository using the same name and PR number cannot inherit another pull ID's drafts", (t) => {
  const f = fixture(t);
  const a = f.connect();
  const saved = a.save(5, inline);
  f.state.prefix = "other-repo-";
  assert.deepEqual(a.drafts(5), []);
  assert.throws(() => a.submit(5, saved.id, "comment"));
  assert.equal(f.writes.length, 0);
});
