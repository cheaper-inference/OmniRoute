import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Reply } from "../../../bin/cli/claude-tasks/events.ts";
import { fixture, nodeSummary } from "./_helpers/claudeTaskFixture.ts";

const focused = "node --test spec.js";
const criterion = "Run focused | check=" + focused + " | files=source.ts,spec.js";
const chain = "Create | wrote=shared.md\nUpdate | wrote=shared.md | after=R1";

function scenario(t: TestContext, plan = criterion) {
  const f = fixture(t);
  for (const file of ["source.ts", "spec.js"]) writeFileSync(join(f.project, file), file, "utf8");
  if (plan) assert.equal(f.act("persist", plan).decision, undefined);
  const tool = (id: string, command = focused, agent_id?: string) => ({
    tool_name: "Bash",
    tool_use_id: id,
    tool_input: { command },
    agent_id,
  });
  const run = (
    id: string,
    stdout = nodeSummary(),
    exitCode = 0,
    command = focused,
    child?: string
  ) => {
    const event = tool(id, command, child);
    f.event("PreToolUse", event);
    f.event(exitCode ? "PostToolUseFailure" : "PostToolUse", {
      ...event,
      tool_response: { stdout, exitCode },
    });
  };
  const shared = join(f.project, "shared.md");
  const beginWrite = (id: string, file: string, content: string, tool_name = "Write") => {
    const file_path = join(f.project, file);
    const event = { tool_name, tool_use_id: id, tool_input: { file_path, content } };
    f.event("PreToolUse", event);
    writeFileSync(file_path, content, "utf8");
    return { ...event, tool_response: { filePath: file_path } };
  };
  const edit = (id: string, content: string) =>
    f.event("PostToolUse", beginWrite(id, "shared.md", content));
  const mapTask = (id: string) => {
    const task = { task_id: "task-" + id, task_subject: "[" + id + "] mapped" };
    f.event("TaskCreated", task);
    return () => f.event("TaskCompleted", task);
  };
  return { ...f, run, tool, shared, edit, beginWrite, mapTask };
}

test("A1 a later failure overrides a pass at Stop until a fresh complete pass", (t) => {
  const f = scenario(t);
  f.run("one");
  assert.equal(f.local().verified, 1);
  f.run("two", "# pass 0\n# fail 1", 1);
  const stop = f.event("Stop");
  assert.notEqual(f.local().state, "verified");
  assert.equal(f.local().items[0].blocker, "check_failed");
  assert.match(stop.reason ?? "", /Continue R1/);
  f.run("one");
  assert.equal(f.local().verified, 0);
  f.run("three");
  f.event("Stop");
  assert.equal(f.local().state, "verified");
});

test("A1 a zero exit with cancelled tests cannot complete the checklist", (t) => {
  const f = scenario(t);
  f.run("cancelled", "# pass 1\n# fail 0\n# cancelled 1");
  f.event("Stop");
  assert.equal(f.local().verified, 0);
  assert.equal(f.local().items[0].blocker, "check_incomplete");
});

test("A1 simultaneous attempts, duplicate and delayed receipts survive compaction in start order", (t) => {
  const f = scenario(t);
  f.run("first");
  f.run("other", "failure", 2, "npm run build");
  assert.equal(f.local().verified, 1);
  const older = f.tool("older");
  const latest = f.tool("latest");
  f.event("PreToolUse", older);
  f.event("PreToolUse", latest);
  f.event("PreToolUse", older);
  f.event("SessionStart", { source: "compact" });
  assert.equal(f.local().pendingTools, 2);
  assert.equal(f.local().verified, 0);
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().state, "waiting");
  f.event("PostToolUseFailure", { ...latest, error: "Exit code 1\nfailed" });
  f.event("PostToolUse", { ...older, tool_response: { exitCode: 0, stdout: nodeSummary() } });
  f.run("latest");
  f.event("Stop");
  assert.equal(f.local().items[0].blocker, "check_failed");
  assert.equal(f.local().pendingTools, 0);
  f.run("newest");
  f.event("Stop");
  assert.equal(f.local().state, "verified");
});

test("A1 a child failure reopens the parent and downstream evidence", (t) => {
  const f = scenario(t, criterion + "\nOverall | check=node --test | files=source.ts | after=R1");
  f.run("parent");
  f.run("all", nodeSummary(3), 0, "node --test");
  assert.equal(f.local().verified, 2);
  f.event("SubagentStart", { agent_id: "child" });
  f.run("parent", "not ok 1", 1, focused, "child");
  f.event("SubagentStop", { agent_id: "child" });
  f.event("Stop");
  assert.equal(f.local().verified, 0);
  assert.equal(f.local().items[1].status, "stale");
  f.run("again");
  assert.equal(f.local().verified, 1);
  assert.match(f.event("Stop").reason ?? "", /Continue R2/);
});

test("A1 a result started before a dependency was reverified cannot prove newer work", (t) => {
  const f = scenario(t, criterion + "\nOverall | check=node --test | files=source.ts | after=R1");
  f.run("parent");
  const event = f.tool("downstream", "node --test");
  f.event("PreToolUse", event);
  f.run("repeat");
  f.event("PostToolUse", { ...event, tool_response: { stdout: nodeSummary(), exitCode: 0 } });
  assert.equal(f.local().verified, 1);
  f.run("current", nodeSummary(3), 0, "node --test");
  f.event("Stop");
  assert.equal(f.local().state, "verified");
});

test("A1 an interrupted or denied attempt cannot restore evidence or silently retry", (t) => {
  for (const kind of ["PermissionDenied", "PostToolUseFailure"]) {
    const f = scenario(t);
    f.run("pass");
    const event = f.tool("retry");
    f.event("PreToolUse", event);
    f.event(kind, { ...event, is_interrupt: kind === "PostToolUseFailure" });
    assert.equal(f.event("Stop").decision, undefined);
    assert.equal(f.local().verified, 0);
    assert.equal(f.local().followUps, 0);
    assert.equal(
      f.local().items[0].blocker,
      kind === "PermissionDenied" ? "permission_denied" : "interrupted"
    );
  }
});

test("A1 a pass followed by incomplete results loses its proof and records why", (t) => {
  for (const [tool_response, reason] of [
    [{ exitCode: 0, stdout: nodeSummary().replace("skipped 0", "skipped 1") }, "check_incomplete"],
    [{ exitCode: 0, stdout: nodeSummary().replace("tests 1", "tests 2") }, "check_incomplete"],
    [{ exitCode: 0, stdout: nodeSummary().replace("fail 0", "fail x") }, "check_incomplete"],
    [{ exitCode: 0, stdout: nodeSummary(0) }, "check_incomplete"],
    [{ exitCode: 0, stdout: "# pass 1\n# fail 0" }, "check_incomplete"],
    [{ exitCode: 0, stdout: nodeSummary(), stderr: "not ok 1" }, "check_incomplete"],
    [{ exitCode: 0, stdout: nodeSummary(), backgroundTaskId: "unresolved" }, "outcome_unknown"],
    [{ exitCode: 0, exit_code: 1, stdout: nodeSummary() }, "outcome_unknown"],
    [{ stdout: nodeSummary() }, "execution_metadata_missing"],
  ] as const) {
    const f = scenario(t);
    f.run("pass");
    const event = f.tool("partial");
    f.event("PreToolUse", event);
    f.event("PostToolUse", { ...event, tool_response });
    f.event("Stop");
    assert.equal(f.local().verified, 0);
    assert.equal(f.local().items[0].blocker, reason);
    assert.equal(f.local().followUps, 0);
  }
});

const cargo =
  "running 2 tests\ntest result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s";
const vitest = "Test Files  1 passed (1)\nTests  2 passed (2)\nDuration  1.32s";
const jest = "Test Suites: 1 passed, 1 total\nTests: 2 passed, 2 total\nTime: 0.234 s";
test("A1 runner summaries require terminal totals and positive coverage", (t) => {
  for (const [command, stdout, expected] of [
    [focused, nodeSummary(2).replaceAll("# ", "ℹ ").replaceAll("\n", "\r\n"), 1],
    ["cargo test", cargo, 1],
    ["cargo test", cargo.replace("0 filtered", "1 filtered"), 0],
    ["cargo test", cargo.replace("running 2", "running 3"), 0],
    ["cargo test", cargo + "\ntest result: FAILED. 1 passed; 1 failed", 0],
    ["npm test", vitest, 1],
    ["npm test", vitest.replace("(2)", "(3)"), 0],
    ["npm test", jest, 1],
    ["npm test", jest.replace("1 passed, 1", "1 failed, 1"), 0],
    ["pytest", "=== 2 passed in 0.38s ===", 1],
    ["npm test", "I think 3 passed with 0 failed today", 0],
    ["npm test", "Tests 3 passed", 0],
    [focused, cargo, 0],
    [focused, nodeSummary() + "\n" + nodeSummary(), 0],
  ] as const) {
    const f = scenario(t, "Check | check=" + command + " | files=spec.js");
    f.run("check", stdout, 0, command);
    f.event("Stop");
    assert.equal(f.local().verified, expected, stdout);
  }
});

test("A2 a premature mapped task names its prerequisite and reserves only one continuation", (t) => {
  const f = scenario(t, "First | wrote=source.ts\nSecond | wrote=spec.js | after=R1");
  const task = { task_id: "t2", task_subject: "[R2] second" };
  f.event("TaskCreated", task);
  assert.deepEqual(f.event("TaskCompleted", { task_id: "unknown" }), {});
  const veto = f.event("TaskCompleted", task);
  assert.equal(veto.decision, "block");
  assert.match(veto.reason ?? "", /Continue R1/);
  assert.equal(f.event("TaskCompleted", task).decision, "block");
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().followUps, 1);
  f.event("PreToolUse", {
    tool_name: "Write",
    tool_use_id: "w",
    tool_input: { file_path: "source.ts" },
  });
  assert.equal(f.event("TaskCompleted", task).decision, "block");
  f.act("cancel");
  assert.equal(f.local().state, "cancelled");
  assert.deepEqual(f.event("Stop"), {});
});

const overlapping = "Check | check=node --test spec.js | files=spec.js\nUpdate | wrote=spec.js";

function expectVeto(complete: () => Reply) {
  const veto = complete();
  assert.equal(veto.decision, "block");
  assert.equal(veto.continue, false);
  assert.deepEqual(complete(), veto);
}

for (const receipt of ["PostToolUse", "PostToolUseFailure"]) {
  test("A2 a changed check needs a fresh pass after " + receipt, (t) => {
    const f = scenario(t, overlapping);
    const complete = f.mapTask("R1");
    f.run("initial");
    const before = f.local().items[0];
    const write = f.beginWrite("update", "spec.js", "changed");
    expectVeto(complete);
    assert.deepEqual(f.local().items[0], before);
    assert.equal(f.local().followUps, 0);

    f.event(receipt, write);
    const [check, update] = f.local().items;
    assert.equal(check.status, "stale");
    assert.equal(update.status, receipt === "PostToolUse" ? "verified" : "blocked");
    assert.match(f.event("Stop").reason ?? "", /Continue R1/);
    expectVeto(complete);
    assert.deepEqual(f.event("Stop"), {});
    assert.equal(f.local().followUps, 1);
    f.run("fresh");
    assert.deepEqual(complete(), {});
    f.event("Stop");
    assert.equal(f.local().state, receipt === "PostToolUse" ? "verified" : "blocked");
    assert.equal(f.local().followUps, 1);
  });
}

test("A2 a missing write receipt holds only tasks that depend on the edited file", (t) => {
  const f = scenario(
    t,
    `${overlapping}
Independent | check=node --test | files=source.ts
Review | after=R1
Sign off | after=R4`
  );
  const independent = f.mapTask("R3");
  const signOff = f.mapTask("R5");
  f.run("focused");
  f.run("other", nodeSummary(), 0, "node --test");
  f.act("resume", "--accept=R4");
  f.act("resume", "--accept=R5");
  assert.equal(f.local().verified, 4);
  f.beginWrite("pending", "spec.js", "new contents");
  f.event("SessionStart", { source: "compact" });
  expectVeto(signOff);
  assert.deepEqual(independent(), {});
  assert.deepEqual(f.event("Stop"), {});
  assert.equal(f.local().state, "waiting");
  assert.equal(f.local().pendingTools, 1);
  assert.equal(f.local().followUps, 0);
  assert.equal(f.local().verified, 4);
});

test("A2 a failed write that left the file intact releases the original proof", (t) => {
  const f = scenario(t, overlapping);
  const complete = f.mapTask("R1");
  f.run("initial");
  const write = { tool_use_id: "same", tool_name: "Edit", tool_input: { file_path: "./spec.js" } };
  f.event("PreToolUse", write);
  expectVeto(complete);
  f.event("PostToolUseFailure", { ...write, error: "Edit failed" });
  assert.deepEqual(complete(), {});
  assert.equal(f.local().verified, 1);
  assert.equal(f.local().followUps, 0);
});

test("A2 an edit without a write criterion settles before unrelated work finishes", (t) => {
  const f = scenario(t);
  const complete = f.mapTask("R1");
  f.run("initial");
  const unrelated = f.beginWrite("other", "other.txt", "independent");
  assert.deepEqual(complete(), {});
  assert.equal(f.local().state, "active");
  const edit = f.beginWrite("edit", "source.ts", "new source", "MultiEdit");
  expectVeto(complete);
  f.event("PostToolUse", edit);
  expectVeto(complete);
  assert.equal(f.local().items[0].status, "stale");
  assert.equal(f.local().followUps, 0);
  f.event("PostToolUse", unrelated);
  assert.match(f.event("Stop").reason ?? "", /Continue R1/);
  assert.equal(f.local().followUps, 1);
});

test("A2 a pending ordered edit preserves its predecessor through an unrelated check", (t) => {
  const f = scenario(t, chain + "\n" + criterion);
  const complete = f.mapTask("R1");
  f.edit("create", "draft");
  const original = f.local().items[0];
  const update = f.beginWrite("update", "shared.md", "draft and changes");
  expectVeto(complete);
  f.run("independent");
  assert.deepEqual(f.local().items[0], original);
  f.event("PostToolUse", update);
  assert.deepEqual(complete(), {});
  f.event("Stop");
  assert.equal(f.local().state, "verified");
  assert.equal(f.local().followUps, 0);
});

test("A2 ordered writes preserve earlier evidence only for a continuous chain", (t) => {
  const f = scenario(t, chain);
  f.edit("create", "draft");
  assert.match(f.event("Stop").reason ?? "", /Continue R2/);
  f.edit("update", "draft and changes");
  writeFileSync(join(f.project, "unrelated"), "outside", "utf8");
  f.event("Stop");
  assert.equal(f.local().state, "verified");
  assert.equal(f.local().verified, 2);
  assert.equal(f.local().followUps, 1);
});

test("A2 an external change between writes or before Stop invalidates the chain without an automatic overwrite", (t) => {
  for (const timing of ["between", "after"]) {
    const f = scenario(t, chain);
    f.edit("create", "draft");
    if (timing === "between") writeFileSync(f.shared, "outside", "utf8");
    f.edit("update", "draft and changes");
    if (timing === "after") writeFileSync(f.shared, "outside", "utf8");
    assert.equal(f.event("Stop").decision, undefined);
    assert.equal(f.local().verified, 0);
    assert.equal(f.local().state, "blocked");
  }
});

test("A2 parallel same-file writes cannot create an ordered chain", (t) => {
  const f = scenario(t, chain);
  const event = (id: string) => ({
    tool_name: "Write",
    tool_use_id: id,
    tool_input: { file_path: f.shared },
    tool_response: { filePath: f.shared },
  });
  for (const id of ["first", "second"]) f.event("PreToolUse", event(id));
  for (const id of ["first", "second"]) {
    writeFileSync(f.shared, id, "utf8");
    f.event("PostToolUse", event(id));
  }
  f.event("Stop");
  assert.equal(f.local().verified, 0);
  assert.equal(f.local().state, "blocked");
});

test("A2 ambiguous same-file plans require an ordered dependency before starting", (t) => {
  const f = scenario(t, "");
  for (const plan of [
    "One | wrote=shared.md\nTwo | wrote=./shared.md",
    "One | wrote=shared.md\nCheck | check=node --test | files=shared.md | after=R1\nTwo | wrote=shared.md | after=R1,R2",
  ]) {
    assert.equal(f.act("persist", plan).decision, "block");
    assert.equal(f.local().state, "inactive");
  }
});

test("A2 five steps keep the ordered writes, rerun checks over changed bytes and require final review", (t) => {
  const f = scenario(
    t,
    [
      "Create | wrote=shared.md",
      "Run focused | check=node --test spec.js | files=shared.md,spec.js | after=R1",
      "Update | wrote=shared.md | after=R1",
      "Final check | check=node --test | files=shared.md | after=R2,R3",
      "Review | after=R4",
    ].join("\n")
  );
  f.edit("create", "draft");
  assert.equal(f.event("Stop").decision, "block");
  f.run("initial");
  f.edit("update", "draft and changes");
  assert.match(f.event("Stop").reason ?? "", /Continue R2/);
  assert.deepEqual(
    f.local().items.map((item) => item.status),
    ["verified", "stale", "verified", "pending", "pending"]
  );
  f.run("repeat");
  f.run("final", nodeSummary(3), 0, "node --test");
  assert.match(f.event("Stop").reason ?? "", /Continue R5/);
  f.act("resume", "--accept=R5");
  f.event("Stop");
  assert.equal(f.local().verified, 5);
  assert.equal(f.local().state, "verified");
});

function freshResume(f: ReturnType<typeof scenario>, launch = "launch-c") {
  if (launch === "launch-c")
    f.db.exec(
      "INSERT INTO launch_sessions VALUES ('launch-c','claude','one','2050-01-01T00:00:00Z',NULL)"
    );
  const identity = { session_id: "new-" + launch, prompt_id: "fresh" };
  f.event("SessionStart", identity, launch);
  return (args: string) =>
    f.event(
      "UserPromptExpansion",
      {
        ...identity,
        expansion_type: "slash_command",
        command_name: "omniroute:resume",
        command_source: "plugin",
        command_args: args,
      },
      launch
    );
}

test("A3 an unchanged approved plan restores exact criteria only to the owning session", (t) => {
  const f = scenario(t, "");
  const filename = join(f.project, "original plan.md");
  writeFileSync(filename, criterion, "utf8");
  f.act("persist", '--plan "original plan.md"');
  f.event("SessionEnd");
  const { runId } = f.local();
  const wrong = freshResume(f, "launch-b")(runId);
  assert.equal(wrong.decision, "block");
  assert.doesNotMatch(JSON.stringify(wrong), /node --test|spec.js/);
  const resume = freshResume(f);
  writeFileSync(filename, criterion + " changed", "utf8");
  const changed = resume(runId);
  assert.equal(changed.decision, "block");
  assert.match(changed.reason ?? "", /original plan/i);
  assert.doesNotMatch(JSON.stringify(changed), /node --test|spec.js/);
  writeFileSync(filename, criterion, "utf8");
  const accepted = resume(runId);
  assert.match(accepted.hookSpecificOutput?.additionalContext ?? "", /node --test spec.js/);
  assert.match(accepted.hookSpecificOutput?.additionalContext ?? "", /source.ts/);
  assert.doesNotMatch(accepted.systemMessage ?? "", /node --test|spec.js/);
  const stop = f.event("Stop", { session_id: "new-launch-c", prompt_id: "fresh" }, "launch-c");
  assert.doesNotMatch(JSON.stringify(stop), /node --test|spec.js/);
});

test("A3 inline checks require digest-matched reattachment across a restart", (t) => {
  const f = scenario(t, "First | wrote=shared.md\n" + criterion + " | after=R1");
  f.edit("create", "draft");
  const event = f.tool("incomplete");
  f.event("PreToolUse", event);
  f.event("Interrupt");
  const resume = freshResume(f);
  const { runId } = f.local();
  const denied = resume(runId + " --reconciled");
  assert.equal(denied.decision, "block");
  assert.match(denied.reason ?? "", /--attach=R2/);
  assert.equal(resume(runId + " --reconciled --attach=R2 another command").decision, "block");
  assert.equal(f.local().verified, 1);
  assert.equal(f.local().pendingTools, 1);
  const allowed = resume(runId + " --reconciled --attach=R2 " + focused);
  assert.equal(allowed.decision, undefined);
  assert.match(allowed.hookSpecificOutput?.additionalContext ?? "", /node --test spec.js/);
  assert.match(allowed.hookSpecificOutput?.additionalContext ?? "", /source.ts/);
  f.event("PostToolUse", { ...event, tool_response: { stdout: nodeSummary(), exitCode: 0 } });
  assert.equal(f.local().verified, 1);
  const identity = { session_id: "new-launch-c", prompt_id: "fresh" };
  const next = { ...f.tool("new"), ...identity };
  f.event("PreToolUse", next, "launch-c");
  f.event(
    "PostToolUse",
    { ...next, tool_response: { stdout: nodeSummary(), exitCode: 0 } },
    "launch-c"
  );
  f.event("Stop", identity, "launch-c");
  assert.equal(f.local().verified, 2);
  assert.equal(f.local().state, "verified");
  assert.doesNotMatch(JSON.stringify(f.local()), /node --test|spec.js/);
  assert.doesNotMatch(
    readFileSync(join(f.dir, "claude-tasks", "ledger.sqlite"), "latin1"),
    /node --test/
  );
});

test("A3 restarting the same launch requires confirmation of missing inline criteria", (t) => {
  const f = scenario(t);
  f.event("SessionStart", { source: "resume" });
  const missing = f.act("resume");
  assert.equal(missing.decision, "block");
  assert.match(missing.reason ?? "", /--attach=R1/);
  assert.equal(f.act("resume", "--attach=R1 " + focused).decision, undefined);
  f.run("complete");
  f.event("Stop");
  assert.equal(f.local().state, "verified");
});

test("A1 both native Node reporters can prove real completed tests", (t) => {
  for (const reporter of ["tap", "spec"]) {
    const command = "node --test --test-reporter=" + reporter + " spec.js";
    const f = scenario(t, criterion.replace(focused, command));
    writeFileSync(
      join(f.project, "spec.js"),
      'require("node:test").test("one sample", () => {});',
      "utf8"
    );
    const result = spawnSync(
      process.execPath,
      ["--test", "--test-reporter=" + reporter, "spec.js"],
      {
        cwd: f.project,
        encoding: "utf8",
        timeout: 5000,
        env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, NO_COLOR: "1" },
      }
    );
    assert.equal(result.status, 0);
    f.run("check", result.stdout, result.status, command);
    f.event("Stop");
    assert.equal(f.local().state, "verified");
  }
});

test("A1 reject contradictory execution status and mixed or split reports", (t) => {
  for (const data of [
    { status: "cancelled", stdout: nodeSummary() },
    { cancelled: true, stdout: nodeSummary() },
    {
      stdout: nodeSummary().split("\n").slice(0, 4).join("\n"),
      stderr: nodeSummary().split("\n").slice(4).join("\n"),
    },
    { stdout: vitest + "\n" + nodeSummary() },
    { stdout: nodeSummary().replace("# suites 0", "ℹ suites 0") },
  ]) {
    const f = scenario(t, criterion.replace(focused, "npm test"));
    const event = f.tool("mixed", "npm test");
    f.event("PreToolUse", event);
    f.event("PostToolUse", { ...event, tool_response: { exitCode: 0, ...data } });
    f.event("Stop");
    assert.equal(f.local().verified, 0);
  }
});

test("A1 a newer successful attempt wins only once all receipts arrive", (t) => {
  const f = scenario(t);
  const old = f.tool("slow");
  f.event("PreToolUse", old);
  f.run("new");
  f.event("Stop");
  assert.equal(f.local().state, "waiting");
  f.event("PostToolUseFailure", { ...old, error: "Exit code 1\nnot ok 1" });
  f.event("Stop");
  assert.equal(f.local().state, "verified");
});

test("A1 a failing test mentioning permission denial does not create a denied action", (t) => {
  const f = scenario(t);
  const event = f.tool("check");
  f.event("PreToolUse", event);
  f.event("PostToolUseFailure", { ...event, error: "Exit code 1\nnot ok 1 - permission denied" });
  assert.equal(f.local().items[0].blocker, "check_failed");
});

test("A1 a changed scope reopens previous checks even if the files are unchanged", (t) => {
  const f = scenario(t, criterion + "\nReview");
  f.run("current");
  assert.equal(f.local().verified, 1);
  f.act("resume", "--amend=R2 Review behavior");
  assert.equal(f.local().scopeRevision, 2);
  assert.equal(f.local().verified, 0);
  f.run("current");
  assert.equal(f.local().verified, 0);
  f.run("new");
  assert.equal(f.local().verified, 1);
});

test("A2 a matching write path cannot claim another writer's bytes", (t) => {
  const f = scenario(t, chain);
  f.edit("first", "draft");
  const next = {
    tool_use_id: "second",
    tool_name: "Write",
    tool_input: { file_path: f.shared, content: "intended" },
  };
  f.event("PreToolUse", next);
  writeFileSync(f.shared, "unrelated overwrite", "utf8");
  f.event("PostToolUse", { ...next, tool_response: { filePath: f.shared } });
  f.event("Stop");
  assert.equal(f.local().verified, 0);
  assert.equal(f.local().state, "blocked");
});

test("A3 pause cannot remove the requirement to reattach after restart", (t) => {
  const f = scenario(t);
  f.event("SessionStart", { source: "resume" });
  f.act("pause");
  assert.match(f.act("resume").reason ?? "", /--attach=R1/);
  assert.equal(f.act("resume", "--attach=R1 " + focused).decision, undefined);
});

function reader(t: TestContext, delayedStart = false) {
  const f = scenario(t);
  const agent_id = "reader1";
  const tool = { tool_name: "Agent", tool_use_id: "agent1" };
  const response = {
    status: "async_launched",
    isAsync: true,
    agentId: agent_id,
    outputFile: "/tmp/reader.output",
  };
  const prompt = [
    "<task-notification>",
    "<task-id>reader1</task-id>",
    "<tool-use-id>agent1</tool-use-id>",
    "<output-file>/tmp/reader.output</output-file>",
    "<status>completed</status>",
    "<summary>Reader completed</summary>",
    "<note>Details</note>",
    "<result>Read the original</result>",
    "<usage><subagent_tokens>10</subagent_tokens><tool_uses>0</tool_uses><duration_ms>1</duration_ms></usage>",
    "</task-notification>",
  ].join("\n");
  f.event("PreToolUse", tool);
  if (!delayedStart) f.event("SubagentStart", { agent_id });
  f.event("PostToolUse", { ...tool, tool_response: response });
  if (delayedStart) f.event("SubagentStart", { agent_id });
  f.event("Stop", { background_tasks: [{}] });
  const done = () =>
    f.event("SubagentStop", { agent_id, last_assistant_message: "Read the original" });
  const submit = (text = prompt) =>
    f.event("UserPromptSubmit", { prompt_id: "returned", prompt: text });
  return { ...f, done, submit, prompt };
}

test("A4 a native background return is bound to its stopped child and consumed once", (t) => {
  const f = reader(t);
  f.done();
  f.submit();
  assert.equal(f.local().state, "active");
  assert.deepEqual(f.event("Stop"), {});
  assert.match(f.event("Stop", { prompt_id: "returned" }).reason ?? "", /Continue R1/);
  assert.equal(f.local().followUps, 1);
  f.submit();
  assert.equal(f.local().state, "paused");
  assert.equal(f.local().followUps, 1);
});

test("A4 incomplete or changed notifications and human prompts still checkpoint the run", (t) => {
  for (const change of [
    "reader1",
    "agent1",
    "/tmp/reader.output",
    "completed",
    "Read the original",
    "ordinary prompt",
    "early",
    "extra",
  ]) {
    const f = reader(t);
    if (change !== "early") f.done();
    if (change === "ordinary prompt") f.submit(change);
    else if (change === "extra") f.submit(f.prompt + "\nChange topic");
    else f.submit(f.prompt.replace(change, "different"));
    assert.equal(f.local().reason, "intervened", change);
    assert.deepEqual(f.event("Stop", { prompt_id: "returned" }), {});
    assert.equal(f.local().followUps, 0);
  }
});

test("A4 native handback cannot resume an interrupted run or hide another live reader", (t) => {
  const a = reader(t);
  a.event("Interrupt");
  a.done();
  a.submit();
  assert.equal(a.local().state, "paused");
  assert.equal(a.local().followUps, 0);
  const b = reader(t, true);
  b.event("SubagentStart", { agent_id: "sibling" });
  b.done();
  b.submit();
  assert.deepEqual(b.event("Stop", { prompt_id: "returned" }), {});
  b.event("SubagentStop", { agent_id: "sibling" });
  assert.equal(b.local().children, 0);
  assert.match(b.event("Stop", { prompt_id: "returned" }).reason ?? "", /Continue R1/);
});
