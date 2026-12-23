// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_system(parent) {
  const tag = parent.command("system").description("System endpoints");
  tag
    .command("get-api-v1")
    .description("API v1 root endpoint")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-tags")
    .description("List Ollama-compatible model tags (legacy)")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/tags";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-auth-login")
    .description("Authenticate user")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/login";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-auth-mfa-verify")
    .description("Complete a two-factor sign-in")
    .option(
      "--cookie <value>",
      "Session cookies. Forward the pending-login cookie set by /api/auth/login (for example omniroute_mfa_pending=...)."
    )
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/mfa/verify";
      const headers = {};
      if (opts.cookie != null) headers["Cookie"] = String(opts.cookie);
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body, headers }, gOpts, emit);
    });
  tag
    .command("get-api-auth-mfa-status")
    .description("Two-factor authentication status")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/mfa/status";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-auth-mfa-setup")
    .description("Start two-factor enrollment")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/mfa/setup";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-auth-mfa-enable")
    .description("Finish two-factor enrollment")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/mfa/enable";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-auth-mfa-disable")
    .description("Turn two-factor authentication off")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/mfa/disable";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-auth-logout")
    .description("Log out")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/auth/logout";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-init")
    .description("Initialize application")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/init";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-restart")
    .description("Restart the application")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/restart";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-shutdown")
    .description("Shutdown the application")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/shutdown";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-db-backups")
    .description("List database backups")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/db-backups";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-db-backups")
    .description("Restore a database backup by id")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/db-backups";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("patch-api-db-backups")
    .description("Save database backup retention settings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/db-backups";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("get-api-storage-health")
    .description("Check storage health")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/storage/health";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-sync-cloud")
    .description("Sync with cloud")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/sync/cloud";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-sync-initialize")
    .description("Initialize cloud sync")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/sync/initialize";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-jobs")
    .description("List registered background jobs")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/jobs";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-jobs-id-enable")
    .description("Enable a background job")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/jobs/{id}/enable";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-jobs-id-disable")
    .description("Disable a background job")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/jobs/{id}/disable";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-jobs-id-run-now")
    .description("Trigger a background job")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/jobs/{id}/run-now";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-jobs-id-runs")
    .description("Read background-job run history")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/jobs/{id}/runs";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-log-export-types")
    .description("List log-export destination types")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/types";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-log-export-destinations")
    .description("List log-export destinations")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-log-export-destinations")
    .description("Create a log-export destination")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-log-export-destinations-id-")
    .description("Read one log-export destination")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-log-export-destinations-id-")
    .description("Update a log-export destination")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("delete-api-log-export-destinations-id-")
    .description("Delete a log-export destination")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("post-api-log-export-destinations-id-test")
    .description("Test a log-export destination")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations/{id}/test";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-log-export-destinations-id-run")
    .description("Run a log-export destination now")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/destinations/{id}/run";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-log-export-status")
    .description("Log-export scheduler status")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/log-export/status";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-resilience")
    .description("Get resilience configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/resilience";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-resilience")
    .description("Update resilience configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/resilience";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("get-api-resilience-connections")
    .description("Inspect connection resilience state")
    .option("--window-ms <windowMs>", "")
    .option("--provider <provider>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/resilience/connections";
      const qs = new URLSearchParams();
      if (opts.windowMs != null) qs.set("windowMs", String(opts.windowMs));
      if (opts.provider != null) qs.set("provider", String(opts.provider));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-telegram-update")
    .description("Receive Telegram updates or Mini App messages")
    .option(
      "--x-telegram-bot-api-secret-token <value>",
      "Telegram webhook secret header. Required when the server has a Telegram webhook secret configured."
    )
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/telegram/update";
      const headers = {};
      if (opts.xTelegramBotApiSecretToken != null)
        headers["x-telegram-bot-api-secret-token"] = String(opts.xTelegramBotApiSecretToken);
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body, headers }, gOpts, emit);
    });
  tag
    .command("post-api-resilience-reset")
    .description("Reset circuit breakers")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/resilience/reset";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-health")
    .description("Liveness probe")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/health";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-monitoring-health")
    .description("System health check")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/monitoring/health";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-monitoring-model-health")
    .description("Get per-model health states")
    .option("--provider <provider>", "Only report this provider id")
    .option("--state <state>", "Only report models in this state")
    .option("--unhealthy <unhealthy>", "Set to `1` to omit HEALTHY models")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/monitoring/model-health";
      const qs = new URLSearchParams();
      if (opts.provider != null) qs.set("provider", String(opts.provider));
      if (opts.state != null) qs.set("state", String(opts.state));
      if (opts.unhealthy != null) qs.set("unhealthy", String(opts.unhealthy));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-monitoring-compression")
    .description("Get compression result-memo statistics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/monitoring/compression";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-rate-limits")
    .description("Get per-account rate limit status")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/rate-limits";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-rate-limits")
    .description("Toggle rate limit protection for a connection")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/rate-limits";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-sessions")
    .description("Get active sessions")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/sessions";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-cache")
    .description("Get cache statistics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cache";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("delete-api-cache")
    .description("Clear all caches")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cache";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-modality-bridge-stats")
    .description("Get Modality Bridge telemetry")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/stats";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-modality-bridge-video-runtime")
    .description("Get Video Bridge runtime status")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/video/runtime";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-modality-bridge-video-extract")
    .description("Extract bounded Video Bridge frames through the internal broker")
    .requiredOption("--frames <frames>", "")
    .option(
      "--sampling-policy <samplingPolicy>",
      "Optional deterministic sampling policy. Scene-aware detection falls back to uniform sampling on detector failure."
    )
    .option(
      "--start <start>",
      "Optional focus-window start in seconds. The broker clamps it to the media duration."
    )
    .option(
      "--end <end>",
      "Optional focus-window end in seconds. It must be greater than the normalized start."
    )
    .requiredOption("--file <path>", "Path to raw request body file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/video/extract";
      const qs = new URLSearchParams();
      if (opts.frames != null) qs.set("frames", String(opts.frames));
      if (opts.samplingPolicy != null) qs.set("samplingPolicy", String(opts.samplingPolicy));
      if (opts.start != null) qs.set("start", String(opts.start));
      if (opts.end != null) qs.set("end", String(opts.end));
      if (qs.toString()) url += "?" + qs.toString();
      const headers = {};
      headers["content-type"] = "application/octet-stream";
      const rawBody = readFileSync(opts.file);
      await runApiCommand(url, { method: "POST", body: rawBody, headers }, gOpts, emit);
    });
  tag
    .command("get-api-modality-bridge-video-drilldown")
    .description("Read a bounded Video Bridge drill-down slice")
    .requiredOption(
      "--session-id <sessionId>",
      "Canonical opaque ID without surrounding whitespace"
    )
    .requiredOption(
      "--video-ref <videoRef>",
      "Canonical opaque reference without surrounding whitespace"
    )
    .option("--start <start>", "")
    .option("--end <end>", "")
    .option("--frames <frames>", "")
    .requiredOption(
      "--x-omniroute-video-bridge-principal <value>",
      "Canonical visible-ASCII, opaque non-secret principal ID; production tenant derivation is required before enabling a caller"
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/video/drilldown";
      const qs = new URLSearchParams();
      if (opts.sessionId != null) qs.set("sessionId", String(opts.sessionId));
      if (opts.videoRef != null) qs.set("videoRef", String(opts.videoRef));
      if (opts.start != null) qs.set("start", String(opts.start));
      if (opts.end != null) qs.set("end", String(opts.end));
      if (opts.frames != null) qs.set("frames", String(opts.frames));
      if (qs.toString()) url += "?" + qs.toString();
      const headers = {};
      if (opts.xOmnirouteVideoBridgePrincipal != null)
        headers["x-omniroute-video-bridge-principal"] = String(opts.xOmnirouteVideoBridgePrincipal);
      await runApiCommand(url, { method: "GET", headers }, gOpts, emit);
    });
  tag
    .command("post-api-modality-bridge-video-drilldown")
    .description("Store a bounded Video Bridge drill-down result")
    .requiredOption(
      "--x-omniroute-video-bridge-principal <value>",
      "Canonical visible-ASCII, opaque non-secret principal ID; production tenant derivation is required before enabling a caller"
    )
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/video/drilldown";
      const headers = {};
      if (opts.xOmnirouteVideoBridgePrincipal != null)
        headers["x-omniroute-video-bridge-principal"] = String(opts.xOmnirouteVideoBridgePrincipal);
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body, headers }, gOpts, emit);
    });
  tag
    .command("delete-api-modality-bridge-video-drilldown")
    .description("Delete a Video Bridge drill-down session")
    .requiredOption(
      "--session-id <sessionId>",
      "Canonical opaque ID without surrounding whitespace"
    )
    .requiredOption(
      "--x-omniroute-video-bridge-principal <value>",
      "Canonical visible-ASCII, opaque non-secret principal ID; production tenant derivation is required before enabling a caller"
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/modality-bridge/video/drilldown";
      const qs = new URLSearchParams();
      if (opts.sessionId != null) qs.set("sessionId", String(opts.sessionId));
      if (qs.toString()) url += "?" + qs.toString();
      const headers = {};
      if (opts.xOmnirouteVideoBridgePrincipal != null)
        headers["x-omniroute-video-bridge-principal"] = String(opts.xOmnirouteVideoBridgePrincipal);
      await runApiCommand(url, { method: "DELETE", headers }, gOpts, emit);
    });
  tag
    .command("get-api-cache-stats")
    .description("Get detailed cache statistics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cache/stats";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("delete-api-cache-stats")
    .description("Clear cache statistics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/cache/stats";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-evals")
    .description("List eval suites")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/evals";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-evals")
    .description("Run evaluation")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/evals";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-evals-suite-id-")
    .description("Get eval suite details")
    .requiredOption("--suite-id <suiteId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/evals/{suiteId}";
      url = url.replaceAll("{suiteId}", encodeURIComponent(opts.suiteId ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-policies")
    .description("List routing policies")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/policies";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-policies")
    .description("Create routing policy")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/policies";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-policies")
    .description("Delete routing policy")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/policies";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-compliance-audit-log")
    .description("Get compliance audit log")
    .option("--level <level>", "high = Activity feed events only; all = all audit events")
    .option("--action <action>", 'Filter by exact action string (e.g. "provider.added")')
    .option("--actor <actor>", "Filter by actor identifier")
    .option("--limit <limit>", "")
    .option("--offset <offset>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/compliance/audit-log";
      const qs = new URLSearchParams();
      if (opts.level != null) qs.set("level", String(opts.level));
      if (opts.action != null) qs.set("action", String(opts.action));
      if (opts.actor != null) qs.set("actor", String(opts.actor));
      if (opts.limit != null) qs.set("limit", String(opts.limit));
      if (opts.offset != null) qs.set("offset", String(opts.offset));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-openapi-spec")
    .description("Get OpenAPI specification catalog")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/openapi/spec";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-openapi-try")
    .description("Proxy an API Explorer request to an OmniRoute endpoint")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/openapi/try";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-system-env-repair")
    .description("GET system › env › repair")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/system/env/repair";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-system-env-repair")
    .description("POST system › env › repair")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/system/env/repair";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-system-metrics")
    .description("Host and OmniRoute process CPU and memory")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/system/metrics";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-system-version")
    .description("GET system › version")
    .option(
      "--operation-id <operationId>",
      "With MANAGED_UPDATE_ROLLBACK_ENABLED on, returns the durable verdict of a managed update (`status` running, updated, rolled-back, manual-recovery or u"
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/system/version";
      const qs = new URLSearchParams();
      if (opts.operationId != null) qs.set("operationId", String(opts.operationId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-system-version")
    .description("POST system › version")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/system/version";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-v1-video-bridge-drilldown")
    .description("Read authenticated tenant-bound video frame variants")
    .requiredOption("--handle <handle>", "")
    .option(
      "--variant <variant>",
      "JPEG maximum dimension 320, 640 or 1280 respectively; never upscaled."
    )
    .option("--limit <limit>", "Page frame limit; cannot be combined with the legacy frames alias.")
    .option("--frames <frames>", "")
    .option("--page <page>", "")
    .option("--start <start>", "")
    .option(
      "--end <end>",
      "Must follow start when both bounds are supplied. Duplicate or unknown query keys are rejected."
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/video-bridge/drilldown";
      const qs = new URLSearchParams();
      if (opts.handle != null) qs.set("handle", String(opts.handle));
      if (opts.variant != null) qs.set("variant", String(opts.variant));
      if (opts.limit != null) qs.set("limit", String(opts.limit));
      if (opts.frames != null) qs.set("frames", String(opts.frames));
      if (opts.page != null) qs.set("page", String(opts.page));
      if (opts.start != null) qs.set("start", String(opts.start));
      if (opts.end != null) qs.set("end", String(opts.end));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("delete-api-v1-video-bridge-drilldown")
    .description("Delete an authenticated owner's video drill-down handle")
    .requiredOption("--handle <handle>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/video-bridge/drilldown";
      const qs = new URLSearchParams();
      if (opts.handle != null) qs.set("handle", String(opts.handle));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
}
