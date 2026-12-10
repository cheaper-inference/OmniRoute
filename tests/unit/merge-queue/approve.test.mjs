// omni-queue approval handler (scripts/merge-queue/approve.mjs): label events → commit statuses
// bound to the exact head SHA, against the fake GitHub.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  handleLabelEvent,
  main,
  truncateDescription,
} from "../../../scripts/merge-queue/approve.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { APPROVAL_CONTEXTS, commentMarker } from "../../../scripts/merge-queue/contracts.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

// The tests below pin the live behaviour unless they say "shadow"; both modes are set here,
// whatever the committed config ships. main() reads the committed file itself.
const shadowConfig = { ...loadConfig(), mode: "shadow" };
const config = { ...shadowConfig, mode: "live" };
const HEAD = sha("head-1");

function labelEvent({
  action = "labeled",
  label = "omni-queue",
  sender = "diegosouzapw",
  base = "release/v3.8.54",
  head = HEAD,
  number = 5,
  state = "open",
} = {}) {
  return {
    action,
    label: { name: label },
    sender: { login: sender },
    pull_request: { number, state, base: { ref: base }, head: { sha: head } },
  };
}

/**
 * Make the fake PR's labels what GitHub shows right after `event` (the label was just added or
 * removed): approve.mjs re-reads the PR and acts on the CURRENT label set (level-triggered).
 */
function reflectEvent(fake, event) {
  const pull = fake.pulls.get(event?.pull_request?.number);
  const name = event?.label?.name;
  if (!pull || !name) return;
  pull.labels = pull.labels.filter((l) => l.name !== name);
  if (event.action === "labeled") pull.labels.push({ name });
}

async function setup(t) {
  const fake = await startFakeGitHub({ token: "app-token", actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  fake.addPull({ number: 5, head: { sha: HEAD } });
  const gh = createGitHubClient({
    token: "app-token",
    repository: fake.repository,
    apiUrl: fake.url,
    botLogin: "omni-queue[bot]",
  });
  const handle = (event, eventName = "pull_request_target", { reflect = true, ...extra } = {}) => {
    if (reflect) reflectEvent(fake, event);
    return handleLabelEvent({ gh, config, event, eventName, ...extra });
  };
  return { fake, gh, handle };
}

test("an approver's queue label writes a success status on the exact head", async (t) => {
  const { fake, handle } = await setup(t);
  const result = await handle(labelEvent(), "pull_request_target", {
    runUrl: "https://github.com/acme/widget/actions/runs/77",
  });
  assert.deepEqual(result, { action: "approved", kind: "queue", sha: HEAD, actor: "diegosouzapw" });
  const statuses = fake.statuses.get(HEAD);
  assert.equal(statuses.length, 1);
  assert.equal(statuses[0].state, "success");
  assert.equal(statuses[0].context, APPROVAL_CONTEXTS.queue);
  assert.equal(statuses[0].context, "omni-queue/approval");
  assert.equal(statuses[0].description, "approved by diegosouzapw");
  assert.equal(statuses[0].target_url, "https://github.com/acme/widget/actions/runs/77");
  assert.equal(statuses[0].creator.login, "omni-queue[bot]");
  assert.equal(fake.comments.get(5), undefined, "no comment for an approver");
});

const enabledConfig = {
  ...config,
  approvalClasses: { enabled: true, classes: ["L0", "L1"], maxPerRun: 10 },
};
const OTHER_HEAD = sha("class-evaluation-head");
const PR = 5;
const tokenFor = (head, number = PR) => `omni-queue-class-${number}-${head.slice(0, 12)}`;
const classMismatchComment = (names, eventHead) =>
  `The \`omni-queue\` label came with a class approval computed for ${names}, ` +
  `and the head of this pull request is ${eventHead}. No approval was recorded for this head. ` +
  "The `omni-queue` label was removed. Approve the pull request again.\n\n" +
  commentMarker(`class-head-moved:${eventHead}`);

function attachTokens(fake, tokens) {
  for (const name of tokens) {
    fake.repoLabels.set(name, { name });
    fake.pulls.get(5).labels.push({ name });
  }
}

test("enabled class approval writes success on the event head when its token matches", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(HEAD);
  attachTokens(fake, [token]);
  fake.pulls.get(5).head.sha = OTHER_HEAD;
  const result = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.deepEqual(result, { action: "approved", kind: "queue", sha: HEAD, actor: "diegosouzapw" });
  const status = fake.statuses.get(HEAD)[0];
  assert.equal(status.state, "success");
  assert.equal(status.description, "approved by diegosouzapw (class)");
  assert.equal(fake.statuses.has(OTHER_HEAD), false);
  assert.equal(fake.repoLabels.has(token), false);
  assert.deepEqual(
    fake.pulls.get(5).labels.map(({ name }) => name),
    ["omni-queue"]
  );
  assert.deepEqual(
    fake.requests.map(({ method, path }) => [method, path]),
    [
      ["GET", "/pulls/5"],
      ["POST", `/statuses/${HEAD}`],
      ["DELETE", `/labels/${token}`],
    ]
  );
});

for (const tokens of [[tokenFor(OTHER_HEAD)], [tokenFor(HEAD), tokenFor(OTHER_HEAD)]]) {
  test(`enabled class approval rejects ${tokens.length === 1 ? "a token for another head" : "two tokens"}`, async (t) => {
    const { fake, handle } = await setup(t);
    const eventHead = HEAD.slice(0, 12);
    // No approval record or PR timestamp is required to identify this as a class attempt.
    for (let attempt = 0; attempt < 2; attempt++) {
      attachTokens(fake, tokens);
      const result = await handle(labelEvent(), undefined, { config: enabledConfig });
      assert.deepEqual(result, {
        action: "rejected-class-head",
        kind: "queue",
        sha: HEAD,
        actor: "diegosouzapw",
      });
      assert.equal(fake.statuses.size, 0);
      for (const token of tokens) assert.equal(fake.repoLabels.has(token), false);
    }
    assert.equal(fake.comments.get(5).length, 1, "the App warns once");
    const [warning] = fake.comments.get(5);
    assert.equal(warning.user.login, "omni-queue[bot]");
    assert.equal(warning.body, classMismatchComment(tokens.join(", "), eventHead));
    assert.deepEqual(
      fake.pulls.get(5).labels.map(({ name }) => name),
      [],
      "a rejection takes the queue label off"
    );
  });
}

test("a class rejection comments, removes the queue label, then consumes the token", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(OTHER_HEAD);
  attachTokens(fake, [token]);
  const result = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.equal(result.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  const calls = fake.requests.map(({ method, path }) => [method, path]);
  const comment = calls.findIndex(
    ([method, path]) => method === "POST" && path === "/issues/5/comments"
  );
  const removal = calls.findIndex(
    ([method, path]) => method === "DELETE" && path === "/issues/5/labels/omni-queue"
  );
  const consumed = calls.findIndex(
    ([method, path]) => method === "DELETE" && path === `/labels/${token}`
  );
  assert.ok(comment >= 0 && comment < removal && removal < consumed, calls.join(" | "));
  assert.equal(
    calls.some(([method, path]) => method === "POST" && path.startsWith("/statuses/")),
    false
  );
  assert.equal(fake.repoLabels.has(token), false);
  assert.deepEqual(
    fake.pulls.get(5).labels.map(({ name }) => name),
    []
  );
});

test("a second delivery of a rejected class label finds it gone and writes no status", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(OTHER_HEAD);
  attachTokens(fake, [token]);
  const first = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.equal(first.action, "rejected-class-head");
  assert.equal(
    fake.pulls.get(5).labels.some((label) => label.name === "omni-queue"),
    false
  );
  const messages = [];
  const second = await handle(labelEvent(), undefined, {
    config: enabledConfig,
    reflect: false,
    log: (message) => messages.push(message),
  });
  assert.deepEqual(second, { action: "ignored" });
  assert.ok(messages.some((message) => message.includes("removed again after this label")));
  assert.equal(fake.statuses.size, 0);
});

test("a failed queue-label removal keeps the class tokens and the next delivery rejects again", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(OTHER_HEAD);
  attachTokens(fake, [token]);
  fake.inject({
    method: "DELETE",
    path: "/issues/5/labels/omni-queue",
    status: 403,
    times: 2,
  });
  const messages = [];
  const run = () =>
    handle(labelEvent(), undefined, {
      config: enabledConfig,
      log: (message) => messages.push(message),
    });
  const first = await run();
  assert.equal(first.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  assert.equal(fake.repoLabels.has(token), true);
  assert.ok(fake.pulls.get(5).labels.some((label) => label.name === token));
  assert.ok(messages.some((message) => message.includes(`could not remove omni-queue`)));
  assert.equal(
    fake.requests.some(
      (request) => request.method === "DELETE" && request.path.startsWith("/labels/")
    ),
    false
  );
  const second = await run();
  assert.equal(second.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  assert.equal(fake.repoLabels.has(token), true);
});

test("a class rejection consumes tokens when removing the queue label answers 404", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(OTHER_HEAD);
  attachTokens(fake, [token]);
  fake.inject({
    method: "DELETE",
    path: "/issues/5/labels/omni-queue",
    status: 404,
    apply: true,
  });
  const result = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.equal(result.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  assert.equal(fake.repoLabels.has(token), false);
});

test("a class token for another pull request is rejected on this one", async (t) => {
  const { fake, handle } = await setup(t);
  const foreign = tokenFor(HEAD, 99);
  attachTokens(fake, [foreign]);
  const result = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.equal(result.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  assert.equal(fake.repoLabels.has(foreign), false);
  assert.equal(
    fake.pulls.get(5).labels.some((label) => label.name === "omni-queue"),
    false
  );
  assert.match(
    fake.comments.get(5)[0].body,
    new RegExp(foreign.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  );
});

test("the unlabeled event from a class rejection does not approve the head", async (t) => {
  const { fake, handle } = await setup(t);
  attachTokens(fake, [tokenFor(OTHER_HEAD)]);
  const rejected = await handle(labelEvent(), undefined, { config: enabledConfig });
  assert.equal(rejected.action, "rejected-class-head");
  const follow = await handle(
    labelEvent({ action: "unlabeled", sender: "omni-queue[bot]" }),
    undefined,
    { reflect: false, config: enabledConfig }
  );
  assert.deepEqual(follow, {
    action: "withdrawn",
    kind: "queue",
    sha: HEAD,
    actor: "omni-queue[bot]",
  });
  const statuses = fake.statuses.get(HEAD);
  assert.equal(statuses.length, 1);
  assert.equal(statuses[0].state, "failure");
  assert.equal(statuses[0].description, "approval withdrawn by omni-queue[bot]");
  assert.equal(
    fake.pulls.get(5).labels.some((label) => label.name === "omni-queue"),
    false
  );
});

test("class approval keeps its result if token deletion fails or the token is already gone", async (t) => {
  const { fake, handle } = await setup(t);
  const tokens = [tokenFor(HEAD), tokenFor(OTHER_HEAD)];
  attachTokens(fake, tokens);
  fake.inject({ method: "DELETE", path: `/labels/${tokens[0]}`, status: 403 });
  fake.inject({ method: "DELETE", path: `/labels/${tokens[1]}`, status: 404, apply: true });
  const messages = [];
  const result = await handle(labelEvent(), undefined, {
    config: enabledConfig,
    log: (message) => messages.push(message),
  });
  assert.equal(result.action, "rejected-class-head");
  assert.equal(fake.statuses.size, 0);
  assert.ok(
    messages.some((message) => message.includes(`could not delete class token ${tokens[0]}`))
  );
  assert.ok(
    !messages.some((message) => message.includes(`could not delete class token ${tokens[1]}`))
  );
  assert.equal(fake.repoLabels.has(tokens[1]), false, "the second token was also consumed");
});

test("off, absent and on without tokens all take the base approval path", async (t) => {
  const { fake, handle } = await setup(t);
  const { approvalClasses: _, ...withoutPolicy } = config;
  const token = tokenFor(OTHER_HEAD);
  const ordinaryLabel = "omni-queue-class-not-a-token";
  fake.pulls.get(5).labels.push({ name: ordinaryLabel });
  fake.comments.set(5, [{ id: 1, body: "Unrelated record" }]);
  // A manual label must not depend on the comments API.
  fake.inject({ method: "GET", path: "/issues/5/comments", status: 403, times: 3 });
  for (const [cfg, tokens] of [
    [withoutPolicy, [token]],
    [
      { ...withoutPolicy, approvalClasses: { ...enabledConfig.approvalClasses, enabled: false } },
      [token],
    ],
    [enabledConfig, []],
  ]) {
    fake.pulls.get(5).labels = [{ name: ordinaryLabel }];
    attachTokens(fake, tokens);
    const offset = fake.requests.length;
    const result = await handle(labelEvent(), undefined, { config: cfg });
    assert.deepEqual(result, {
      action: "approved",
      kind: "queue",
      sha: HEAD,
      actor: "diegosouzapw",
    });
    assert.deepEqual(
      fake.requests.slice(offset).map(({ method, path, body }) => [method, path, body]),
      [
        ["GET", "/pulls/5", null],
        [
          "POST",
          `/statuses/${HEAD}`,
          {
            state: "success",
            context: APPROVAL_CONTEXTS.queue,
            description: "approved by diegosouzapw",
          },
        ],
      ]
    );
    assert.deepEqual(
      fake.pulls.get(5).labels.map(({ name }) => name),
      [ordinaryLabel, ...tokens, "omni-queue"]
    );
  }
  assert.equal(fake.comments.get(5).length, 1);
});

test("enabled class approval ignores a queue label already removed from a PR with a token", async (t) => {
  const { fake, handle } = await setup(t);
  const token = tokenFor(OTHER_HEAD);
  attachTokens(fake, [token]);
  const result = await handle(labelEvent(), undefined, { reflect: false, config: enabledConfig });
  assert.deepEqual(result, { action: "ignored" });
  assert.equal(fake.statuses.size, 0);
  assert.equal(fake.repoLabels.has(token), true);
  assert.deepEqual(
    fake.requests.map(({ method, path }) => [method, path]),
    [["GET", "/pulls/5"]]
  );
});

test("approver logins match case-insensitively (GitHub logins are)", async (t) => {
  const { handle } = await setup(t);
  const result = await handle(labelEvent({ sender: "DiegoSouzaPW" }));
  assert.equal(result.action, "approved");
});

test("the protected-approved label writes the protected context", async (t) => {
  const { fake, handle } = await setup(t);
  const result = await handle(labelEvent({ label: "protected-approved" }));
  assert.deepEqual(result, {
    action: "approved",
    kind: "protected",
    sha: HEAD,
    actor: "diegosouzapw",
  });
  assert.equal(fake.statuses.get(HEAD)[0].context, "omni-queue/protected-approval");
  assert.equal(fake.statuses.get(HEAD)[0].state, "success");
});

test("a non-approver's label writes no status and comments once", async (t) => {
  const { fake, handle } = await setup(t);
  const first = await handle(labelEvent({ sender: "mallory" }));
  assert.deepEqual(first, { action: "rejected-actor", kind: "queue", sha: HEAD, actor: "mallory" });
  await handle(labelEvent({ sender: "mallory" }));
  await handle(labelEvent({ sender: "mallory", label: "protected-approved" }));
  assert.equal(fake.statuses.get(HEAD), undefined, "no approval status at all");
  const comments = fake.comments.get(5);
  assert.equal(comments.length, 1, "comment-once per PR");
  assert.ok(comments[0].body.includes(commentMarker("not-approver")));
  assert.match(comments[0].body, /`omni-queue` label was applied by `mallory`/);
  assert.match(comments[0].body, /`diegosouzapw`/);
  assert.ok(!/@mallory/.test(comments[0].body), "the comment does not ping the actor");
});

test("unlabeled withdraws the approval with a failure status", async (t) => {
  const { fake, handle } = await setup(t);
  await handle(labelEvent());
  const result = await handle(labelEvent({ action: "unlabeled", sender: "mallory" }));
  assert.deepEqual(result, { action: "withdrawn", kind: "queue", sha: HEAD, actor: "mallory" });
  const [latest, earlier] = fake.statuses.get(HEAD);
  assert.equal(latest.state, "failure");
  assert.equal(latest.context, "omni-queue/approval");
  assert.equal(latest.description, "approval withdrawn by mallory");
  assert.equal(earlier.state, "success");
  const protectedOff = await handle(
    labelEvent({ action: "unlabeled", label: "protected-approved" })
  );
  assert.equal(protectedOff.kind, "protected");
  assert.equal(fake.statuses.get(HEAD)[0].context, "omni-queue/protected-approval");
});

test("shadow mode: unlabeled writes no status at all (nothing red on a PR Mergify still lands)", async (t) => {
  assert.equal(shadowConfig.mode, "shadow");
  const { fake, gh, handle } = await setup(t);
  await handle(labelEvent()); // approvals are recorded in shadow exactly as in live
  for (const label of ["omni-queue", "protected-approved"]) {
    const event = labelEvent({ action: "unlabeled", label, sender: "mallory" });
    reflectEvent(fake, event);
    const from = fake.requests.length;
    const result = await handleLabelEvent({
      gh,
      config: shadowConfig,
      event,
      eventName: "pull_request_target",
    });
    assert.deepEqual(result, { action: "ignored" }, label);
    assert.deepEqual(
      fake.requests.slice(from).filter((r) => r.method !== "GET"),
      [],
      "no write of any kind"
    );
  }
  const statuses = fake.statuses.get(HEAD);
  assert.equal(statuses.length, 1, "only the approval itself");
  assert.equal(statuses[0].state, "success");
  assert.equal(fake.comments.get(5), undefined);
});

test("shadow mode: a non-approver's label writes nothing on the PR, not even the comment", async (t) => {
  const { fake, gh } = await setup(t);
  const event = labelEvent({ sender: "mallory" });
  reflectEvent(fake, event);
  const from = fake.requests.length;
  const result = await handleLabelEvent({
    gh,
    config: shadowConfig,
    event,
    eventName: "pull_request_target",
  });
  assert.deepEqual(result, {
    action: "rejected-actor",
    kind: "queue",
    sha: HEAD,
    actor: "mallory",
  });
  assert.deepEqual(
    fake.requests.slice(from).filter((r) => r.method !== "GET"),
    [],
    "no write of any kind"
  );
  assert.equal(fake.statuses.get(HEAD), undefined);
  assert.equal(fake.comments.get(5), undefined);
});

test("shadow mode: an approver's label still records the approval", async (t) => {
  const { fake, gh } = await setup(t);
  const event = labelEvent();
  reflectEvent(fake, event);
  const result = await handleLabelEvent({
    gh,
    config: shadowConfig,
    event,
    eventName: "pull_request_target",
  });
  assert.equal(result.action, "approved");
  assert.equal(fake.statuses.get(HEAD)[0].state, "success");
});

test("level-triggered: a label already removed again when the job runs writes no success", async (t) => {
  const { fake, handle } = await setup(t);
  // labeled → unlabeled in quick succession; the unlabeled job ran first (failure written).
  await handle(labelEvent({ action: "unlabeled" }));
  assert.equal(fake.statuses.get(HEAD)[0].state, "failure");
  // The late labeled job sees the label absent: it must not resurrect the approval.
  const late = await handle(labelEvent(), "pull_request_target", { reflect: false });
  assert.deepEqual(late, { action: "ignored" });
  assert.equal(fake.statuses.get(HEAD).length, 1);
  assert.equal(fake.statuses.get(HEAD)[0].state, "failure");
});

test("level-triggered: a removal whose label was applied again writes no failure", async (t) => {
  const { fake, handle } = await setup(t);
  // unlabeled → labeled in quick succession; the labeled job ran first (success written).
  await handle(labelEvent());
  assert.equal(fake.statuses.get(HEAD)[0].state, "success");
  // The late unlabeled job sees the label present again: the approval stands.
  const late = await handle(labelEvent({ action: "unlabeled" }), "pull_request_target", {
    reflect: false,
  });
  assert.deepEqual(late, { action: "ignored" });
  assert.equal(fake.statuses.get(HEAD).length, 1);
  assert.equal(fake.statuses.get(HEAD)[0].state, "success");
  // The protected label follows the same rule.
  fake.pulls.get(5).labels.push({ name: "protected-approved" });
  const protectedLate = await handle(
    labelEvent({ action: "unlabeled", label: "protected-approved" }),
    "pull_request_target",
    { reflect: false }
  );
  assert.deepEqual(protectedLate, { action: "ignored" });
  assert.equal(fake.statuses.get(HEAD).length, 1);
});

test("the status goes on the payload head even when the PR head moved since the event", async (t) => {
  const { fake, handle } = await setup(t);
  const newer = sha("pushed-after-the-label");
  fake.pulls.get(5).head.sha = newer;
  const result = await handle(labelEvent());
  assert.equal(result.action, "approved");
  assert.equal(result.sha, HEAD);
  assert.equal(fake.statuses.get(HEAD)[0].state, "success");
  assert.equal(fake.statuses.get(newer), undefined, "the new head is never approved");
  const withdrawn = await handle(labelEvent({ action: "unlabeled" }));
  assert.equal(withdrawn.sha, HEAD);
  assert.equal(fake.statuses.get(HEAD)[0].state, "failure");
  assert.equal(fake.statuses.get(newer), undefined);
});

test("irrelevant labels, unmanaged bases and other events are ignored without writes", async (t) => {
  const { fake, handle } = await setup(t);
  const cases = [
    [labelEvent({ label: "hold" }), "pull_request_target"],
    [labelEvent({ label: "queue" }), "pull_request_target"],
    [labelEvent({ base: "main" }), "pull_request_target"],
    [labelEvent({ base: "release/v3.8.54-rc" }), "pull_request_target"],
    [labelEvent({ state: "closed" }), "pull_request_target"],
    [labelEvent({ head: "not-a-sha" }), "pull_request_target"],
    [labelEvent({ sender: "" }), "pull_request_target"],
    [{ ...labelEvent(), action: "synchronize" }, "pull_request_target"],
    [labelEvent(), "push"],
    [labelEvent(), "issues"],
    // pull_request runs the PR's own copy of approve.mjs: never trusted to write an approval.
    [labelEvent(), "pull_request"],
    [labelEvent({ action: "unlabeled" }), "pull_request"],
  ];
  for (const [event, name] of cases) {
    assert.deepEqual(await handle(event, name), { action: "ignored" }, JSON.stringify(event));
  }
  assert.ok(
    !fake.requests.some((r) => r.method !== "GET"),
    "ignored events never write to the API"
  );
});

test("truncateDescription caps at exactly 140 characters with an ellipsis", () => {
  const long = `approved by ${"x".repeat(200)}`;
  const out = truncateDescription(long);
  assert.equal(out.length, 140);
  assert.ok(out.endsWith("..."));
  assert.equal(out, `${long.slice(0, 137)}...`);
  assert.equal(truncateDescription("x".repeat(140)), "x".repeat(140), "140 is kept whole");
  assert.equal(truncateDescription("x".repeat(141)).length, 140);
});

test("a maximum-length login keeps the whole status description", async (t) => {
  const { fake, gh } = await setup(t);
  const longLogin = `a${"b".repeat(38)}`;
  const wide = { ...config, approvers: [longLogin] };
  await handleLabelEvent({
    gh,
    config: wide,
    event: labelEvent({ action: "unlabeled", sender: longLogin }),
    eventName: "pull_request_target",
  });
  const description = fake.statuses.get(HEAD)[0].description;
  assert.ok(description.length <= 140);
  assert.equal(description, `approval withdrawn by ${longLogin}`);
});

test("main reads the event file and env, exits 0, and never prints the token", async (t) => {
  const fake = await startFakeGitHub({ token: "ghs_mainSecretToken", actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-approve-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const eventPath = join(dir, "event.json");
  writeFileSync(eventPath, JSON.stringify(labelEvent({ head: sha("main-head") })));
  fake.addPull({ number: 5, head: { sha: sha("main-head") }, labels: ["omni-queue"] });
  const logs = [];
  const env = {
    OMNI_QUEUE_TOKEN: "ghs_mainSecretToken",
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_EVENT_NAME: "pull_request_target",
    GITHUB_EVENT_PATH: eventPath,
    GITHUB_API_URL: fake.url,
    GITHUB_SERVER_URL: "https://github.com",
    GITHUB_RUN_ID: "4242",
  };
  assert.equal(await main(env, { log: (m) => logs.push(m) }), 0);
  const status = fake.statuses.get(sha("main-head"))[0];
  assert.equal(status.state, "success");
  assert.equal(status.target_url, "https://github.com/acme/widget/actions/runs/4242");
  assert.ok(logs.some((l) => l.includes('"action":"approved"')));

  fake.inject({
    method: "POST",
    path: /^\/statuses\//,
    status: 403,
    body: { message: "Forbidden" },
  });
  assert.equal(await main(env, { log: (m) => logs.push(m) }), 1);
  assert.match(logs.at(-1), /approval failed: POST .* → 403: Forbidden/);
  assert.equal(await main({ ...env, OMNI_QUEUE_TOKEN: "" }, { log: (m) => logs.push(m) }), 1);
  assert.match(logs.at(-1), /OMNI_QUEUE_TOKEN is not set/);
  assert.equal(
    await main(
      { ...env, GITHUB_EVENT_PATH: join(dir, "missing.json") },
      { log: (m) => logs.push(m) }
    ),
    1
  );
  for (const line of logs) assert.ok(!line.includes("ghs_mainSecretToken"), line);
});

test("main counts only the App's own marker: a planted marker does not mute the warning", async (t) => {
  const fake = await startFakeGitHub({ token: "ghs_x", actor: "mallory" });
  t.after(() => fake.close());
  fake.addPull({ number: 5, head: { sha: HEAD } });
  // A third party pre-posts the hidden marker to suppress the not-approver comment.
  fake.comments.set(5, [
    {
      id: 1,
      body: `nothing to see\n\n${commentMarker("not-approver")}`,
      user: { login: "mallory", type: "User" },
      created_at: "2026-11-13T10:00:00Z",
    },
  ]);
  fake.actor = "omni-queue[bot]";
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-approve-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const eventPath = join(dir, "event.json");
  writeFileSync(eventPath, JSON.stringify(labelEvent({ sender: "mallory" })));
  // The warning is a live-mode write (shadow writes nothing on a pull request), and main()
  // reads the committed config: hand it the live one, whatever the committed mode.
  const configPath = join(dir, "config.json");
  writeFileSync(configPath, JSON.stringify(config));
  const env = {
    OMNI_QUEUE_TOKEN: "ghs_x",
    OMNI_QUEUE_CONFIG: configPath,
    GITHUB_REPOSITORY: fake.repository,
    GITHUB_EVENT_NAME: "pull_request_target",
    GITHUB_EVENT_PATH: eventPath,
    GITHUB_API_URL: fake.url,
  };
  assert.equal(await main(env, { log: () => {} }), 0);
  const comments = fake.comments.get(5);
  assert.equal(comments.length, 2, "the bot posted its own warning despite the planted marker");
  assert.equal(comments[1].user.login, "omni-queue[bot]");
  assert.match(comments[1].body, /not an omni-queue approver/);
  // A second run sees the bot's marker and stays quiet.
  assert.equal(await main(env, { log: () => {} }), 0);
  assert.equal(fake.comments.get(5).length, 2);
});
