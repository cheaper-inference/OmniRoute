import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The v1 publisher ships with the optional local activity inbox.
export function publishClaudeActivity(dir: string, owner: string, input: unknown) {
  if (existsSync(join(dir, "offline"))) throw new Error("Fixture publisher unavailable");
  writeFileSync(join(dir, "activity.json"), JSON.stringify({ owner, input }), "utf8");
}
