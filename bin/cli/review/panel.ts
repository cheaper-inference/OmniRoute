import { stripVTControlCharacters } from "node:util";
import type { Snapshot } from "./github.ts";
import { anchor, readPatch, suggestions } from "./patch.ts";
import { hash, type FileChange } from "./schema.ts";
import { t } from "../i18n.mjs";

export function localPanel(file: string) {
  return { kind: "local" as const, ...readPatch(file), remoteActions: false as const };
}
function extractSuggestions(
  threads: Snapshot["pullRequest"]["reviewThreads"]["nodes"],
  files: FileChange[],
  pr: Snapshot["pullRequest"]
) {
  return threads.flatMap((thread) =>
    thread.comments.nodes.flatMap((comment) => {
      const replacements = suggestions(comment.body);
      if (!replacements.length) return [];
      const { path, line, startLine, diffSide } = thread;
      let original: string[] = [];
      let anchorRevision: string | undefined;
      let outdated =
        thread.isOutdated || !line || diffSide !== "RIGHT" || comment.commit?.oid !== pr.headRefOid;
      if (!outdated && line) {
        try {
          const selected = anchor(
            files,
            { path, line, start: startLine ?? line, side: diffSide },
            true
          );
          original = selected.original;
          anchorRevision = selected.anchor;
        } catch {
          outdated = true;
        }
      }
      // Editing a comment can change the meaning of a block without
      // changing its text or the PR head. Bind the whole comment once.
      const revision = hash([
        pr.repository.id,
        pr.id,
        pr.headRefOid,
        pr.baseRefOid,
        thread.id,
        path,
        startLine ?? line,
        line,
        diffSide,
        anchorRevision,
        comment.id,
        comment.commit?.oid,
        comment.diffHunk,
        comment.body,
      ]);
      return replacements.map((replacement, index) => ({
        path,
        line,
        start: startLine ?? line,
        id: "suggestion:v1:" + hash([revision, index, replacement]).slice(0, 32),
        commentId: comment.id,
        block: index + 1,
        replacement,
        original,
        outdated,
      }));
    })
  );
}
function incomplete(pr: Snapshot["pullRequest"]) {
  return !!(
    pr.labels.pageInfo.hasNextPage ||
    pr.reviewThreads.pageInfo.hasNextPage ||
    pr.reviewThreads.nodes.some((t) => t.comments.pageInfo.hasNextPage) ||
    pr.commits.nodes[0]?.commit.statusCheckRollup?.contexts?.pageInfo.hasNextPage
  );
}
function permissions(viewerPermission: string | null, pr: Snapshot["pullRequest"], stale: boolean) {
  const canEdit = !!viewerPermission && ["ADMIN", "MAINTAIN", "WRITE"].includes(viewerPermission);
  const canReview = !stale && pr.state === "OPEN" && canEdit;
  const canLabel =
    !stale && !pr.labels.pageInfo.hasNextPage && (canEdit || viewerPermission === "TRIAGE");
  return { canReview, canLabel, remoteActions: canReview || canLabel };
}
export function remotePanel(snapshot: Snapshot, stale = false) {
  const { pullRequest: pr, viewerPermission, files } = snapshot;
  const threads = pr.reviewThreads.nodes.filter((t) => !t.isResolved);
  const checks = pr.commits.nodes[0]?.commit.statusCheckRollup;
  return {
    kind: "github" as const,
    stale,
    repository: pr.repository.nameWithOwner,
    id: pr.id,
    number: pr.number,
    title: pr.title,
    author: pr.author?.login,
    isDraft: pr.isDraft,
    state: pr.state,
    url: "https://github.com/" + pr.repository.nameWithOwner + "/pull/" + pr.number,
    head: pr.headRefOid,
    base: pr.baseRefOid,
    files,
    labels: pr.labels.nodes.map((v) => v.name),
    ...permissions(viewerPermission, pr, stale),
    checks: checks?.contexts?.nodes ?? [],
    checkState: checks?.state ?? "UNKNOWN",
    dependencies: snapshot.pullRequests.nodes
      .filter(
        (other) =>
          other.number !== pr.number &&
          other.headRepository?.id === snapshot.id &&
          other.headRefName === pr.baseRefName &&
          other.headRefOid === pr.baseRefOid
      )
      .map((p) => p.number),
    partial: incomplete(pr),
    outstanding: threads.map((t) => ({
      path: t.path,
      line: t.line,
      outdated: t.isOutdated,
      comments: t.comments.nodes.map((c) => ({ id: c.id, author: c.author?.login, body: c.body })),
    })),
    suggestions: extractSuggestions(threads, files, pr),
  };
}

export type Remote = ReturnType<typeof remotePanel>;
export type Panel = Remote | ReturnType<typeof localPanel>;
export function isTest(path: string) {
  return (
    /(^|\/)(?:__tests__|tests?|specs?|fixtures)\//i.test(path) ||
    /(?:\.test|\.spec|_test)\.[^/]+$/i.test(path)
  );
}
export function safe(text: string) {
  return stripVTControlCharacters(text).replace(
    /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,
    (value) => "\\u" + value.charCodeAt(0).toString(16).padStart(4, "0")
  );
}
export function copyText(replacement: string, terminal: boolean) {
  return terminal ? safe(replacement) : replacement;
}

function renderFile(file: FileChange, collapse: boolean) {
  const path = file.previous_filename
    ? file.previous_filename + " → " + file.filename
    : file.filename;
  return [
    file.status + "  " + path + "  +" + file.additions + " −" + file.deletions,
    collapse && isTest(file.filename) ? t("review.collapsed") : (file.patch ?? t("review.noPatch")),
  ];
}

export function present(panel: Panel, collapse: boolean) {
  const lines: string[] = [];
  if (panel.kind === "local") lines.push(t("review.localHeading") + "  " + panel.digest);
  else {
    lines.push(
      panel.repository + " #" + panel.number + "  " + panel.title,
      panel.url,
      (panel.stale ? t("review.stale") : t("review.current")) + "  " + panel.head,
      t("review.base") + "  " + panel.base,
      t("review.checks") +
        "  " +
        panel.checkState +
        "  " +
        panel.checks
          .map((c) => [c.name ?? c.context, c.conclusion ?? c.state ?? c.status].join(" "))
          .join(", "),
      t("review.activeLabels") + "  " + panel.labels.join(", "),
      t("review.depends") + "  " + panel.dependencies.map((n) => "#" + n).join(", ")
    );
    if (panel.partial) lines.push(t("review.partial"));
    if (!panel.remoteActions) lines.push(t("review.readOnly"));
    lines.push(t("review.outstanding") + "  " + panel.outstanding.length);
    for (const thread of panel.outstanding) {
      lines.push(
        thread.path +
          "  " +
          (thread.line ?? "") +
          " " +
          (thread.outdated ? t("review.outdated") : "")
      );
      for (const message of thread.comments)
        lines.push("  @" + (message.author ?? "?") + "  " + message.body);
    }
    for (const change of panel.suggestions) {
      lines.push(
        t("review.suggestion") +
          "  " +
          change.id +
          "  " +
          change.path +
          "  " +
          change.start +
          "–" +
          change.line
      );
      if (change.outdated) lines.push(t("review.outdated"));
      else lines.push(t("review.original"), ...change.original);
      lines.push(t("review.replacement"), change.replacement || t("review.deleteLines"));
    }
  }
  for (const file of panel.files) lines.push("", ...renderFile(file, collapse));
  return safe(lines.join("\n"));
}
