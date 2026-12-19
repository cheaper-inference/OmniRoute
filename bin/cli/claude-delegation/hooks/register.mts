import type { On, CommandRunInput } from "claude-code";
import { INSTRUCTIONS, MAX_TURNS, READ_ONLY, READER, cancel, phase, reportReader } from "./task.js";
import { audit, snapshot, update, status, type Host } from "./session.mjs";
import { reconcile } from "./readers.mjs";
import { publish } from "./activity.mjs";
import { finish, NO_TASK, observeDialog, questions, retry, start } from "./work.mjs";

const commands = [
  {
    name: "omni-delegate",
    description: "Max + delegation · independent read-only analyses use extra tokens",
    argumentHint: "objective | objective [| objective]",
  },
  { name: "omni-status", description: "Check reader reports, usage and shared limits" },
  { name: "omni-questions", description: "Answer the next pending scope question" },
  {
    name: "omni-retry",
    description: "Retry one failed read-only analysis once",
    argumentHint: "reader number",
  },
  {
    name: "omni-cancel",
    description: "Cancel outstanding questions and close the group",
    immediate: true,
  },
  {
    name: "omni-finish",
    description: "Prepare a dependent parent turn after reviewing every report",
    argumentHint: "dependent action",
  },
] as const;
const UNAVAILABLE =
  "Max + delegation unavailable. Check this launch, workspace, selected model, permissions and Claude Code mods. Inspect /tasks before retrying.";
let enabled = false;

async function command($: Host, e: CommandRunInput) {
  if (!enabled || e.origin.kind !== "composer") return UNAVAILABLE;
  if (e.command === "omni-delegate") return start($, e.args);
  const { task } = await snapshot($);
  if (!task) return NO_TASK;
  switch (e.command) {
    case "omni-status": {
      await reconcile($, task);
      const saved = await snapshot($);
      if (!saved.task) return NO_TASK;
      await publish($, saved.task, saved.version);
      return status($, saved.task);
    }
    case "omni-questions":
      return questions($, task);
    case "omni-retry":
      return retry($, task, e.args);
    case "omni-finish":
      return finish($, task, e.args);
    case "omni-cancel": {
      const closed = await update($, task, cancel);
      if (closed) await audit($, "WARNING", "Pending questions cancelled.");
      return closed ? phase(closed) : "No active group to cancel.";
    }
    default:
      return UNAVAILABLE;
  }
}

async function handle($: Host, e: CommandRunInput) {
  try {
    const text = await command($, e);
    const { task } = await snapshot($);
    if (task) $.ui.status(task.cancelled || task.handedOff ? undefined : phase(task));
    return { text, isTextDisplayOnly: true as const };
  } catch {
    await audit($, "ERROR", "Delegation command incomplete. Inspect Claude Code tasks.");
    return { text: UNAVAILABLE };
  }
}

export function register(on: On) {
  on("session.start", async ($, e, next) => {
    if (!e.isInteractive || e.surface !== "terminal") return next(e);
    for (const cmd of commands) await $.command.register({ ...cmd, isTerminalOnly: true });
    try {
      const { task } = await snapshot($);
      const { agent } = await $.agent.register({
        name: "reader",
        description: "Read one requested analysis scope",
        prompt: INSTRUCTIONS,
        tools: READ_ONLY,
        model: "inherit",
        maxTurns: MAX_TURNS,
      });
      enabled = agent === READER;
      if (!enabled) $.ui.status(UNAVAILABLE);
      else if (task && !task.handedOff) $.ui.status(phase(await reconcile($, task)));
      await audit($, "DEBUG", "Checked local delegation capability.");
    } catch {
      $.ui.status(UNAVAILABLE);
    }
    return next(e);
  });
  // Only explicitly confirmed launches. The native reader has no write, shell
  // or delegation tools and receives no extra permissions.
  on("agent.offer", { agent: "omniroute-delegation:reader" }, () => ({ isOffered: false }));
  on("command.run", { command: "omni-delegate" }, ($, e) => handle($, e));
  on("command.run", { command: "omni-questions" }, ($, e) => handle($, e));
  on("command.run", { command: "omni-status" }, ($, e) => handle($, e));
  on("command.run", { command: "omni-retry" }, ($, e) => handle($, e));
  on("command.run", { command: "omni-cancel" }, ($, e) => handle($, e));
  on("command.run", { command: "omni-finish" }, ($, e) => handle($, e));
  on("tool.call", { tool: "AskUserQuestion" }, ($, e, next) => {
    if (
      next.origin.plugin === $.plugin.name &&
      !e.agentId &&
      Array.isArray(e.questions) &&
      e.questions.length === 1
    ) {
      const question = e.questions[0]?.question;
      if (typeof question === "string") observeDialog(question, e.tool_use_id);
    }
    return next(e);
  });
  on("tool.check", async ($, e, next) => {
    const result = await next(e);
    if (!enabled || !e.agentId || result.decision !== "deny") return result;
    const { task } = await snapshot($);
    if (!task || task.cancelled || task.handedOff) return result;
    const now = await $.clock.now();
    const changed = await update($, task, (current) => {
      const reader = current.readers.find((row) => row.id === e.agentId);
      return !!reader && reportReader(reader, "denied", "", now);
    });
    if (changed) $.ui.status(phase(changed));
    return result;
  });
  on("agent.report", { subagentType: "omniroute-delegation:reader" }, async ($, e, next) => {
    const report = await next(e);
    if (!enabled || e.parentAgentId) return report;
    const { task } = await snapshot($);
    if (!task || task.cancelled || task.handedOff) return report;
    const now = await $.clock.now();
    if (!task.readers.some((r) => r.id === e.agentId)) await reconcile($, task);
    const safe = report.review === "off" || report.review === "cleared";
    const outcome = e.status === "completed" && !safe ? "failed" : e.status;
    const changed = await update($, task, (current) => {
      const reader = current.readers.find((row) => row.id === e.agentId);
      return !!reader && reportReader(reader, outcome, report.text ?? "", now);
    });
    if (changed) $.ui.status(phase(changed));
    return report;
  });
}
