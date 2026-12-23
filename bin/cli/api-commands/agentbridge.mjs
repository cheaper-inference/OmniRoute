// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_agentbridge(parent) {
  const tag = parent.command("agentbridge").description("AgentBridge endpoints");
  tag
    .command("get-api-tools-agent-bridge-agents")
    .description("List all 9 IDE agents with current state")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/agents";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-tools-agent-bridge-state")
    .description("Get global AgentBridge server state")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/state";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-agent-bridge-server")
    .description("Control AgentBridge MITM server")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/server";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-tools-agent-bridge-agents-agent-id-dns")
    .description("Enable or disable DNS for one agent")
    .requiredOption("--agent-id <agentId>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/agents/{agentId}/dns";
      url = url.replaceAll("{agentId}", encodeURIComponent(opts.agentId ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-agent-bridge-agents-agent-id-mappings")
    .description("Get model mappings for one agent")
    .requiredOption("--agent-id <agentId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/agents/{agentId}/mappings";
      url = url.replaceAll("{agentId}", encodeURIComponent(opts.agentId ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-tools-agent-bridge-agents-agent-id-mappings")
    .description("Update model mappings for one agent")
    .requiredOption("--agent-id <agentId>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/agents/{agentId}/mappings";
      url = url.replaceAll("{agentId}", encodeURIComponent(opts.agentId ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-agent-bridge-bypass")
    .description("List bypass patterns (hosts never decrypted)")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/bypass";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-tools-agent-bridge-bypass")
    .description("Update user bypass patterns")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/bypass";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-tools-agent-bridge-cert")
    .description("Download or regenerate the AgentBridge CA certificate")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/cert";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-agent-bridge-upstream-ca")
    .description("Get configured upstream CA cert path")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/upstream-ca";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-agent-bridge-upstream-ca")
    .description("Set upstream CA cert path for corporate TLS environments")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/agent-bridge/upstream-ca";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
