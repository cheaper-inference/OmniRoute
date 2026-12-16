import type { Event } from "./events.ts";
import { digest, type Run } from "./scope.ts";

export function matchesPrompt(run: Run, prompt: string, agent?: string) {
  return run.prompt === prompt || (!!agent && run.readers[digest(agent)]?.prompt === prompt);
}

// Claude Code 2.1.346 reports a background Agent's result as a new prompt.
// Correlate the native tool receipt and SubagentStop before accepting a turn.
// Store only digests. A notification never serves as evidence for an item.
export function launchedReader(run: Run, e: Event, data: Record<string, unknown>) {
  if (
    e.tool_name !== "Agent" ||
    e.agent_id ||
    !e.tool_use_id ||
    e.hook_event_name !== "PostToolUse" ||
    data.status !== "async_launched" ||
    data.isAsync !== true ||
    typeof data.agentId !== "string" ||
    typeof data.outputFile !== "string"
  )
    return;
  const child = digest(data.agentId);
  // PostToolUse and SubagentStart may arrive in either order.
  const reader = (run.readers[child] ??= { prompt: run.prompt });
  if (reader.prompt !== run.prompt || reader.header) return;
  reader.header = digest(
    [
      "<task-notification>",
      "<task-id>" + data.agentId + "</task-id>",
      "<tool-use-id>" + e.tool_use_id + "</tool-use-id>",
      "<output-file>" + data.outputFile + "</output-file>",
      "<status>completed</status>",
    ].join("\n")
  );
}

function notification(text: string) {
  if (!text.startsWith("<task-notification>\n") || !text.endsWith("\n</task-notification>")) return;
  const marker = "\n<result>";
  const start = text.indexOf(marker);
  const end = text.lastIndexOf("</result>\n<usage>");
  if (start < 0 || end <= start + marker.length) return;
  const prefix = text.slice(0, start).split("\n");
  if (
    prefix.length !== 7 ||
    !/^<summary>[^<>]*<\/summary>$/.test(prefix[5]) ||
    !/^<note>[^<>]*<\/note>$/.test(prefix[6]) ||
    !/^<\/result>\n<usage><subagent_tokens>\d+<\/subagent_tokens><tool_uses>\d+<\/tool_uses><duration_ms>\d+<\/duration_ms><\/usage>\n<\/task-notification>$/.test(
      text.slice(end)
    )
  )
    return;
  return {
    header: digest(prefix.slice(0, 5).join("\n")),
    result: digest(text.slice(start + marker.length, end)),
  };
}

export function acceptReturn(run: Run, e: Event, prompt: string) {
  if (!e.prompt_id || prompt === run.prompt || !["active", "waiting"].includes(run.state))
    return false;
  const receipt = notification(e.prompt ?? "");
  if (!receipt) return false;
  const child = Object.keys(run.readers).find((id) => {
    const reader = run.readers[id];
    return (
      reader.header === receipt.header &&
      reader.result === receipt.result &&
      run.finished.includes(id)
    );
  });
  if (!child) return false;
  delete run.readers[child];
  run.prompt = prompt;
  return true;
}
