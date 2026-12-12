import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { control, handle } from "../../../bin/cli/claude-tasks/controller.ts";

function fixture(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "persistent demo "));
  const project = join(dir, "پروژه Sample");
  mkdirSync(project);
  const db = new DatabaseSync(join(dir, "storage.sqlite"));
  db.exec(`CREATE TABLE launch_sessions(id TEXT PRIMARY KEY,tool_id TEXT,parent_key_id TEXT,expires_at TEXT,revoked_at TEXT);
  INSERT INTO launch_sessions VALUES ('launch-a','claude','one','2050-01-01T00:00:00Z',NULL),('launch-b','claude','two','2050-01-01T00:00:00Z',NULL);
  CREATE TABLE agent_sessions(id TEXT,client_session_id TEXT,client TEXT,api_key_id TEXT);
  INSERT INTO agent_sessions VALUES ('agent','launch-a','claude','one');
  CREATE TABLE usage_history(id INTEGER PRIMARY KEY,agent_session_id TEXT,api_key_id TEXT,timestamp TEXT,tokens_input INTEGER,tokens_output INTEGER,usage_provenance TEXT);`);
  t.after(() => {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });
  let now = Date.parse("2026-12-12T01:00:00Z");
  let prompt = 0;
  const event = (name: string, data: Record<string, unknown> = {}, launch = "launch-a") =>
    handle(
      dir,
      launch,
      { session_id: "s1", cwd: project, hook_event_name: name, prompt_id: "p" + prompt, ...data },
      now
    );
  const act = (name: string, args = "") =>
    event("UserPromptExpansion", {
      prompt_id: "p" + ++prompt,
      expansion_type: "slash_command",
      command_name: "omniroute:" + name,
      command_args: args,
      command_source: "plugin",
    });
  const local = (cmd = "status") => control(dir, project, cmd, now);
  const write = (i: number, content = "sample " + i) => {
    const file_path = join(project, "نمونه " + i);
    event("PreToolUse", { tool_name: "Write", tool_use_id: "w" + i, tool_input: { file_path } });
    writeFileSync(file_path, content);
    return event("PostToolUse", {
      tool_name: "Write",
      tool_use_id: "w" + i,
      tool_input: { file_path },
      tool_response: { type: "create", filePath: file_path },
    });
  };
  event("SessionStart", { source: "startup" });
  return {
    dir,
    db,
    project,
    event,
    act,
    write,
    local,
    tick: (ms: number) => {
      now += ms;
    },
  };
}

const plan = Array.from(
  { length: 5 },
  (_, i) => i + 1 + ". Implement item " + (i + 1) + " | wrote=نمونه " + (i + 1)
).join("\n");

test("claims cannot replace per-item evidence or force completion", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  for (let i = 1; i <= 5; i++) {
    f.write(i);
    const stop = f.event("Stop", {
      last_assistant_message:
        i === 1 ? "I completed one item. Four remain." : "Everything is complete",
      stop_hook_active: i > 1,
    });
    assert.equal(stop.decision, i === 5 ? undefined : "block");
    assert.equal(f.local().verified, i);
  }
  assert.equal(f.local().state, "verified");
  assert.equal(f.local().followUps, 4);
});

test("Persian numbering and mixed script Markdown have the same decisions", (t) => {
  const f = fixture(t);
  const fa = plan
    .replace(/Implement item/g, "پیاده‌سازی مورد")
    .replace(/^[1-5]/gm, (n) => "۰۱۲۳۴۵"[Number(n)]);
  writeFileSync(join(f.project, "طرح one.md"), "# Scope\n" + fa);
  f.act("persist", '--plan "طرح one.md"');
  f.write(1);
  const stop = f.event("Stop", { last_assistant_message: "چهار مورد باقی مانده است" });
  assert.match(stop.reason ?? "", /R2, R3, R4, R5/);
  assert.equal(f.local().verified, 1);
  writeFileSync(join(f.project, "طرح one.md"), fa.slice(0, 39));
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().reason, "scope_changed");
  assert.equal(f.act("resume").decision, "block");
});

test("missing authorization, ordinary prompts and malformed plans never schedule", (t) => {
  const f = fixture(t);
  assert.deepEqual(f.event("Stop"), {});
  assert.equal(f.act("persist", "--plan ../outside.md").decision, "block");
  assert.equal(f.act("persist", "A | wrote=../outside").decision, "block");
  assert.equal(f.act("persist", "A | after=R2").decision, "block");
  assert.equal(f.act("persist", "A | check=npm test").decision, "block");
  assert.equal(
    f.act("persist", "A | check=npm test | files=a\nB | check=npm test | files=b").decision,
    "block"
  );
  assert.equal(f.local().state, "inactive");
  f.act("persist", plan);
  f.event("UserPromptSubmit", { prompt: "Please explain something else", prompt_id: "p2" });
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().state, "paused");
  f.act("resume");
  f.db.exec("UPDATE launch_sessions SET revoked_at='now'");
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().reason, "authorization_required");
});

test("a denied write blocks just its item and requires an explicit unblock", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.write(1);
  f.event("PostToolUseFailure", {
    tool_name: "Write",
    tool_use_id: "denied",
    tool_input: { file_path: join(f.project, "نمونه 2") },
    error: "User denied permission",
  });
  for (let i = 3; i <= 5; i++) {
    const next = f.event("Stop");
    assert.equal(next.decision, "block");
    assert.doesNotMatch(next.reason ?? "", /R2/);
    f.write(i);
  }
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().verified, 4);
  assert.equal(f.local().items[1].blocker, "permission_denied");
  assert.equal(f.local().state, "blocked");
  f.act("resume", "--unblock=R2");
  assert.equal(f.local().items.filter((i) => i.status !== "verified").length, 1);
  f.write(2);
  f.event("Stop");
  assert.equal(f.local().state, "verified");
  assert.equal(f.local().followUps, 3);
});

test("scope corrections retain IDs. Only explicit user review verifies a manual item", (t) => {
  const f = fixture(t);
  f.act("persist", "Review behavior\nSecond | after=R1");
  f.event("Stop", { last_assistant_message: "[x] everything is complete" });
  assert.equal(f.local().verified, 0);
  f.act("resume", "--accept=R1");
  f.act("resume", "--amend=R2 Updated target | wrote=نمونه 2 | after=R1");
  assert.equal(f.local().scopeRevision, 2);
  f.write(2);
  f.event("Stop");
  assert.equal(f.local().verified, 2);
});

test("unrelated, nonzero, skipped and superseded test results do not count", (t) => {
  const f = fixture(t);
  f.act("persist", "Run focused | check=node --test spec.js | files=source.ts,spec.js\nReview");
  const src = join(f.project, "source.ts");
  writeFileSync(src, "original");
  const check = (id: string, stdout: string, exitCode = 0, command = "node --test spec.js") => {
    const task = { tool_use_id: id, tool_name: "Bash", tool_input: { command } };
    f.event("PreToolUse", task);
    f.event("PostToolUse", { ...task, tool_response: { stdout, exitCode } });
  };
  const pass = "# pass 1\n# fail 0\n# skipped 0";
  check("missing", pass);
  assert.equal(f.local().verified, 0);
  writeFileSync(join(f.project, "spec.js"), "checks");
  check("skip", pass + "\n# skipped 1");
  check("failed", pass, 1);
  check("other", pass, 0, "npm run build");
  assert.equal(f.local().verified, 0);
  check("focus", pass);
  assert.equal(f.local().verified, 1);
  writeFileSync(src, "changed after tests");
  f.event("Stop");
  assert.equal(f.local().verified, 0);
  assert.equal(f.local().items[0].status, "stale");
  check("focus", pass);
  assert.equal(f.local().verified, 0);
  check("rerun", pass);
  assert.equal(f.local().verified, 1);
});

test("compaction, duplicate events, mapped tasks and stale prompts share one reservation", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.event("TaskCreated", { task_id: "1", task_subject: "[R1] file one" });
  assert.equal(f.event("TaskCompleted", { task_id: "unknown" }).decision, undefined);
  assert.equal(f.event("TaskCompleted", { task_id: "1" }).decision, "block");
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.event("Stop", { prompt_id: "old" }).decision, undefined);
  f.event("SessionStart", { source: "compact" });
  assert.equal(f.local().followUps, 1);
  f.event("Stop", { stop_hook_active: true });
  assert.equal(f.local().reason, "no_progress");
  f.event("SessionStart", { source: "resume" });
  assert.equal(f.local().state, "paused");
});

test("unrelated subagents cannot claim ownership and pending children never cause polling", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.event("SubagentStart", { agent_id: "child" });
  f.event("PostToolUse", {
    agent_id: "foreign",
    tool_use_id: "x",
    tool_name: "Write",
    tool_input: { file_path: "نمونه 1" },
  });
  assert.equal(f.event("Stop", { agent_id: "child" }).decision, undefined);
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().state, "waiting");
  assert.equal(f.local().followUps, 0);
  f.event("SubagentStop", { agent_id: "child" });
  assert.equal(f.local().state, "active");
  assert.equal(f.event("Stop").decision, "block");
  f.event("SubagentStart", { agent_id: "foreground" });
  f.event("PostToolUse", {
    tool_name: "Agent",
    tool_use_id: "handoff",
    tool_response: { status: "completed", agentId: "foreground", totalTokens: 300 },
  });
  assert.equal(f.local().children, 0);
  assert.equal(f.local().tokens, null);
});

test("one project has one writer. Sessions, keys and prompt generations stay isolated", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.write(1);
  const other = {
    session_id: "s2",
    prompt_id: "p2",
    command_name: "omniroute:cancel",
    command_source: "plugin",
    expansion_type: "slash_command",
  };
  f.event("SessionStart", { session_id: "s2" }, "launch-b");
  for (const launch of ["launch-a", "launch-b"]) {
    f.event("UserPromptExpansion", other, launch);
    f.event(
      "UserPromptExpansion",
      { ...other, command_name: "omniroute:persist", command_args: plan },
      launch
    );
    assert.equal(f.event("Stop", other, launch).decision, undefined);
  }
  assert.equal(f.local().state, "active");
  assert.equal(f.local().verified, 1);
  assert.throws(() => f.local("cancel:another"));
  f.event("Stop");
  f.local("pause:" + f.local().runId);
  assert.deepEqual(f.event("Stop"), {});
  f.act("resume");
  f.event("PreToolUse", { tool_name: "Bash", tool_use_id: "pending" });
  f.local("cancel:" + f.local().runId);
  f.event("PostToolUse", {
    tool_name: "Bash",
    tool_use_id: "pending",
    tool_response: { exitCode: 0 },
  });
  assert.equal(f.act("resume").decision, "block");
  assert.equal(f.local().state, "cancelled");
  assert.equal(f.event("Stop").decision, undefined);
});

test("reported usage is inclusive, deduplicated and scoped to launch, time and key", (t) => {
  const f = fixture(t);
  const add = f.db.prepare(
    "INSERT INTO usage_history(agent_session_id,api_key_id,timestamp,tokens_input,tokens_output,usage_provenance) VALUES(?,?,'2026-12-12T01:00:00Z',?,2,'reported')"
  );
  add.run("agent", "one", 1000);
  f.act("persist", "--tokens=100 " + plan);
  add.run("agent", "another", 100);
  add.run("foreign", "one", 500);
  add.run("agent", "one", 80);
  assert.match(f.event("Stop").reason ?? "", /80%/);
  assert.equal(f.local().tokens, 82);
  f.event("Stop");
  assert.equal(f.local().tokens, 82);
  f.write(1);
  add.run("agent", "one", 17);
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().tokens, 101);
  assert.equal(f.local().state, "quota");
  assert.equal(f.local().requests, 2);
});

test("strict unknown metering and authorization or quota errors stop the run", (t) => {
  const f = fixture(t);
  f.act("persist", "--strict " + plan);
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().reason, "usage_missing");
  for (const error of ["rate_limit", "model_not_found", "oauth_org_not_allowed", "server_error"]) {
    f.act("resume");
    f.event("StopFailure", { error });
    assert.equal(f.local().state, error === "rate_limit" ? "quota" : "paused");
    assert.equal(f.event("Stop").decision, undefined);
  }
  f.act("resume");
  f.event("Interrupt");
  assert.equal(f.local().reason, "interrupted");
  f.act("resume");
  f.event("PermissionDenied", { tool_name: "Bash", tool_use_id: "deny" });
  assert.equal(f.local().reason, "permission_denied");
  assert.equal(f.local().followUps, 0);
});

test("deadlines and follow-up limits survive reloads", (t) => {
  const f = fixture(t);
  f.act("persist", "--minutes=1 --turns=1 " + plan);
  const deadline = f.local().deadline;
  f.event("Stop");
  f.write(1);
  f.event("Stop");
  assert.equal(f.local().reason, "follow_up_limit");
  f.tick(61000);
  assert.equal(f.act("resume").decision, "block");
  assert.equal(f.local().deadline, deadline);
  assert.equal(f.event("Stop").decision, undefined);
});

test("tool output, messages and paths never enter the stop reason or dashboard mirror", (t) => {
  const f = fixture(t);
  f.act("persist", "One | wrote=do-not-echo");
  f.event("PostToolUse", {
    tool_name: "Read",
    tool_use_id: "read",
    tool_response: { stdout: "raw-private-output" },
  });
  const reply = f.event("Stop", { last_assistant_message: "never-store-this" });
  assert.doesNotMatch(JSON.stringify(reply), /do-not-echo|raw-private-output|never-store-this/);
  const folder = join(f.dir, "claude-tasks");
  assert.doesNotMatch(
    readFileSync(join(folder, "status.json"), "utf8"),
    /do-not-echo|raw-private-output|never-store-this/
  );
  assert.doesNotMatch(
    readFileSync(join(folder, "ledger.sqlite"), "latin1"),
    /raw-private-output|never-store-this/
  );
  writeFileSync(join(folder, "ledger.sqlite"), "corrupt data");
  assert.equal(f.event("Stop").decision, undefined);
  assert.match(f.event("Stop").systemMessage ?? "", /incomplete/);
});

test("one active reservation even when a later Claude task finishes first", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.event("TaskCreated", { task_id: "task-2", task_subject: "[R2] file" });
  f.event("PreToolUse", { tool_name: "TaskUpdate", tool_use_id: "u" });
  assert.equal(f.event("TaskCompleted", { task_id: "task-2" }).decision, "block");
  f.event("PostToolUse", { tool_name: "TaskUpdate", tool_use_id: "u" });
  assert.equal(f.event("Stop").decision, undefined);
  assert.equal(f.local().followUps, 1);
  f.write(2);
  assert.match(f.event("Stop", { stop_hook_active: true }).reason ?? "", /Continue R1/);
});

test("a fresh session needs the run ID and authority. Old tool events cannot satisfy a resume", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.write(1);
  const { runId, deadline } = f.local();
  f.db.exec(
    "INSERT INTO launch_sessions VALUES ('launch-c','claude','one','2050-01-01T00:00:00Z',NULL)"
  );
  const identity = { session_id: "session-c", prompt_id: "resume-c" };
  f.event("SessionStart", identity, "launch-c");
  const resume = (args: string) =>
    f.event(
      "UserPromptExpansion",
      {
        ...identity,
        expansion_type: "slash_command",
        command_name: "omniroute:resume",
        command_source: "plugin",
        command_args: args,
      },
      "launch-c"
    );
  assert.equal(resume("").decision, "block");
  assert.equal(resume(runId).decision, undefined);
  f.write(2);
  assert.equal(f.local().verified, 1);
  assert.equal(f.event("Stop", identity, "launch-c").decision, "block");
  assert.equal(resume(runId).decision, "block");
  assert.equal(f.local().deadline, deadline);
  assert.equal(f.event("Stop", identity, "launch-c").decision, undefined);
});

test("a pending tool requires reconciliation. Cancellation survives recovery", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.event("PreToolUse", {
    tool_use_id: "1",
    tool_name: "Bash",
    tool_input: { command: "unknown-effect" },
  });
  f.event("SessionStart", { source: "resume" });
  assert.equal(f.act("resume").decision, "block");
  assert.equal(f.local().pendingTools, 1);
  f.local("cancel:" + f.local().runId);
  assert.equal(f.act("resume", "--reconciled").decision, "block");
  assert.equal(f.event("Stop").decision, undefined);
});

test("mixed-script subtitle fixture keeps cue times. Later edits invalidate affected checks", (t) => {
  const f = fixture(t);
  const cues = ["00:00:01,210 --> 00:00:02,310\nسلام", "00:00:03,004 --> 00:00:07,800\nGoodbye"];
  const actual = join(f.project, "نمونه 1");
  f.act(
    "persist",
    [
      "1. Order cues | wrote=نمونه 1",
      "2. Add regression | wrote=نمونه 2",
      "3. Focused | check=node --test cue.js | files=نمونه 1,نمونه 2 | after=R1,R2",
      "4. Compare times | check=node --test times.js | files=نمونه 1 | after=R3",
      "5. Workspace | check=node --test | files=نمونه 1,نمونه 2 | after=R4",
    ].join("\n")
  );
  f.write(1, cues.slice().reverse().sort().join("\n\n"));
  assert.match(f.event("Stop").reason ?? "", /Continue R2/);
  f.write(2, JSON.stringify(cues));
  const observed = readFileSync(actual, "utf8").split("\n\n");
  assert.deepEqual(observed, cues);
  for (const [i, command] of [
    "node --test cue.js",
    "node --test times.js",
    "node --test",
  ].entries()) {
    const event = { tool_use_id: "test-" + i, tool_name: "Bash", tool_input: { command } };
    f.event("PreToolUse", event);
    f.event("PostToolUse", {
      ...event,
      tool_response: { stdout: "# pass 2\n# fail 0", exitCode: 0 },
    });
  }
  assert.equal(f.local().verified, 5);
  writeFileSync(actual, cues[1]);
  assert.match(f.event("Stop").reason ?? "", /Continue R1/);
  assert.equal(f.local().verified, 1);
});

test("an inline numbered list keeps each explicit deliverable in order", (t) => {
  const f = fixture(t);
  f.act("persist", "۱. خروجی اول ۲. خروجی دوم 3. Last");
  assert.deepEqual(
    f.local().items.map((i) => i.id),
    ["R1", "R2", "R3"]
  );
});

test("a deadline or a newly missing receipt prevents a fresh follow-up", (t) => {
  const f = fixture(t);
  f.act("persist", "--strict " + plan);
  f.db.exec(
    "INSERT INTO usage_history VALUES(1,'agent','one','2026-12-12T01:00:01Z',50,2,'reported')"
  );
  assert.equal(f.event("Stop").decision, "block");
  f.write(1);
  assert.equal(f.event("Stop", { stop_hook_active: true }).decision, undefined);
  assert.equal(f.local().reason, "usage_missing");
  assert.equal(f.local().followUps, 1);
});

test("a policy rejection cannot reactivate an already paused controller", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  f.event("Stop");
  f.local("pause:" + f.local().runId);
  f.event("PostToolUseFailure", {
    tool_use_id: "x",
    tool_name: "Bash",
    error: "Permission denied",
  });
  assert.equal(f.local().state, "paused");
  assert.equal(f.event("Stop").decision, undefined);
});

test("a failed change with no outcome requires inspection before the same step can run again", (t) => {
  const f = fixture(t);
  f.act("persist", plan);
  const work = {
    tool_use_id: "unknown",
    tool_name: "Write",
    tool_input: { file_path: join(f.project, "نمونه 1") },
  };
  f.event("PreToolUse", work);
  f.event("PostToolUseFailure", { ...work, error: "Connection lost" });
  assert.doesNotMatch(f.event("Stop").reason ?? "", /\bR1\b/);
  assert.equal(f.local().items[0].blocker, "outcome_unknown");
});

test("a fresh checklist never silently reuses a stale Stop decision or completed file", (t) => {
  const f = fixture(t);
  f.act("persist", "Only | wrote=نمونه 1");
  f.write(1);
  f.event("Stop");
  assert.equal(f.local().state, "verified");
  assert.equal(f.act("resume").decision, "block");
  writeFileSync(join(f.project, "نمونه 1"), "Changed after completion");
  assert.equal(f.act("resume").decision, undefined);
  assert.equal(f.local().items[0].status, "stale");
  assert.equal(f.local().verified, 0);
});

test("canonical plugin paths are reused, leaving unrelated settings and arguments alone", async (t) => {
  const f = fixture(t);
  const { pluginFor } = await import("../../../bin/cli/launch/core/claudeTasks.mjs");
  const original = [
    "--plugin-dir",
    f.project,
    "--plugin-dir=.",
    "--plugin-dir",
    "../other plugin",
    "--",
    "--plugin-dir=.",
  ];
  const filtered = pluginFor(original, f.project, f.dir, f.project);
  assert.deepEqual(filtered.args, ["--plugin-dir", "../other plugin", "--", "--plugin-dir=."]);
  assert.equal(original.length, 7);
});

test("a replacement launch reconciles the previous receipt before resetting admission", (t) => {
  const f = fixture(t);
  f.act("persist", "--tokens=100 " + plan);
  const { runId } = f.local();
  f.db.exec(
    "INSERT INTO launch_sessions VALUES ('launch-c','claude','one','2050-01-01T00:00:00Z',NULL); INSERT INTO usage_history VALUES(1,'agent','one','2026-12-12T01:00:00Z',98,2,'reported')"
  );
  const identity = { session_id: "session-c", prompt_id: "resume-c" };
  f.event("SessionStart", identity, "launch-c");
  const reply = f.event(
    "UserPromptExpansion",
    {
      ...identity,
      expansion_type: "slash_command",
      command_name: "omniroute:resume",
      command_source: "plugin",
      command_args: runId,
    },
    "launch-c"
  );
  assert.equal(reply.decision, "block");
  assert.equal(f.local().reportedMinimum, 100);
  assert.equal(f.local().reason, "token_limit");
});

test("concurrent writes cannot verify a dependent item with a stale pre-tool observation", (t) => {
  const f = fixture(t);
  f.act("persist", "1. Create | wrote=shared.md\n2. Change | wrote=shared.md | after=R1");
  const file_path = join(f.project, "shared.md");
  const write = (id: string) => ({
    tool_name: "Write",
    tool_use_id: id,
    tool_input: { file_path },
    tool_response: { filePath: file_path },
  });
  f.event("PreToolUse", write("first"));
  f.event("PreToolUse", write("second"));
  writeFileSync(file_path, "same");
  f.event("PostToolUse", write("first"));
  f.event("PostToolUse", write("second"));
  assert.equal(f.local().verified, 1);
  assert.equal(f.local().items[1].status, "pending");
});

test("a late receipt after successful handoff is included once in the shared limit", (t) => {
  const f = fixture(t);
  f.act("persist", "--tokens=100 " + plan);
  const { runId } = f.local();
  f.db.exec(
    "INSERT INTO launch_sessions VALUES ('launch-c','claude','one','2050-01-01T00:00:00Z',NULL)"
  );
  const identity = { session_id: "session-c", prompt_id: "resume-c" };
  f.event("SessionStart", identity, "launch-c");
  assert.equal(
    f.event(
      "UserPromptExpansion",
      {
        ...identity,
        expansion_type: "slash_command",
        command_name: "omniroute:resume",
        command_source: "plugin",
        command_args: runId,
      },
      "launch-c"
    ).decision,
    undefined
  );
  f.db.exec(
    "INSERT INTO usage_history VALUES(1,'agent','one','2026-12-12T01:00:02Z',98,2,'reported')"
  );
  f.tick(3000);
  f.event("Stop", identity, "launch-c");
  assert.equal(f.local().reason, "token_limit");
  assert.equal(f.local().reportedMinimum, 100);
  assert.equal(f.local().requests, 1);
});
