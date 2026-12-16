// Run as a separate controller in an operator directory with OmniRoute installed.
import { appendFileSync } from "node:fs";
import { serveScheduledClaude } from "omniroute/dist/scheduled-claude.mjs";

const mode = process.argv[2];
const model = { id: "cx/example", contextTokens: 64000 };
const ctx = {
  cwd: process.cwd(),
  tool: { command: "claude", version: "2.1.346", shell: false },
  view: { name: "fixture", rows: [model] },
  platform: process.platform,
  settings: { privateMode: true },
  model,
  baseEnv: {},
  homeDir: process.cwd(),
  gateway: { rootUrl: "http://127.0.0.1:9999", origin: "external-local" },
  auth: { source: "session", token: "${TOKEN}" },
  passthroughArgs: [],
  passthroughJson: {},
};
const record = (entry) => appendFileSync("events", entry + "\n");
let pending = false;
const host = {
  async inspect(scope) {
    if ("task" in scope) throw Error("Unexpected task during inspection");
    return {
      scope: {
        ...scope,
        revision: mode === "stale" ? 2 : scope.revision,
        connection: mode === "wrong" ? "changed" : scope.connection,
      },
      context: ctx,
      remainingCredits: 3,
      upperBound: 0.7,
      oneCharge: mode !== "unbounded",
      holdsExternalActions: true,
      ownsProcessTree: true,
      active: mode !== "paused" && !(mode === "later" && pending),
    };
  },
  async reserve(_scope, _key, maximum) {
    record("reserve " + maximum);
    return true;
  },
  async execute(_scope, _key, plan, input) {
    if (!plan.argv.includes("--model") || !plan.argv.includes("--print") || input !== "local check")
      throw Error("Invalid launch plan");
    record("step");
    pending = true;
    return { status: "continue", credits: 0.6, tokens: 3 };
  },
  async reconcile(_scope, _key, spent) {
    record("settled " + spent);
  },
};
console.error(new Date().toISOString(), "DEBUG", "Checking the local controller fixture");
await serveScheduledClaude(mode === "unsupported" ? undefined : host);
