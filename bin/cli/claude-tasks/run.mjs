// Run the same packaged TypeScript controller as the CLI, independent of the project's cwd.
import { tsImport } from "tsx/esm/api";
import pino from "pino";

const log = pino(
  {
    base: null,
    timestamp: pino.stdTimeFunctions.isoTime,
    formatters: {
      level(label) {
        return { level: label === "warn" ? "WARNING" : label.toUpperCase() };
      },
    },
  },
  process.stderr
);
try {
  let size = 0;
  const chunks = [];
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > 8 * 1024 * 1024) throw new Error("event_too_large");
    chunks.push(chunk);
  }
  const raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const { handle } = await tsImport("./controller.ts", import.meta.url);
  const dir = process.env.OMNIROUTE_CLAUDE_TASKS_DIR;
  const launch = process.env.OMNIROUTER_SESSION_ID;
  log.debug("Received local checkpoint");
  let result = {};
  if (dir && launch) result = handle(dir, launch, raw);
  else if (raw.hook_event_name === "UserPromptExpansion")
    result = {
      decision: "block",
      reason: "Start Claude from OmniRoute with persistent tasks enabled.",
    };
  else if (raw.hook_event_name === "SessionStart")
    result = { systemMessage: "Persistent tasks inactive. Start Claude from OmniRoute." };
  if (result.decision === "block") log.info("Issued local checklist decision");
  else if (result.systemMessage) log.warn("Checklist status changed");
  process.stdout.write(JSON.stringify(result) + "\n");
} catch {
  log.error("Checkpoint unavailable");
  process.stdout.write(
    JSON.stringify({ systemMessage: "Persistent tasks incomplete. Check local plugin health." }) +
      "\n"
  );
}
