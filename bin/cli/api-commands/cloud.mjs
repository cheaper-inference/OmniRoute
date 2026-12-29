// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_cloud(parent) {
  const tag = parent.command("cloud").description("Cloud endpoints");
  tag
    .command("post-api-cloud-auth")
    .description("Authenticate with cloud worker")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cloud/auth";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-cloud-credentials-update")
    .description("Update cloud worker credentials")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cloud/credentials/update";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-cloud-model-resolve")
    .description("Resolve model via cloud")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cloud/model/resolve";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-cloud-models-alias")
    .description("Get cloud model aliases")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cloud/models/alias";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-cloud-models-alias")
    .description("Update cloud model alias")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cloud/models/alias";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
}
