// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_embeddings(parent) {
  const tag = parent.command("embeddings").description("Embeddings endpoints");
  tag
    .command("post-api-v1-embeddings")
    .description("Create embeddings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/embeddings";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-v1-multimodal-embeddings")
    .description("Create embeddings (Jina multimodal-embeddings alias)")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/multimodal-embeddings";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-v1-multimodal-embeddings")
    .description("List embedding models (Jina multimodal-embeddings alias)")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/multimodal-embeddings";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-v1-providers-provider-embeddings")
    .description("Create embeddings (provider-specific)")
    .requiredOption("--provider <provider>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/providers/{provider}/embeddings";
      url = url.replaceAll("{provider}", encodeURIComponent(opts.provider ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
