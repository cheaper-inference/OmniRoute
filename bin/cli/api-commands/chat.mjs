// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_chat(parent) {
  const tag = parent.command("chat").description("Chat endpoints");
  tag
    .command("post-api-v1-chat-completions")
    .description("Create chat completion")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .option("--out-file <file>", "Write the response body to a file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/chat/completions";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body, outFile: opts.outFile }, gOpts, emit);
    });
  tag
    .command("get-api-v1-ws")
    .description("Chat completion over WebSocket (handshake + upgrade)")
    .option(
      "--handshake <handshake>",
      "Set to `1` to receive the JSON connection descriptor instead of upgrading."
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/ws";
      const qs = new URLSearchParams();
      if (opts.handshake != null) qs.set("handshake", String(opts.handshake));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-v1-providers-provider-chat-completions")
    .description("Create chat completion (provider-specific)")
    .requiredOption("--provider <provider>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/providers/{provider}/chat/completions";
      url = url.replaceAll("{provider}", encodeURIComponent(opts.provider ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-v1-api-chat")
    .description("Ollama-compatible chat endpoint")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/api/chat";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
