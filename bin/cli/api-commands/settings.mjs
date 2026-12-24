// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_settings(parent) {
  const tag = parent.command("settings").description("Settings endpoints");
  tag
    .command("get-api-settings")
    .description("Get application settings")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-settings")
    .description("Update settings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-request-history")
    .description("Clear request log history")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-request-history";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-payload-rules")
    .description("Get payload rules configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/payload-rules";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-payload-rules")
    .description("Update payload rules configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/payload-rules";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-combo-defaults")
    .description("Get combo default settings")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/combo-defaults";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxy")
    .description("Get proxy settings")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-proxy")
    .description("Update proxy settings")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxy-test")
    .description("Test proxy connection")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy/test";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-require-login")
    .description("Set the management password and/or toggle the login requirement")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/require-login";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-ip-filter")
    .description("Get IP filter configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/ip-filter";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-ip-filter")
    .description("Update IP filter configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/ip-filter";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-pii")
    .description("Get PII masking settings")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/pii";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-pii")
    .description("Update PII masking settings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/pii";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-pii-test")
    .description("Test a custom PII pattern")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/pii/test";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-system-prompt")
    .description("Get system prompt configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/system-prompt";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-system-prompt")
    .description("Update system prompt configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/system-prompt";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-thinking-budget")
    .description("Get thinking budget configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/thinking-budget";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-thinking-budget")
    .description("Update thinking budget configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/thinking-budget";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-cli-versions")
    .description("Get advertised CLI client versions")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cli-versions";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-cli-versions")
    .description("Set advertised CLI client versions")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cli-versions";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-rate-limit")
    .description("Get rate limit configuration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/rate-limit";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-rate-limit")
    .description("Update rate limit configuration")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/rate-limit";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-quota-store")
    .description("Get current quota store driver settings")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/quota-store";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-quota-store")
    .description("Update quota store driver settings")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/quota-store";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-usage-history")
    .description("Purge usage history")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-usage-history";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-authz-inventory")
    .description("GET settings › authz inventory")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/authz-inventory";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-auto-disable-accounts")
    .description("GET settings › auto disable accounts")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/auto-disable-accounts";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-auto-disable-accounts")
    .description("PUT settings › auto disable accounts")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/auto-disable-accounts";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-background-degradation")
    .description("GET settings › background degradation")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/background-degradation";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-background-degradation")
    .description("POST settings › background degradation")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/background-degradation";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-background-degradation")
    .description("PUT settings › background degradation")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/background-degradation";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-cache-config")
    .description("GET settings › cache config")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cache-config";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-cache-config")
    .description("PUT settings › cache config")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cache-config";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-cache-metrics")
    .description("DELETE settings › cache metrics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cache-metrics";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-cache-metrics")
    .description("GET settings › cache metrics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cache-metrics";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-cc-discovery-metrics")
    .description("GET settings › cc discovery metrics")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/cc-discovery-metrics";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-compression-rules")
    .description("GET settings › compression › rules")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/compression/rules";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-compression-run-telemetry")
    .description("GET settings › compression › run telemetry")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/compression/run-telemetry";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-database")
    .description("GET settings › database")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-settings-database")
    .description("PATCH settings › database")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-database")
    .description("PUT settings › database")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-database-integrity-check")
    .description("POST settings › database › integrity check")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database/integrity-check";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-database-refresh-stats")
    .description("POST settings › database › refresh stats")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database/refresh-stats";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-database-vacuum")
    .description("GET settings › database › vacuum")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database/vacuum";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-database-vacuum")
    .description("POST settings › database › vacuum")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/database/vacuum";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-export-json")
    .description("GET settings › export json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/export-json";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-favicon")
    .description("GET settings › favicon")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/favicon";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-feature-flags")
    .description("DELETE settings › feature flags")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/feature-flags";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-feature-flags")
    .description("GET settings › feature flags")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/feature-flags";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-feature-flags")
    .description("PUT settings › feature flags")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/feature-flags";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-free-proxies")
    .description("DELETE settings › free proxies")
    .option("--id <id>", "Free proxy id to delete")
    .option("--source <source>", "Delete all free proxies from this source")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies";
      const qs = new URLSearchParams();
      if (opts.id != null) qs.set("id", String(opts.id));
      if (opts.source != null) qs.set("source", String(opts.source));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-free-proxies")
    .description("GET settings › free proxies")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-free-proxies-id-add-to-pool")
    .description("POST settings › free proxies › <id> › add to pool")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/{id}/add-to-pool";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-free-proxies-bulk-add-to-pool")
    .description("POST settings › free proxies › bulk add to pool")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/bulk-add-to-pool";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-free-proxies-stats")
    .description("GET settings › free proxies › stats")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/stats";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-free-proxies-sync")
    .description("POST settings › free proxies › sync")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/sync";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-import-json")
    .description("POST settings › import json")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/import-json";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-lkgp-cache")
    .description("DELETE settings › lkgp cache")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/lkgp-cache";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-local-corpus")
    .description("DELETE settings › local corpus")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/local-corpus";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-local-corpus")
    .description("GET settings › local corpus")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/local-corpus";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-local-corpus")
    .description("POST settings › local corpus")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/local-corpus";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-mitm")
    .description("GET settings › mitm")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/mitm";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-mitm")
    .description("POST settings › mitm")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/mitm";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-mitm")
    .description("PUT settings › mitm")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/mitm";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-model-aliases")
    .description("DELETE settings › model aliases")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/model-aliases";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "DELETE", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-model-aliases")
    .description("GET settings › model aliases")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/model-aliases";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-model-aliases")
    .description("POST settings › model aliases")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/model-aliases";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-model-aliases")
    .description("PUT settings › model aliases")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/model-aliases";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-models-dev")
    .description("GET settings › models dev")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/models-dev";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-models-dev")
    .description("POST settings › models dev")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/models-dev";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-notion")
    .description("DELETE settings › notion")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/notion";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-notion")
    .description("GET settings › notion")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/notion";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-notion")
    .description("POST settings › notion")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/notion";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-obsidian")
    .description("DELETE settings › obsidian")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-obsidian")
    .description("GET settings › obsidian")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-obsidian")
    .description("POST settings › obsidian")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-obsidian-webdav")
    .description("DELETE settings › obsidian › webdav")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian/webdav";
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-obsidian-webdav")
    .description("GET settings › obsidian › webdav")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian/webdav";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-obsidian-webdav")
    .description("POST settings › obsidian › webdav")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/obsidian/webdav";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-oneproxy")
    .description("DELETE settings › oneproxy")
    .option("--id <id>", "Free proxy id to delete")
    .option("--source <source>", "Delete all free proxies from this source")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies";
      const qs = new URLSearchParams();
      if (opts.id != null) qs.set("id", String(opts.id));
      if (opts.source != null) qs.set("source", String(opts.source));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-oneproxy")
    .description("GET settings › oneproxy")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-oneproxy")
    .description("POST settings › oneproxy")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/sync";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-oneproxy-rotate")
    .description("POST settings › oneproxy › rotate")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/free-proxies/sync";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-proxies")
    .description("DELETE settings › proxies")
    .requiredOption("--id <id>", "Proxy id to delete")
    .option("--force <force>", "Set to 1 to delete even when the proxy is in use")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies";
      const qs = new URLSearchParams();
      if (opts.id != null) qs.set("id", String(opts.id));
      if (opts.force != null) qs.set("force", String(opts.force));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies")
    .description("GET settings › proxies")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-settings-proxies")
    .description("PATCH settings › proxies")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies")
    .description("POST settings › proxies")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-id-repair-relay")
    .description("Check the selected relay's local credential without changing storage")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/{id}/repair-relay";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies-assignments")
    .description("GET settings › proxies › assignments")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/assignments";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-proxies-assignments")
    .description("PUT settings › proxies › assignments")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/assignments";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-auto-test")
    .description("POST settings › proxies › auto test")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/auto-test";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-batch-activate")
    .description("POST settings › proxies › batch activate")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/batch-activate";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-batch-delete")
    .description("POST settings › proxies › batch delete")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/batch-delete";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-proxies-bulk-assign")
    .description("PUT settings › proxies › bulk assign")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/bulk-assign";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-bulk-import")
    .description("POST settings › proxies › bulk import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/bulk-import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies-egress")
    .description("GET settings › proxies › egress")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/egress";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-egress")
    .description("POST settings › proxies › egress")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/egress";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies-health")
    .description("GET settings › proxies › health")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/health";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxies-migrate")
    .description("POST settings › proxies › migrate")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/migrate";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-proxies-pool")
    .description("DELETE settings › proxies › pool")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/pool";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "DELETE", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies-pool")
    .description("GET settings › proxies › pool")
    .requiredOption("--scope <scope>", "Proxy pool scope (global, provider, account, combo, key)")
    .option("--scope-id <scopeId>", "Scope identifier (required for non-global scopes)")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/pool";
      const qs = new URLSearchParams();
      if (opts.scope != null) qs.set("scope", String(opts.scope));
      if (opts.scopeId != null) qs.set("scopeId", String(opts.scopeId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-settings-proxies-pool")
    .description("PATCH settings › proxies › pool")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/pool";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-proxies-pool")
    .description("PUT settings › proxies › pool")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/pool";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-proxies-pool-egress-observation")
    .description("GET settings › proxies › pool › egress observation")
    .requiredOption("--scope <scope>", "")
    .option("--scope-id <scopeId>", "Required for every scope except global; ignored for global.")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxies/pool/egress-observation";
      const qs = new URLSearchParams();
      if (opts.scope != null) qs.set("scope", String(opts.scope));
      if (opts.scopeId != null) qs.set("scopeId", String(opts.scopeId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxy-cloudflare-deploy")
    .description("POST settings › proxy › cloudflare deploy")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy/cloudflare-deploy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxy-deno-deploy")
    .description("POST settings › proxy › deno deploy")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy/deno-deploy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-proxy-vercel-deploy")
    .description("POST settings › proxy › vercel deploy")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/proxy/vercel-deploy";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-call-logs")
    .description("POST settings › purge call logs")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-call-logs";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-detailed-logs")
    .description("POST settings › purge detailed logs")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-detailed-logs";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-logs")
    .description("POST settings › purge logs")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-logs";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-purge-quota-snapshots")
    .description("POST settings › purge quota snapshots")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/purge-quota-snapshots";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-quota-state")
    .description("GET settings › quota › state")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/quota/state";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-quota-state")
    .description("POST settings › quota › state")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/quota/state";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-reasoning-routing-rules")
    .description("GET settings › reasoning routing rules")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-reasoning-routing-rules")
    .description("POST settings › reasoning routing rules")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-settings-reasoning-routing-rules-id-")
    .description("DELETE settings › reasoning routing rules › <id>")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-settings-reasoning-routing-rules-id-")
    .description("GET settings › reasoning routing rules › <id>")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-settings-reasoning-routing-rules-id-")
    .description("PATCH settings › reasoning routing rules › <id>")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-reasoning-routing-rules-simulate")
    .description("POST settings › reasoning routing rules › simulate")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/reasoning-routing-rules/simulate";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-task-routing")
    .description("GET settings › task routing")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/task-routing";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-task-routing")
    .description("POST settings › task routing")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/task-routing";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("put-api-settings-task-routing")
    .description("PUT settings › task routing")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/task-routing";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-tier-config")
    .description("GET settings › tier config")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/tier-config";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-settings-tier-config")
    .description("PUT settings › tier config")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/tier-config";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-settings-transfer-catalog")
    .description("GET settings › transfer › catalog")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/transfer/catalog";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-settings-transfer-export")
    .description("POST settings › transfer › export")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/transfer/export";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-transfer-preview")
    .description("POST settings › transfer › preview")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/transfer/preview";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-settings-transfer-import")
    .description("POST settings › transfer › import")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/settings/transfer/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
