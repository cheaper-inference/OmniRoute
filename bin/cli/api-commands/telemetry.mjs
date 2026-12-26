// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_telemetry(parent) {
  const tag = parent.command("telemetry").description("Telemetry endpoints");
  tag
    .command("get-api-telemetry-summary")
    .description("Get telemetry summary")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/telemetry/summary";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-token-health")
    .description("Get token health status")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/token-health";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-v1-explain-routing")
    .description("Routing explainability snapshot")
    .option("--limit <limit>", "Events/quality rows to return; clamped to 1–500 (default 50).")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/explain/routing";
      const qs = new URLSearchParams();
      if (opts.limit != null) qs.set("limit", String(opts.limit));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
}
