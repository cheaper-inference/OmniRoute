import test from "node:test";
import assert from "node:assert/strict";

import { normalizeGitHubIssueExport } from "../../src/lib/issueAgent/githubExport.ts";

test("normalizeGitHubIssueExport reads GitHub REST issue plus comments shape", () => {
  const normalized = normalizeGitHubIssueExport({
    issue: {
      title: "Fix route guard bypass",
      body: "failing when Host is spoofed",
      html_url: "https://github.com/KooshaPari/OmniRoute/issues/6059",
    },
    comments: [
      { user: { login: "renovate[bot]", type: "Bot" }, body: "automated" },
      { user: { login: "maintainer", type: "User" }, body: "please patch" },
    ],
  });

  assert.equal(normalized.issueUrl, "https://github.com/KooshaPari/OmniRoute/issues/6059");
  assert.deepEqual(normalized.recordedContext, {
    title: "Fix route guard bypass",
    body: "failing when Host is spoofed",
    comments: [
      { author: "renovate[bot]", body: "automated", isBot: true },
      { author: "maintainer", body: "please patch", isBot: false },
    ],
  });
});

test("normalizeGitHubIssueExport reads flat issue export shape", () => {
  const normalized = normalizeGitHubIssueExport({
    title: "Question about native router",
    body: "how should cooldowns work?",
    url: "https://github.com/KooshaPari/OmniRoute/pull/6085",
    comments: [{ author: "human", body: "review please", isBot: false }],
  });

  assert.equal(normalized.issueUrl, "https://github.com/KooshaPari/OmniRoute/pull/6085");
  assert.equal(normalized.recordedContext.title, "Question about native router");
  assert.equal(normalized.recordedContext.comments?.[0]?.author, "human");
});

test("normalizeGitHubIssueExport rejects exports without a GitHub URL", () => {
  assert.throws(
    () => normalizeGitHubIssueExport({ title: "missing url" }),
    /Recorded GitHub export must include html_url or url/
  );
});

test("nested pull request comments use fallback authors and respect explicit bot flags", () => {
  const url = "https://github.com/example/project/pull/42";
  const result = normalizeGitHubIssueExport({
    html_url: url,
    comments: 3,
    pull_request: {
      html_url: " ",
      comments: [
        { author: " ", user_login: "build[bot]", user: { login: "other" }, body: "done" },
        { user: { type: "Bot", login: "helper" }, isBot: false, body: "review" },
        null,
      ],
    },
  });

  assert.equal(result.issueUrl, url);
  assert.deepEqual(result.recordedContext.comments, [
    { author: "build[bot]", body: "done", isBot: true },
    { author: "helper", body: "review", isBot: false },
    { author: undefined, body: "", isBot: false },
  ]);
});

test("a short PR export with only a comment count yields an empty comment list", () => {
  const url = "https://github.com/example/project/pull/7";
  const result = normalizeGitHubIssueExport({ url, pr: { title: "Update", comments: 2 } });

  assert.equal(result.issueUrl, url);
  assert.equal(result.recordedContext.title, "Update");
  assert.deepEqual(result.recordedContext.comments, []);
});

test("top-level comments take precedence and keep only the first 100 in order", () => {
  const comments = Array.from({ length: 101 }, (_, index) => ({ body: String(index) }));
  const result = normalizeGitHubIssueExport({
    issue: { url: "https://github.com/example/project/issues/1", comments: [{ body: "nested" }] },
    comments,
  });

  assert.deepEqual(
    result.recordedContext.comments?.map((comment) => comment.body),
    comments.slice(0, 100).map((comment) => comment.body)
  );
  assert.equal(comments.length, 101);
});
