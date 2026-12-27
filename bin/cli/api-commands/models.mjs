// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_models(parent) {
  const tag = parent.command("models").description("Models endpoints");
  tag
    .command("get-api-v1-models")
    .description("List available models")
    .option(
      "--capability <capability>",
      "Keep models whose `capabilities.<name>` is `true`. Repeatable or comma-separated; every listed capability must match.",
      (value, previous) => [...(previous ?? []), value]
    )
    .option(
      "--min-context <min_context>",
      "Keep models whose `context_length` is at least this value."
    )
    .option("--kind <kind>", "Catalog surface (`type`); models without a `type` are `chat`.")
    .option("--q <q>", "Case-insensitive substring match on the model `id` or `name`.")
    .option("--limit <limit>", "OpenAI-style page size (applied after the discovery filters).")
    .option("--after <after>", "OpenAI-style cursor — return models after this id.")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/models";
      const qs = new URLSearchParams();
      if (opts.capability != null) {
        const values = Array.isArray(opts.capability) ? opts.capability : [opts.capability];
        for (const value of values) qs.append("capability", String(value));
      }
      if (opts.minContext != null) qs.set("min_context", String(opts.minContext));
      if (opts.kind != null) qs.set("kind", String(opts.kind));
      if (opts.q != null) qs.set("q", String(opts.q));
      if (opts.limit != null) qs.set("limit", String(opts.limit));
      if (opts.after != null) qs.set("after", String(opts.after));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-v1-models-query")
    .description("Query a model shortlist")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/models/query";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-v1-models-health")
    .description("Per-model pause state for the caller's key")
    .option(
      "--ids <ids>",
      "Optional comma-separated model ids to look up. Ids in this list that resolve to no visible model are returned with `state: unknown` instead of being o"
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/models/health";
      const qs = new URLSearchParams();
      if (opts.ids != null) qs.set("ids", String(opts.ids));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-v1-providers-provider-models")
    .description("List models for a specific provider")
    .requiredOption(
      "--provider <provider>",
      "Provider id or alias (for example `openai`, `claude`, `cc`)."
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/providers/{provider}/models";
      url = url.replaceAll("{provider}", encodeURIComponent(opts.provider ?? ""));
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-models")
    .description("List models (management)")
    .option(
      "--all <all>",
      "`true` lists every model, not only those with an active provider connection."
    )
    .option(
      "--with-limits <withLimits>",
      "Opt-in. `1`/`true` adds `contextWindow`, `maxInputTokens`, `maxOutputTokens` and `capsSource` (per-limit provenance) to each model row. Omitted or `0`"
    )
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models";
      const qs = new URLSearchParams();
      if (opts.all != null) qs.set("all", String(opts.all));
      if (opts.withLimits != null) qs.set("withLimits", String(opts.withLimits));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("put-api-models-alias")
    .description("Create or update a model alias")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models/alias";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "PUT", body }, gOpts, emit);
    });
  tag
    .command("get-api-models-catalog")
    .description("Get full model catalog")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models/catalog";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-v1-api-tags")
    .description("List Ollama-compatible model tags with an API key")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/v1/api/tags";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("get-api-v1beta-models")
    .description("List models (Gemini format)")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1beta/models";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-v1beta-models-path-")
    .description("Gemini generateContent")
    .requiredOption("--path <path>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1beta/models/{path}";
      url = url.replaceAll("{path}", encodeURIComponent(opts.path ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-models-openrouter-catalog")
    .description("GET models › openrouter catalog")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models/openrouter-catalog";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag
    .command("post-api-models-test")
    .description("POST models › test")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models/test";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("post-api-models-test-all")
    .description("POST models › test all")
    .option("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/models/test-all";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag
    .command("get-api-v1-fal-models")
    .description("Discover Fal endpoints or load one endpoint's validated schema")
    .option("--endpoint-id <endpoint_id>", "")
    .option("--connection-id <connection_id>", "")
    .option("--q <q>", "")
    .option("--category <category>", "")
    .option("--cursor <cursor>", "")
    .option("--limit <limit>", "")
    .option("--refresh <refresh>", "")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;
      let url = "/api/v1/fal/models";
      const qs = new URLSearchParams();
      if (opts.endpointId != null) qs.set("endpoint_id", String(opts.endpointId));
      if (opts.connectionId != null) qs.set("connection_id", String(opts.connectionId));
      if (opts.q != null) qs.set("q", String(opts.q));
      if (opts.category != null) qs.set("category", String(opts.category));
      if (opts.cursor != null) qs.set("cursor", String(opts.cursor));
      if (opts.limit != null) qs.set("limit", String(opts.limit));
      if (opts.refresh != null) qs.set("refresh", String(opts.refresh));
      if (qs.toString()) url += "?" + qs.toString();
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
}
