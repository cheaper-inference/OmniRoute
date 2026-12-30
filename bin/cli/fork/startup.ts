import { t } from "../i18n.mjs";
import { realpathSync } from "node:fs";
import { logFork } from "./log.ts";
import { check } from "./git.ts";
import { handoff } from "./handoff.ts";

// Claude Code runs this helper directly, once on startup of the selected new session.
try {
  logFork("debugHook", "DEBUG");
  const [file, hash, session, cwd] = process.argv.slice(2);
  let input = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) {
    input += chunk;
    check(input.length <= 64 * 1024, "handoff");
  }
  const event = JSON.parse(input);
  check(
    event.hook_event_name === "SessionStart" &&
      event.source === "startup" &&
      event.session_id === session &&
      realpathSync(event.cwd) === cwd,
    "handoff"
  );
  const data = handoff(file);
  check(data.hash === hash, "stale");
  process.stdout.write(
    JSON.stringify({
      systemMessage: t("fork.hookLoaded"),
      hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: data.text },
    }) + "\n"
  );
} catch {
  logFork("hookRejected", "ERROR");
  process.stdout.write(
    JSON.stringify({ continue: false, stopReason: t("fork.hookRejected") }) + "\n"
  );
}
