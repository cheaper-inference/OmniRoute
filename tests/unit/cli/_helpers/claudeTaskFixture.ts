import type { TestContext } from "node:test";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { control, handle } from "../../../../bin/cli/claude-tasks/controller.ts";

export function fixture(t: TestContext) {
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

export function nodeSummary(count = 1) {
  return [
    "# tests " + count,
    "# suites 0",
    "# pass " + count,
    "# fail 0",
    "# cancelled 0",
    "# skipped 0",
    "# todo 0",
    "# duration_ms 12.03",
  ].join("\n");
}
