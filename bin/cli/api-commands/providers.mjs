// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_providers(parent) {
  const tag = parent.command("providers").description("Providers endpoints");
  tag
    .command("get-api-providers")
    .description("List provider connections")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers")
    .description("Create provider connection")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-")
    .description("Get provider connection")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("patch-api-providers-id-")
    .description("Update provider connection")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PATCH", body }, gOpts, emit);
    });
  tag
    .command("delete-api-providers-id-")
    .description("Delete provider connection")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-test")
    .description("Test provider connection")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/test";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-test-message")
    .description("Read an account's saved test model and the global test message")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/test-message";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-providers-id-test-message")
    .description("Save the chat model used by this account's test-message button")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/test-message";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-test-message")
    .description("Send one real test message through the selected account")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/test-message";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-models")
    .description("List models for a provider")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/models";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-cursor-agent-availability")
    .description("Check cursor-agent availability")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/cursor/agent-availability";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-test-batch")
    .description("Test multiple providers at once")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/test-batch";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-validate")
    .description("Validate provider credentials")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/validate";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-client")
    .description("Get client-side provider info")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/client";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-agy-auth-import")
    .description("Import an Antigravity CLI (agy) token file as an `agy` connection")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/agy-auth/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-agy-auth-import-bulk")
    .description("Bulk-import multiple Antigravity CLI (agy) token files (up to 50)")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/agy-auth/import-bulk";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-agy-auth-zip-extract")
    .description("Extract `.json` token files from an uploaded ZIP for agy bulk import")
    .option("--file <path>", "Path to raw request body file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/agy-auth/zip-extract";
      const headers = {};
      if (opts.file != null) headers["content-type"] = "application/zip";
      let rawBody;
      if (opts.file != null) rawBody = readFileSync(opts.file);
      await runApiCommand(url, { method: "POST", body: rawBody, headers }, gOpts, emit);
    });
  tag
    .command("post-api-providers-agy-auth-apply-local")
    .description("Auto-detect and import the local Antigravity CLI (agy) login from disk")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/agy-auth/apply-local";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-v1-providers-suggested-models")
    .description("Suggested media models")
    .option("--type <type>", "Media kind to search for (e.g. `image`, `audio`, `video`).")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/providers/suggested-models";
      const qs = new URLSearchParams();
      if (opts.type != null) qs.set("type", String(opts.type));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-v1-provider-plugin-manifest")
    .description("Provider plugin manifest")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/provider-plugin-manifest";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-cc-alias")
    .description("GET providers › <id> › cc alias")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/cc-alias";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-providers-id-cc-alias")
    .description("PUT providers › <id> › cc alias")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/cc-alias";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-chatgpt-web-codex-doctor")
    .description("GET providers › <id> › chatgpt web codex doctor")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/chatgpt-web-codex-doctor";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-claude-auth-apply-local")
    .description("POST providers › <id> › claude auth › apply local")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/claude-auth/apply-local";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-claude-auth-export")
    .description("POST providers › <id> › claude auth › export")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/claude-auth/export";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-codex-auth-apply-local")
    .description("POST providers › <id> › codex auth › apply local")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/codex-auth/apply-local";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-codex-auth-export")
    .description("POST providers › <id> › codex auth › export")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/codex-auth/export";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("delete-api-providers-id-interception-rules")
    .description("DELETE providers › <id> › interception rules")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/interception-rules";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-interception-rules")
    .description("GET providers › <id> › interception rules")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/interception-rules";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-providers-id-interception-rules")
    .description("PUT providers › <id> › interception rules")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/interception-rules";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-login")
    .description("POST providers › <id> › login")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/login";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-providers-id-param-filters")
    .description("DELETE providers › <id> › param filters")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/param-filters";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-param-filters")
    .description("GET providers › <id> › param filters")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/param-filters";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-providers-id-param-filters")
    .description("PUT providers › <id> › param filters")
    .requiredOption("--id <id>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/param-filters";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-refresh")
    .description("POST providers › <id> › refresh")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/refresh";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-refresh-cursor")
    .description("POST providers › <id> › refresh cursor")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/refresh-cursor";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-refresh-token")
    .description("POST providers › <id> › refresh token")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/refresh-token";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-id-sync-models")
    .description("POST providers › <id> › sync models")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/sync-models";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-bulk")
    .description("POST providers › bulk")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/bulk";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-bulk-web-session")
    .description("POST providers › bulk web session")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/bulk-web-session";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-claude-auth-import")
    .description("POST providers › claude auth › import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/claude-auth/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-claude-auth-import-bulk")
    .description("POST providers › claude auth › import bulk")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/claude-auth/import-bulk";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-claude-auth-zip-extract")
    .description("POST providers › claude auth › zip extract")
    .option("--file <path>", "Path to raw request body file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/claude-auth/zip-extract";
      const headers = {};
      if (opts.file != null) headers["content-type"] = "application/zip";
      let rawBody;
      if (opts.file != null) rawBody = readFileSync(opts.file);
      await runApiCommand(url, { method: "POST", body: rawBody, headers }, gOpts, emit);
    });
  tag
    .command("post-api-providers-codex-auth-import")
    .description("POST providers › codex auth › import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/codex-auth/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-codex-auth-import-bulk")
    .description("POST providers › codex auth › import bulk")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/codex-auth/import-bulk";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-codex-auth-zip-extract")
    .description("POST providers › codex auth › zip extract")
    .option("--file <path>", "Path to raw request body file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/codex-auth/zip-extract";
      const headers = {};
      if (opts.file != null) headers["content-type"] = "application/zip";
      let rawBody;
      if (opts.file != null) rawBody = readFileSync(opts.file);
      await runApiCommand(url, { method: "POST", body: rawBody, headers }, gOpts, emit);
    });
  tag
    .command("post-api-providers-command-code-auth-apply")
    .description("POST providers › command code › auth › apply")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/command-code/auth/apply";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-command-code-auth-callback")
    .description("POST providers › command code › auth › callback")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/command-code/auth/callback";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-command-code-auth-start")
    .description("POST providers › command code › auth › start")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/command-code/auth/start";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-command-code-auth-status")
    .description("GET providers › command code › auth › status")
    .option("--state <state>", "Auth flow state token")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/command-code/auth/status";
      const qs = new URLSearchParams();
      if (opts.state != null) qs.set("state", String(opts.state));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-command-code-auth-status")
    .description("POST providers › command code › auth › status")
    .option("--state <state>", "Auth flow state token (or supply it in the JSON body)")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/command-code/auth/status";
      const qs = new URLSearchParams();
      if (opts.state != null) qs.set("state", String(opts.state));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-expiration")
    .description("GET providers › expiration")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/expiration";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-free-onboarding")
    .description("GET providers › free onboarding")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/free-onboarding";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-free-onboarding")
    .description("POST providers › free onboarding")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/free-onboarding";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-health-autopilot")
    .description("GET providers › health autopilot")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/health-autopilot";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-health-autopilot-actions")
    .description("POST providers › health autopilot › actions")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/health-autopilot/actions";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-health-matrix")
    .description("GET providers › health matrix")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/health-matrix";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-import")
    .description("POST providers › import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-providers-openrouter-stats")
    .description("GET providers › openrouter stats")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/openrouter-stats";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-quota-windows")
    .description("GET providers › quota windows")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/quota-windows";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-volcengine-plan-connect")
    .description("POST providers › volcengine plan › connect")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-volcengine-plan-connect-session-id-cancel")
    .description("POST providers › volcengine plan › connect › <sessionId> › cancel")
    .requiredOption("--session-id <sessionId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect/{sessionId}/cancel";
      url = url.replaceAll("{sessionId}", encodeURIComponent(opts.sessionId ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-volcengine-plan-connect-session-id-code")
    .description("POST providers › volcengine plan › connect › <sessionId> › code")
    .requiredOption("--session-id <sessionId>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect/{sessionId}/code";
      url = url.replaceAll("{sessionId}", encodeURIComponent(opts.sessionId ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-volcengine-plan-connect-session-id-identity")
    .description("POST providers › volcengine plan › connect › <sessionId> › identity")
    .requiredOption("--session-id <sessionId>", "")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect/{sessionId}/identity";
      url = url.replaceAll("{sessionId}", encodeURIComponent(opts.sessionId ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-volcengine-plan-connect-session-id-resend")
    .description("POST providers › volcengine plan › connect › <sessionId> › resend")
    .requiredOption("--session-id <sessionId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect/{sessionId}/resend";
      url = url.replaceAll("{sessionId}", encodeURIComponent(opts.sessionId ?? ""));
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-volcengine-plan-connect-session-id-status")
    .description("GET providers › volcengine plan › connect › <sessionId> › status")
    .requiredOption("--session-id <sessionId>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/volcengine-plan/connect/{sessionId}/status";
      url = url.replaceAll("{sessionId}", encodeURIComponent(opts.sessionId ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-web-session-contract")
    .description("GET providers › web session contract")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/web-session-contract";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-zed-discover")
    .description("POST providers › zed › discover")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/zed/discover";
      await runApiCommand(url, { method: "POST" }, gOpts, emit);
    });
  tag
    .command("post-api-providers-zed-import")
    .description("POST providers › zed › import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/zed/import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-providers-zed-manual-import")
    .description("POST providers › zed › manual import")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/zed/manual-import";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-v1-fal-run")
    .description("Execute validated native Fal model inputs")
    .option("--idempotency-key <value>", "Stable queue submission key")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/fal/run";
      const headers = {};
      if (opts.idempotencyKey != null) headers["Idempotency-Key"] = String(opts.idempotencyKey);
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body, headers }, gOpts, emit);
    });
  tag
    .command("get-api-v1-fal-jobs-id-")
    .description("Poll a saved Fal job or retrieve its result without resubmission")
    .requiredOption("--id <id>", "")
    .option("--result <result>", "")
    .option("--artifact <artifact>", "Authenticated binary file ID; same worker")
    .option("--out-file <file>", "Write the response body to a file")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/fal/jobs/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const qs = new URLSearchParams();
      if (opts.result != null) qs.set("result", String(opts.result));
      if (opts.artifact != null) qs.set("artifact", String(opts.artifact));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(
        url,
        {
          method: "GET",
          ...(opts.artifact != null ? { binary: true } : {}),
          outFile: opts.outFile,
        },
        gOpts,
        emit
      );
    });
  tag
    .command("post-api-v1-fal-jobs-id-")
    .description("Send one authorized invocation to an active Fal realtime or HTTP WebSocket")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/fal/jobs/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("delete-api-v1-fal-jobs-id-")
    .description("Cancel a saved Fal job or close its realtime session")
    .requiredOption("--id <id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/fal/jobs/{id}";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
  tag
    .command("get-api-providers-id-fal")
    .description("Search Fal models or load a schema for a managed connection")
    .requiredOption("--id <id>", "")
    .option("--endpoint-id <endpoint_id>", "")
    .option("--refresh <refresh>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/fal";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const qs = new URLSearchParams();
      if (opts.endpointId != null) qs.set("endpoint_id", String(opts.endpointId));
      if (opts.refresh != null) qs.set("refresh", String(opts.refresh));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-providers-id-fal")
    .description("Register a validated native Fal endpoint or schema override")
    .requiredOption("--id <id>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/fal";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("delete-api-providers-id-fal")
    .description("Remove a Fal endpoint override and cached schema")
    .requiredOption("--id <id>", "")
    .requiredOption("--endpoint-id <endpoint_id>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/providers/{id}/fal";
      url = url.replaceAll("{id}", encodeURIComponent(opts.id ?? ""));
      const qs = new URLSearchParams();
      if (opts.endpointId != null) qs.set("endpoint_id", String(opts.endpointId));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "DELETE" }, gOpts, emit);
    });
}
