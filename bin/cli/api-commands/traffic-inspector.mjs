// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_traffic_inspector(parent) {
  const tag = parent.command("traffic-inspector").description("Traffic Inspector endpoints");
  tag
    .command("get-api-tools-traffic-inspector-requests")
    .description("List intercepted requests (filterable)")
    .option("--profile <profile>", "")
    .option("--host <host>", "")
    .option("--agent <agent>", "")
    .option("--status <status>", "")
    .option("--source <source>", "")
    .option("--session-id <sessionId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/requests";
      const qs = new URLSearchParams();
      if (opts.profile != null) qs.set("profile", String(opts.profile));
      if (opts.host != null) qs.set("host", String(opts.host));
      if (opts.agent != null) qs.set("agent", String(opts.agent));
      if (opts.status != null) qs.set("status", String(opts.status));
      if (opts.source != null) qs.set("source", String(opts.source));
      if (opts.sessionId != null) qs.set("sessionId", String(opts.sessionId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("delete-api-tools-traffic-inspector-requests")
    .description("Clear the in-memory traffic buffer")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/requests";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-requests-id-")
    .description("Get a single intercepted request by ID")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/requests/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-requests-id-replay")
    .description("Replay a captured request through OmniRoute router")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/requests/{id}/replay";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("put-api-tools-traffic-inspector-requests-id-annotation")
    .description("Save or update annotation on a request")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/requests/{id}/annotation";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-ws")
    .description("Live WebSocket stream of intercepted requests")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/ws";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-export-har")
    .description("Export current filtered request list as HAR 1.2")
    .option("--profile <profile>", "")
    .option("--session-id <sessionId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/export.har";
      const qs = new URLSearchParams();
      if (opts.profile != null) qs.set("profile", String(opts.profile));
      if (opts.sessionId != null) qs.set("sessionId", String(opts.sessionId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-hosts")
    .description("List custom capture hosts")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/hosts";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-hosts")
    .description("Add a custom capture host (edits /etc/hosts)")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/hosts";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-tools-traffic-inspector-hosts-host-")
    .description("Remove a custom capture host")
    .requiredOption("--host <host>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/hosts/{host}";
      url = url.replaceAll("{host}", encodeURIComponent(opts.host ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("patch-api-tools-traffic-inspector-hosts-host-")
    .description("Toggle enabled state of a custom host")
    .requiredOption("--host <host>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/hosts/{host}";
      url = url.replaceAll("{host}", encodeURIComponent(opts.host ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-capture-modes")
    .description("Get state of all 4 capture modes")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/capture-modes";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-capture-modes-http-proxy")
    .description("Start or stop the HTTP_PROXY listener (port 8080)")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/capture-modes/http-proxy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-capture-modes-system-proxy")
    .description("Apply or revert system-wide proxy settings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/capture-modes/system-proxy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-sessions")
    .description("List all saved recording sessions")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-sessions")
    .description("Start a new recording session")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-sessions-id-")
    .description("Get session snapshot (all captured requests)")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-tools-traffic-inspector-sessions-id-")
    .description("Stop or rename a recording session")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("delete-api-tools-traffic-inspector-sessions-id-")
    .description("Delete a recording session")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-tools-traffic-inspector-sessions-id-export-har")
    .description("Export a recorded session as HAR 1.2")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/sessions/{id}/export.har";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-tools-traffic-inspector-internal-ingest")
    .description("Internal ingest endpoint for server.cjs passthrough path")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tools/traffic-inspector/internal/ingest";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
